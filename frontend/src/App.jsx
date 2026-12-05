import { useState, useEffect } from "react";

const API = "http://127.0.0.1:8000";

const languages = {
  "en-US": "English",
  "ta-IN": "Tamil",
  "hi-IN": "Hindi",
  "te-IN": "Telugu",
  "ml-IN": "Malayalam",
  "kn-IN": "Kannada",
  "fr-FR": "French",
  "de-DE": "German",
  "es-ES": "Spanish",
};

export default function App() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en-US");
  const [voice, setVoice] = useState("female");
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    fetch(`${API}/api/health`)
      .then((res) => setConnected(res.ok))
      .catch(() => setConnected(false));
  }, []);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const wordCount = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  async function generateSpeech() {
    if (!text.trim() || loading) return;

    setLoading(true);
    setError("");
    setAudioUrl("");

    try {
      const response = await fetch(`${API}/api/tts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: text.trim(),
          language,
          voice,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));

        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Speech generation failed."
        );
      }

      const blob = await response.blob();
      setAudioUrl(URL.createObjectURL(blob));
      setConnected(true);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to backend. Check the Python server."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  function clearAll() {
    setText("");
    setAudioUrl("");
    setError("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white px-5 py-10">

      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-8">

          <div className="text-5xl mb-4">🎙️</div>

          <h1 className="text-4xl font-bold mb-3">
            Text-to-Speech
          </h1>

          <p className="text-slate-300">
            Transform your text into natural-sounding speech
          </p>

          <div className="mt-4 inline-flex items-center gap-2 bg-slate-800 rounded-full px-4 py-2 text-sm">

            <span
              className={`w-2.5 h-2.5 rounded-full ${
                connected ? "bg-green-400" : "bg-red-400"
              }`}
            />

            {connected
              ? "Backend Connected"
              : "Backend Not Connected"}

          </div>

        </div>

        <div className="bg-slate-800/90 rounded-2xl p-6 shadow-2xl">

          <label
            htmlFor="speech-text"
            className="block font-semibold mb-3"
          >
            Enter your text
          </label>

          <textarea
            id="speech-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            disabled={loading}
            placeholder="Type or paste your text here..."
            className="w-full h-44 bg-slate-900 border border-slate-600 rounded-xl p-4 outline-none focus:border-indigo-400 resize-none"
          />

          <div className="flex justify-between text-sm text-slate-400 mt-2">

            <span>Words: {wordCount}</span>

            <span>Characters: {text.length}/500</span>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

            <div>
              <label
                htmlFor="language"
                className="block mb-2"
              >
                Language
              </label>

              <select
                id="language"
                value={language}
                disabled={loading}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3"
              >
                {Object.entries(languages).map(
                  ([code, name]) => (
                    <option key={code} value={code}>
                      {name}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="voice"
                className="block mb-2"
              >
                Voice
              </label>

              <select
                id="voice"
                value={voice}
                disabled={loading}
                onChange={(e) => setVoice(e.target.value)}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>

          </div>

          <div className="flex gap-3 mt-6">

            <button
              onClick={generateSpeech}
              disabled={loading || !text.trim()}
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl py-4 font-semibold transition flex items-center justify-center gap-3"
            >
              {loading && (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}

              {loading
                ? "Generating Speech..."
                : "🎙 Generate Speech"}
            </button>

            <button
              onClick={clearAll}
              disabled={loading}
              className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 px-5 rounded-xl"
            >
              Clear
            </button>

          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 bg-red-950/60 border border-red-500 text-red-300 rounded-xl p-4"
            >
              {error}
            </div>
          )}

          <div className="mt-6 bg-slate-900 rounded-xl p-5">

            <h2 className="font-semibold text-center mb-4">
              Generated Audio
            </h2>

            {audioUrl ? (
              <div>

                <p className="text-green-400 text-center mb-4">
                  ✓ Speech generated successfully!
                </p>

                <audio
                  key={audioUrl}
                  controls
                  src={audioUrl}
                  className="w-full"
                />

                <a
                  href={audioUrl}
                  download="speech.mp3"
                  className="block text-center bg-green-600 hover:bg-green-500 rounded-xl p-3 mt-4 font-semibold transition"
                >
                  ⬇ Download MP3
                </a>

              </div>
            ) : (
              <p className="text-slate-400 text-center text-sm">
                Your generated speech will appear here.
              </p>
            )}

          </div>

        </div>

        <p className="text-center text-slate-400 text-sm mt-6">
          Powered by React • Python FastAPI • Edge TTS
        </p>

      </div>

    </div>
  );
}