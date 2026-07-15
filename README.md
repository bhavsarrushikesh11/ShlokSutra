# Shloka Sutra -- AI-Powered Spiritual Guidance System

```{=html}
<p align="center">
```
![Python](https://img.shields.io/badge/Python-3.12-blue?logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi)
![React](https://img.shields.io/badge/React-TypeScript-61DAFB?logo=react)
![Tailwind
CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css)
![NLP](https://img.shields.io/badge/NLP-DistilBERT-orange)
![LLM](https://img.shields.io/badge/LLM-Groq-success)

```{=html}
</p>
```

------------------------------------------------------------------------

## Overview

**Shloka Sutra** is an AI-powered spiritual guidance system that
combines the timeless teachings of the **Bhagavad Gita** with
**Artificial Intelligence**, **Natural Language Processing (NLP)**, and
**Large Language Models (LLMs)**.

The application understands a user's emotional state, retrieves the most
relevant Bhagavad Gita shloka using semantic similarity, and generates
Krishna-inspired personalized guidance in a conversational format.

------------------------------------------------------------------------

## Key Features

-   Emotion detection using DistilBERT
-   Semantic retrieval using Sentence Transformers
-   Context-aware Bhagavad Gita shloka recommendation
-   Krishna-inspired AI guidance using Groq LLM
-   Interactive chatbot interface
-   FastAPI REST backend
-   React + TypeScript frontend
-   Real-time response generation

------------------------------------------------------------------------

## Problem Statement

Many people experience stress, anxiety, confusion, and emotional
challenges but often struggle to find relevant spiritual guidance
quickly. Traditional search methods cannot understand emotions or
context.

------------------------------------------------------------------------

## Proposed Solution

Shloka Sutra uses NLP and AI to analyze user emotions, retrieve the most
contextually relevant Bhagavad Gita shloka, and generate personalized
guidance inspired by Lord Krishna's teachings.

------------------------------------------------------------------------

## System Architecture

``` text
                User
                  │
                  ▼
         React Frontend (Chat UI)
                  │
                  ▼
          FastAPI Backend API
                  │
      ┌───────────┴───────────┐
      ▼                       ▼
 Emotion Detection      Semantic Retrieval
   (DistilBERT)      (Sentence Transformers)
      │                       │
      └───────────┬───────────┘
                  ▼
       Relevant Bhagavad Gita Shloka
                  │
                  ▼
           Groq LLM Generation
                  │
                  ▼
      Personalized Spiritual Guidance
```

------------------------------------------------------------------------

## Workflow

1.  User enters a query.
2.  FastAPI receives the request.
3.  DistilBERT predicts the user's emotion.
4.  Sentence Transformer creates an embedding.
5.  Cosine similarity retrieves the best matching shloka.
6.  Groq LLM generates Krishna-inspired guidance.
7.  Response is displayed in the chatbot.

------------------------------------------------------------------------

## Technology Stack

### Frontend

-   React.js
-   TypeScript
-   Tailwind CSS
-   Vite

### Backend

-   FastAPI
-   Python

### Machine Learning

-   DistilBERT
-   Sentence Transformers
-   NumPy
-   Pickle

### AI

-   Groq API (LLaMA)

### Tools

-   Google Colab
-   VS Code
-   Git
-   GitHub

------------------------------------------------------------------------

## Project Structure

``` text
ShlokSutra/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── artifacts/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── notebooks/
├── README.md
└── .gitignore
```

------------------------------------------------------------------------

## Installation

### Clone Repository

``` bash
git clone https://github.com/bhavsarrushikesh11/ShlokSutra.git
cd ShlokSutra
```

### Backend

``` bash
cd backend
python -m venv .venv
```

Windows:

``` bash
.venv\Scripts\activate
```

Install dependencies:

``` bash
pip install -r requirements.txt
```

Create `.env`

``` env
GROQ_API_KEY=YOUR_API_KEY
```

Run backend:

``` bash
python -m uvicorn app:app --reload
```

### Frontend

``` bash
cd frontend
npm install
npm run dev
```

------------------------------------------------------------------------

## AI Pipeline

``` text
User Query
    │
    ▼
Emotion Detection
    │
    ▼
Sentence Embedding
    │
    ▼
Cosine Similarity
    │
    ▼
Relevant Shloka
    │
    ▼
Groq LLM
    │
    ▼
Personalized Guidance
```

------------------------------------------------------------------------

## API Endpoint

### POST `/chat`

Request

``` json
{
  "message": "I feel anxious about my future."
}
```

Response

``` json
{
  "emotion":"fear",
  "shloka":"...",
  "meaning":"...",
  "guidance":"..."
}
```

------------------------------------------------------------------------

## Screenshots

Create an `assets/` folder and add screenshots.

``` text
assets/
├── home.png
├── chatbot.png
├── architecture.png
```

------------------------------------------------------------------------

## Results

-   Detects user emotions from natural language.
-   Retrieves contextually relevant Bhagavad Gita shlokas.
-   Generates personalized Krishna-inspired responses.
-   Demonstrates end-to-end AI integration with a modern web
    application.

------------------------------------------------------------------------

## Future Enhancements

-   Voice interaction
-   Multi-language support
-   User authentication
-   Chat history
-   Daily shloka recommendations
-   Mobile application
-   Cloud deployment

------------------------------------------------------------------------

## Model Information

Large model files (`.npy`, `.pkl`, and trained checkpoints) are excluded
from this repository due to GitHub file size limits. They can be
regenerated from the training notebook or obtained separately.

------------------------------------------------------------------------

## Contributors

**Rushikesh Ravindra Bhavsar**

Bachelor of Engineering (Computer Engineering)

Viva Institute of Technology

------------------------------------------------------------------------

## License

This project is intended for educational and research purposes.

------------------------------------------------------------------------

## Acknowledgements

-   Bhagavad Gita
-   Hugging Face
-   Sentence Transformers
-   FastAPI
-   React
-   Groq
