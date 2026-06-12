import React, { useState } from 'react';
import { backendClient } from '../services/backendService';
import SettingsPanel, { Preferences } from './SettingsPanel';

interface Message {
  role: string;
  text: string;
}

interface ChatBoxProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatBox: React.FC<ChatBoxProps> = ({ messages, isLoading }) => {
  const [input, setInput] = useState('');
  const [preferences, setPreferences] = useState<Preferences>({
    enableImage: true,
    enableTTS: true,
    personality: "Dungeon Master AI",
    artStyle: "Cinematic"
  });

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Optimistic UI update handled by parent, but we push message here
    backendClient.sendMessage(input, preferences);
    setInput('');
  };

  return (
    <div className="w-1/2 flex flex-col pr-4">
      <h1 className="text-3xl font-bold mb-4 font-medieval text-amber-500 tracking-wider drop-shadow-md">Nexus Forge</h1>
      
      <SettingsPanel preferences={preferences} onChange={setPreferences} />

      <div className="flex-grow overflow-auto mb-4 border border-stone-700 p-4 rounded bg-stone-800 shadow-inner">
        {messages.length === 0 && (
          <p className="text-stone-500 italic text-center mt-10">Start your adventure by sending a message.</p>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-4 ${msg.role === 'user' ? 'text-right text-blue-300' : 'text-left text-amber-200'}`}>
            <strong>{msg.role === 'user' ? 'You' : 'DM'}:</strong>
            <p className="mt-1">{msg.text}</p>
          </div>
        ))}
        {isLoading && <div className="text-stone-400 italic mt-2 animate-pulse">DM is thinking...</div>}
      </div>

      <div className="flex gap-2">
        <input 
          type="text" 
          value={input} 
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          className="flex-grow p-3 rounded bg-stone-700 border border-stone-600 focus:outline-none focus:border-amber-500 transition-colors"
          placeholder="What do you do?"
        />
        <button 
          onClick={handleSend}
          disabled={isLoading}
          className="px-6 py-2 bg-amber-700 hover:bg-amber-600 disabled:bg-stone-600 disabled:text-stone-400 rounded font-bold text-white transition-colors shadow-md"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
