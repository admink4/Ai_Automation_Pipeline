import React, { useState, useEffect } from 'react';
import { backendClient, TurnResponse } from './services/backendService';
import ChatBox from './components/ChatBox';
import SceneViewer from './components/SceneViewer';

const App: React.FC = () => {
  const [messages, setMessages] = useState<{role: string, text: string}[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentImage, setCurrentImage] = useState<string | null>(null);

  useEffect(() => {
    // 1. Connect on mount
    backendClient.connect();

    // 2. Setup listeners
    backendClient.onTurnResponse(async (data: TurnResponse) => {
      setIsLoading(false);
      setMessages(prev => [...prev, { role: 'model', text: data.text }]);
      
      if (data.media?.image_url) {
        setCurrentImage(data.media.image_url);
      }

      if (data.media?.audio_data) {
         try {
           const audio = new Audio(data.media.audio_data);
           await audio.play();
         } catch (e) {
           console.error("Error playing TTS audio: ", e);
         }
      }
    });

    backendClient.onStatusChange((status) => {
      if (status === 'thinking') setIsLoading(true);
    });

    // 3. Cleanup connection on unmount
    return () => {
      backendClient.disconnect();
    };
  }, []);

  // Sync user messages optimistically
  const handleUserMessage = (text: string) => {
    setMessages(prev => [...prev, { role: 'user', text }]);
  };

  return (
    <div className="flex h-screen bg-stone-950 text-stone-200 p-6 font-sans">
      <div 
        onClick={() => { /* Hack to capture input event for optimistic UI without prop drilling */ }} 
        className="contents" 
        onKeyDown={(e) => {
           if (e.key === 'Enter') {
             const input = (e.target as HTMLInputElement).value;
             if (input.trim()) handleUserMessage(input);
           }
        }}
      >
        <ChatBox messages={messages} isLoading={isLoading} />
        <SceneViewer currentImage={currentImage} />
      </div>
    </div>
  );
};

export default App;
