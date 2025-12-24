import { useState, useEffect } from 'react';

const useVoiceCommands = (actions) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.warn("Speech Recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = (event) => console.error("Speech Recognition Error:", event.error);
    
    recognition.onresult = (event) => {
      const current = event.resultIndex;
      const command = event.results[current][0].transcript.toLowerCase().trim();
      setTranscript(command);
      console.log("Voice Command Received:", command);

      // Simple keyword matching
      if (command.includes('warehouse')) actions.filterWarehouse();
      if (command.includes('retail')) actions.filterRetail();
      if (command.includes('all regions') || command.includes('clear')) actions.resetFilters();
      if (command.includes('critical') || command.includes('risk')) actions.toggleRisk();
      if (command.includes('crisis') || command.includes('simulate')) actions.triggerCrisis();
    };

    if (isListening) {
      recognition.start();
    } else {
      recognition.stop();
    }

    return () => recognition.stop();
  }, [isListening]); // Re-bind if listening state toggles

  const toggleListening = () => setIsListening(!isListening);

  return { isListening, toggleListening, transcript };
};

export default useVoiceCommands;
