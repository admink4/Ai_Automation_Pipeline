import React from 'react';

export interface Preferences {
  enableImage: boolean;
  enableTTS: boolean;
  personality: string;
  artStyle: string;
}

interface SettingsPanelProps {
  preferences: Preferences;
  onChange: (prefs: Preferences) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ preferences, onChange }) => {
  return (
    <div className="bg-stone-800 border border-stone-700 p-4 rounded-lg mb-4 text-sm shadow-md">
      <h3 className="text-amber-500 font-bold mb-3 border-b border-stone-700 pb-1">Forge Settings</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-2 cursor-pointer text-stone-300 hover:text-amber-200 transition-colors">
            <input 
              type="checkbox" 
              checked={preferences.enableImage}
              onChange={(e) => onChange({...preferences, enableImage: e.target.checked})}
              className="accent-amber-600 w-4 h-4 cursor-pointer"
            />
            Generate Scene Images
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-stone-300 hover:text-amber-200 transition-colors">
            <input 
              type="checkbox" 
              checked={preferences.enableTTS}
              onChange={(e) => onChange({...preferences, enableTTS: e.target.checked})}
              className="accent-amber-600 w-4 h-4 cursor-pointer"
            />
            Enable Voice Synthesis
          </label>
        </div>
        
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-stone-400">
            <span className="text-xs uppercase tracking-wider font-bold">AI Personality</span>
            <select 
              value={preferences.personality}
              onChange={(e) => onChange({...preferences, personality: e.target.value})}
              className="bg-stone-900 border border-stone-600 rounded p-1.5 text-stone-200 focus:outline-none focus:border-amber-500 text-sm"
            >
              <option value="Dungeon Master AI">Dungeon Master</option>
              <option value="Sci-Fi Ship Computer">Sci-Fi Ship Computer</option>
              <option value="Mysterious Guide">Mysterious Guide</option>
              <option value="Snarky Narrator">Snarky Narrator</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-stone-400">
            <span className="text-xs uppercase tracking-wider font-bold">Art Style</span>
            <select 
              value={preferences.artStyle}
              onChange={(e) => onChange({...preferences, artStyle: e.target.value})}
              className="bg-stone-900 border border-stone-600 rounded p-1.5 text-stone-200 focus:outline-none focus:border-amber-500 text-sm"
              disabled={!preferences.enableImage}
            >
              <option value="Cinematic">Cinematic</option>
              <option value="Anime">Anime</option>
              <option value="Dark Fantasy">Dark Fantasy</option>
              <option value="Cyberpunk">Cyberpunk</option>
              <option value="Oil Painting">Oil Painting</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
