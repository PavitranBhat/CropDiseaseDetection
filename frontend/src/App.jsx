import { useEffect, useState } from "react";
import "./App.css";

import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import UploadSection from "./components/UploadSection";
import ResultSection from "./components/ResultSection";
import HowItWorks from "./components/HowItWorks";

import { fetchRemedy } from "./utils/api";
import { useApi } from "./hooks/useApi";
import { uiText } from "./utils/i18n";

export default function App() {
  const api = useApi();

  // 🔐 Auth
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 🌐 Language
  const [language, setLanguage] = useState("en");
  const labels = uiText[language];

  // 📂 File + Result
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [prediction, setPrediction] = useState(null);

  // 📜 HISTORY (persisted)
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("history");
    return saved ? JSON.parse(saved) : [];
  });

  // ⚠️ States
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // 📸 Image preview
  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [selectedFile]);

  // 💾 SAVE HISTORY TO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  // 📤 File select
  const handleFileSelect = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image");
      return;
    }

    setSelectedFile(file);
    setPrediction(null);
    setError(null);
  };

  // 🤖 Analyze
  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError("Please upload an image");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await api.predictDisease(selectedFile);

      // ✅ FETCH AI ADVICE
      const remedy = await fetchRemedy(result.label);

      const finalPrediction = {
        ...result,
        remedy: remedy?.text || remedy || "No advice available",
      };

      setPrediction(finalPrediction);

      // ✅ SAVE TO HISTORY
      const newItem = {
        id: Date.now(),
        label: finalPrediction.label || "Unknown",
        confidence: finalPrediction.confidence,
        image: previewUrl,
        time: new Date().toLocaleString(),
      };

      setHistory((prev) => [newItem, ...prev.slice(0, 4)]); // max 5 items

    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // 🔁 Reset
  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl("");
    setPrediction(null);
    setError(null);
  };

  // 🔐 LOGIN
  if (!isLoggedIn) {
    return (
      <Login
        initialLanguage={language}
        onLogin={({ lang }) => {
          setLanguage(lang);
          setIsLoggedIn(true);
        }}
      />
    );
  }

  // 🎯 MAIN UI
  return (
    <div className="app-root">

      <Navbar
        language={language}
        setLanguage={setLanguage}
        labels={labels}
      />

      <div className="section-container">

        {/* HERO */}
        <Hero labels={labels} />

        {/* BEFORE UPLOAD */}
        {!prediction && (
          <>
            <UploadSection
              labels={labels}
              selectedFile={selectedFile}
              previewUrl={previewUrl}
              loading={loading}
              error={error}
              onFileSelect={handleFileSelect}
              onAnalyze={handleAnalyze}
            />

            <HowItWorks labels={labels} />
          </>
        )}

        {/* AFTER UPLOAD */}
        {prediction && (
       <ResultSection
  labels={labels}
  prediction={prediction}
  previewUrl={previewUrl}
  history={history}
  onReset={handleReset}
  language={language}   // ✅ IMPORTANT
/>
        )}

      </div>
    </div>
  );
}