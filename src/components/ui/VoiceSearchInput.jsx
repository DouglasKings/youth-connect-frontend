// frontend/src/components/ui/VoiceSearchInput.jsx

import React, { useState, useEffect } from "react";
import { Mic, MicOff } from "lucide-react";

// Check for browser support
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;

if (recognition) {
  recognition.continuous = false;
  recognition.lang = "en-US";
}

const VoiceSearchInput = ({ onSearch }) => {
  const [isListening, setIsListening] = useState(false);

  const handleListen = () => {
    if (!recognition) {
      alert("Sorry, your browser doesn't support voice search.");
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    if (!recognition) return;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onSearch(transcript); // Pass the result to the parent page
      recognition.stop();
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
    };
  }, [onSearch]);

  return (
    <div className="relative w-full max-w-lg">
      <input
        type="text"
        placeholder="Search for skills... or use the mic"
        className="w-full pl-4 pr-12 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
        onChange={(e) => onSearch(e.target.value)}
      />
      <button
        onClick={handleListen}
        className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full ${
          isListening
            ? "bg-uganda-red animate-pulse"
            : "bg-gray-600 hover:bg-uganda-yellow"
        }`}
      >
        {isListening ? (
          <MicOff className="w-5 h-5" />
        ) : (
          <Mic className="w-5 h-5" />
        )}
      </button>
    </div>
  );
};

export default VoiceSearchInput;
