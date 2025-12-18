import React, { useState } from 'react';
import { ModuleType } from './types';
import HomeModule from './components/HomeModule';
import NeuronModule from './components/NeuronModule';
import NetworkModule from './components/NetworkModule';
import DeepLearningModule from './components/DeepLearningModule';
import { Home, Gamepad2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentModule, setCurrentModule] = useState<ModuleType>(ModuleType.HOME);

  const renderModule = () => {
    switch (currentModule) {
      case ModuleType.HOME:
        return <HomeModule onStart={(mod) => setCurrentModule(mod)} />;
      case ModuleType.NEURON:
        return <NeuronModule onBack={() => setCurrentModule(ModuleType.HOME)} />;
      case ModuleType.NETWORK:
        return <NetworkModule onBack={() => setCurrentModule(ModuleType.HOME)} />;
      case ModuleType.DEEP_LEARNING:
        return <DeepLearningModule onBack={() => setCurrentModule(ModuleType.HOME)} />;
      default:
        return <HomeModule onStart={(mod) => setCurrentModule(mod)} />;
    }
  };

  return (
    <div className="h-screen w-screen bg-[#111] flex items-center justify-center p-2 md:p-8">
      {/* Arcade Cabinet Frame */}
      <div className="relative w-full max-w-6xl h-full max-h-[900px] bg-[#222] rounded-3xl border-8 border-[#333] shadow-2xl overflow-hidden flex flex-col crt">
        
        {/* Top Bar */}
        <div className="bg-[#111] p-2 flex justify-between items-center border-b-4 border-[#333] z-50 px-4">
             <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
             </div>
             <div className="text-xs text-slate-500 font-mono tracking-widest">AI ARCADE SYSTEM v2.0</div>
             {currentModule !== ModuleType.HOME && (
                 <button onClick={() => setCurrentModule(ModuleType.HOME)} className="text-yellow-400 hover:text-white flex items-center gap-2 text-sm font-bold bg-[#333] px-3 py-1 rounded">
                    <Home size={16}/> 退出游戏
                 </button>
             )}
        </div>

        {/* Screen Content */}
        <div className="flex-1 overflow-hidden relative bg-[#0f0f1a]">
           {renderModule()}
        </div>
        
      </div>
    </div>
  );
};

export default App;