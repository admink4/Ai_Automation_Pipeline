import React from 'react';

interface SceneViewerProps {
  currentImage: string | null;
}

const SceneViewer: React.FC<SceneViewerProps> = ({ currentImage }) => {
  return (
    <div className="w-1/2 border border-stone-700 rounded bg-stone-800 flex items-center justify-center overflow-hidden shadow-lg relative">
      {currentImage ? (
        <img 
          src={currentImage} 
          alt="Scene" 
          className="w-full h-full object-cover animate-fade-in" 
        />
      ) : (
        <div className="text-stone-500 text-center flex flex-col items-center">
          <div className="w-16 h-16 mb-4 opacity-50 border-4 border-dashed border-stone-500 rounded-full animate-spin-slow"></div>
          <p className="text-2xl font-medieval mb-2 text-stone-400">The Adventure Awaits</p>
          <p className="text-sm">Scene visualizer will appear here</p>
        </div>
      )}
    </div>
  );
};

export default SceneViewer;
