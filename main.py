import os
import pickle
import warnings
import re
import nltk
from nltk.stem import WordNetLemmatizer
from nltk.corpus import stopwords
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

# 1. Setup & Downloads
warnings.filterwarnings("ignore")
nltk.download('stopwords')
nltk.download('wordnet')
nltk.download('omw-1.4')

app = FastAPI()
lemmatizer = WordNetLemmatizer()
stop_words = set(stopwords.words('english'))

# Allow your v0 Frontend to talk to this Python Backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Load Models (USING YOUR EXACT NAMES)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
try:
    model = pickle.load(open(os.path.join(BASE_DIR, "lr_model.pkl"), "rb"))
    tfidf = pickle.load(open(os.path.join(BASE_DIR, "tfidf.pkl"), "rb")) # Fixed name
    print("✅ SUCCESS: Model and Vectorizer (tfidf.pkl) loaded!")
except Exception as e:
    print(f"❌ Error loading files: {e}")

# Double check these numbers match your original training labels!
emotion_map = {0: 'Sadness', 1: 'Joy', 2: 'Love', 3: 'Anger', 4: 'Fear', 5: 'Surprise'}
class UserInput(BaseModel):
    text: str

def clean_text(text):
    text = text.lower()
    text = re.sub(r'[^a-z\s]', '', text)
    words = text.split()
    words = [lemmatizer.lemmatize(word) for word in words if word not in stop_words]
    return " ".join(words)

# 3. The API Endpoint
@app.post("/analyze")
async def analyze_emotion(data: UserInput):
    cleaned = clean_text(data.text)
    vectorized = tfidf.transform([cleaned])
    
    prediction = model.predict(vectorized)[0]
    probabilities = model.predict_proba(vectorized)[0].tolist()
    
    return {
        "emotion": emotion_map[prediction],
        "confidence": max(probabilities),
        "chartData": [
            {"name": emotion_map[i], "value": probabilities[i]} 
            for i in range(len(probabilities))
        ]
    }

if __name__ == "__main__":
    print("🚀 Server starting on http://localhost:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)