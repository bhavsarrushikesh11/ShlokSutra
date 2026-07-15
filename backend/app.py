
import os
import pickle
import numpy as np
import torch


from groq import Groq
import os
from dotenv import load_dotenv
load_dotenv()
client = Groq(api_key="GROQ_API_KEY")

from fastapi import FastAPI
from pydantic import BaseModel

from transformers import DistilBertTokenizerFast, DistilBertForSequenceClassification
from sentence_transformers import SentenceTransformer
from fastapi.middleware.cors import CORSMiddleware



# ------------------ APP ------------------
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all (for now)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    query: str

# ------------------ PATHS ------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ARTIFACTS = os.path.join(BASE_DIR, "artifacts")

EMOTION_MODEL_DIR = os.path.join(ARTIFACTS, "models", "emotion_distilbert")
LABEL_PATH = os.path.join(ARTIFACTS, "models", "emotion_distilbert", "label_encoder.pkl")


EMBED_PATH = os.path.join(ARTIFACTS, "embeddings", "shloka_embeddings.npy")
META_PATH = os.path.join(ARTIFACTS, "embeddings", "shloka_metadata.pkl")

# ------------------ LOAD MODELS ------------------
print("🔄 Loading models...")

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Emotion model
emotion_tokenizer = DistilBertTokenizerFast.from_pretrained(EMOTION_MODEL_DIR)
emotion_model = DistilBertForSequenceClassification.from_pretrained(EMOTION_MODEL_DIR)
emotion_model.to(device)
emotion_model.eval()

# Label encoder
with open(LABEL_PATH, "rb") as f:
    label_encoder = pickle.load(f)

print("✅ Emotion model loaded")

# Embedding model
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")
print("✅ Embedding model loaded")

# Shloka data
shloka_embeddings = np.load(EMBED_PATH)

with open(META_PATH, "rb") as f:
    shloka_metadata = pickle.load(f)

print("✅ Shloka data loaded")
print("🚀 Backend ready")

# ------------------ FUNCTIONS ------------------

def predict_emotion(text):
    inputs = emotion_tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=128
    ).to(device)

    with torch.no_grad():
        outputs = emotion_model(**inputs)

    pred = torch.argmax(outputs.logits, dim=1).item()
    return label_encoder.inverse_transform([pred])[0]


def retrieve_shloka(query):
    query_vec = embedding_model.encode(query)

    scores = np.dot(shloka_embeddings, query_vec)

    best_idx = np.argmax(scores)
    return shloka_metadata[best_idx]

def generate_krishna_guidance(user_query, emotion, shloka, meaning):
    prompt = f"""
You are Lord Krishna, a calm and wise guide.

User problem:
{user_query}

Detected emotion:
{emotion}

Relevant Bhagavad Gita shloka:
{shloka}

Meaning:
{meaning}

Give a practical, calm, and helpful answer.
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",   # ✅ updated model
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7,
        max_tokens=300
    )

    return response.choices[0].message.content

# ------------------ API ------------------

# @app.post("/chat")
# def chat(request: ChatRequest):
#     query = request.query

#     emotion = predict_emotion(query)
#     shloka = retrieve_shloka(query)

#     return {
#         "emotion": emotion,
#         "shloka": shloka["sanskrit"],
#         "meaning": shloka["meaning"],
#         "solution": "Temporary response (next step we connect Groq)"
#     }
@app.post("/chat")
def chat(request: ChatRequest):
    query = request.query

    emotion = predict_emotion(query)
    shloka = retrieve_shloka(query)

    solution = generate_krishna_guidance(
        query,
        emotion,
        shloka["verse_in_sanskrit"],
        shloka["meaning_in_english"]
    )

    return {
        "emotion": emotion,
        "shloka": shloka["verse_in_sanskrit"],
        "meaning": shloka["meaning_in_english"],
        "solution": solution
    }