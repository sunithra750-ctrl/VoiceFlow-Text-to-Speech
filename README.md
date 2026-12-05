# 🎙️ VoiceFlow - Text-to-Speech

VoiceFlow is a modern text-to-speech web application that converts written text into natural-sounding speech using Python, FastAPI, React, and Microsoft Edge TTS.

## ✨ Features

- Modern and responsive user interface
- Multilingual text-to-speech conversion
- Male and female voice selection
- Instant audio generation
- Built-in audio player
- MP3 audio download
- Real-time character and word counter
- Maximum 500 characters per conversion
- Backend connection status indicator
- Clear text functionality

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- JavaScript
- HTML and CSS

### Backend
- Python
- FastAPI
- Edge TTS
- Uvicorn

## 🌐 Supported Languages

- English
- Hindi
- Telugu
- Malayalam
- French

## 📂 Project Structure

```text
python-text-to-speech/
├── backend/
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## 🚀 Installation and Setup

### 1. Backend Setup

Open a terminal inside the project folder.

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

Backend URL:

http://localhost:8000

API Documentation:

http://localhost:8000/docs

### 2. Frontend Setup

Open another terminal inside the project folder.

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

## 💡 How It Works

1. Enter the text in the input area.
2. Select the preferred language.
3. Choose a male or female voice.
4. Click Generate Speech.
5. Listen to the generated audio.
6. Download the audio as an MP3 file.

## 🔗 API Endpoint

POST /api/tts

Example request:

```json
{
  "text": "Welcome to VoiceFlow",
  "language": "en-US",
  "voice": "female"
}
```

## 📌 Requirements

- Python
- Node.js
- npm
- Internet connection for Edge TTS

## 🔮 Future Enhancements

- Additional language support
- Speech speed control
- Voice pitch adjustment
- Dark mode
- Audio generation history
- Cloud deployment

## 🎯 Project Objective

This project demonstrates full-stack web development, REST API integration, speech synthesis, and modern user interface design.

## 📊 Project Status

Core functionality completed and tested locally.

---

⭐ VoiceFlow - Transforming Text into Voice.
## 📸 Application Screenshot

![VoiceFlow Application](screenshots/voiceflow.png)