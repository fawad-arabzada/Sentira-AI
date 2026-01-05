# Sentira AI: Emotion Recognition System 🧠✨

Sentira AI is a full-stack Natural Language Processing (NLP) application designed to detect human emotions from text. It utilizes a Machine Learning backend and a high-performance React frontend to provide real-time emotional insights.



## 🚀 Features
- **Real-time Analysis:** Instant emotion detection using a trained Logistic Regression model.
- **Advanced Preprocessing:** Integrated NLTK pipeline for Lemmatization and Stopword removal.
- **Data Visualization:** Interactive charts showing probability distribution across 6 emotions (Joy, Sadness, Anger, Fear, Love, Surprise).
- **Modern UI:** Built with Next.js, Tailwind CSS, and Lucide icons with Dark/Light mode support.

## 🛠️ Framework Design & Architecture
The project follows a decoupled **Client-Server Architecture**:

1.  **Frontend (The Body):** A Next.js (TypeScript) application that handles user input and visualizes API responses.
2.  **Backend (The Brain):** A FastAPI (Python) server that manages the ML model logic and text preprocessing.
3.  **Model:** A Scikit-Learn Logistic Regression model trained on 400,000+ labeled text samples.

## 📂 Project Structure
```text
/nlp-emotion-project
├── /backend                 # Python FastAPI & ML Logic
│   ├── main.py              # API Bridge
│   ├── lr_model.pkl         # Trained Model
│   └── tfidf.pkl            # TF-IDF Vectorizer
└── /frontend                # Next.js & Tailwind CSS UI
    ├── /app/page.tsx        # Main Dashboard Logic
    └── /components          # UI Components & Charts
