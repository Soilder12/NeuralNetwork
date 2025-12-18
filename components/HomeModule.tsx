import React from 'react';
import { ModuleType } from '../types';
import { Zap, Skull, Car, Play } from 'lucide-react';

interface Props {
  onStart: (module: ModuleType) => void;
}

const HomeModule: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] opacity-20 pointer-events-none"></div>
      
      <div className="z-10 text-center mb-10">
          <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 font-black tracking-tighter filter drop-shadow-[0_5px_0_#b45309] transform -skew-x-6">
            AI 极客游乐场
          </h1>
          <p className="text-slate-400 mt-4 text-sm md:text-xl font-mono animate-pulse pixel-font">PRESS START TO PLAY</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl z-10 px-4">
        
        {/* Game 1 Card */}
        <div 
            onClick={() => onStart(ModuleType.NEURON)}
            className="group relative bg-slate-800 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-4 transition-all duration-300 border-4 border-slate-700 hover:border-green-400 hover:shadow-[0_0_30px_rgba(74,222,128,0.4)]"
        >
            <div className="h-40 bg-green-600 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
                 <Zap size={64} className="text-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="p-4 text-center">
                <div className="text-green-400 text-xs font-bold mb-1 tracking-widest pixel-font">GAME 01</div>
                <h3 className="text-2xl text-white font-bold mb-2">史莱姆工厂</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                    学习 <span className="text-green-400 font-bold">权重 (Weight)</span><br/>
                    控制机械臂进行分拣！
                </p>
                <div className="mt-4 inline-flex items-center gap-2 bg-slate-900 px-4 py-2 rounded text-xs text-white group-hover:bg-green-500 transition-colors font-bold">
                    <Play size={12}/> 开始挑战
                </div>
            </div>
        </div>

        {/* Game 2 Card */}
        <div 
            onClick={() => onStart(ModuleType.NETWORK)}
            className="group relative bg-slate-800 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-4 transition-all duration-300 border-4 border-slate-700 hover:border-purple-400 hover:shadow-[0_0_30px_rgba(192,132,252,0.4)]"
        >
             <div className="h-40 bg-purple-600 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
                 <Skull size={64} className="text-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="p-4 text-center">
                <div className="text-purple-400 text-xs font-bold mb-1 tracking-widest pixel-font">GAME 02</div>
                <h3 className="text-2xl text-white font-bold mb-2">怪兽通缉令</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                     学习 <span className="text-purple-400 font-bold">特征组合</span><br/>
                    拼凑出正确的目标怪兽！
                </p>
                <div className="mt-4 inline-flex items-center gap-2 bg-slate-900 px-4 py-2 rounded text-xs text-white group-hover:bg-purple-500 transition-colors font-bold">
                    <Play size={12}/> 开始挑战
                </div>
            </div>
        </div>

        {/* Game 3 Card */}
        <div 
            onClick={() => onStart(ModuleType.DEEP_LEARNING)}
            className="group relative bg-slate-800 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-4 transition-all duration-300 border-4 border-slate-700 hover:border-red-400 hover:shadow-[0_0_30px_rgba(248,113,113,0.4)]"
        >
             <div className="h-40 bg-red-600 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
                 <Car size={64} className="text-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="p-4 text-center">
                <div className="text-red-400 text-xs font-bold mb-1 tracking-widest pixel-font">GAME 03</div>
                <h3 className="text-2xl text-white font-bold mb-2">像素赛车手</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                     学习 <span className="text-red-400 font-bold">深度学习</span><br/>
                    升级 AI 大脑躲避障碍！
                </p>
                <div className="mt-4 inline-flex items-center gap-2 bg-slate-900 px-4 py-2 rounded text-xs text-white group-hover:bg-red-500 transition-colors font-bold">
                    <Play size={12}/> 开始挑战
                </div>
            </div>
        </div>

      </div>
      
      <div className="mt-12 text-xs text-slate-600 pixel-font animate-pulse">
          CREDITS: INSERT COIN TO CONTINUE
      </div>
    </div>
  );
};

export default HomeModule;