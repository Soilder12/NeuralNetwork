import React, { useState, useEffect } from 'react';
import { RefreshCw, Search, Check, X, Skull, Fingerprint, Anchor, Puzzle, Lightbulb } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const NetworkModule: React.FC<Props> = ({ onBack }) => {
  const [showIntro, setShowIntro] = useState(true);
  const [showTip, setShowTip] = useState(false);
  const [currentTip, setCurrentTip] = useState("");

  const tips = [
    "复杂的问题可以拆解成简单的特征组合。",
    "每一个'隐藏层'神经元都在专门寻找某一种特定的特征。",
    "这就是'人脸识别'的原理！先找鼻子眼睛，再拼成一张脸。",
    "如果特征找错了，拼出来的怪兽也就错了。",
    "神经网络就像玩拼图，把对的碎片放在对的位置。"
  ];

  useEffect(() => {
    if (showIntro) return;
    const timer = setInterval(() => {
        if (Math.random() > 0.7) {
            setCurrentTip(tips[Math.floor(Math.random() * tips.length)]);
            setShowTip(true);
            setTimeout(() => setShowTip(false), 4000);
        }
    }, 10000);
    return () => clearInterval(timer);
  }, [showIntro]);

  // Now 5 Features
  const [target, setTarget] = useState({ 
      eye: 1, 
      mouth: 0, 
      color: 1,
      horn: 0,
      body: 1
  });
  
  const [activations, setActivations] = useState([false, false, false, false, false]); 

  const toggleNeuron = (idx: number) => {
    const newActs = [...activations];
    newActs[idx] = !newActs[idx];
    setActivations(newActs);
  };

  const isWin = 
    (activations[0] === (target.eye === 1)) &&
    (activations[1] === (target.mouth === 1)) &&
    (activations[2] === (target.color === 1)) &&
    (activations[3] === (target.horn === 1)) &&
    (activations[4] === (target.body === 1));

  const newMission = () => {
    setTarget({
        eye: Math.random() > 0.5 ? 1 : 0,
        mouth: Math.random() > 0.5 ? 1 : 0,
        color: Math.random() > 0.5 ? 1 : 0,
        horn: Math.random() > 0.5 ? 1 : 0,
        body: Math.random() > 0.5 ? 1 : 0,
    });
    setActivations([false, false, false, false, false]);
  };

  // Helper to render a monster based on features
  const renderMonster = (feats: {eye: number, mouth: number, color: number, horn: number, body: number}) => {
      // Body Shape
      const bodyClass = feats.body === 1 ? 'rounded-xl' : 'rounded-full';
      // Color
      const bgClass = feats.color === 1 ? 'bg-green-500' : 'bg-red-500';
      
      return (
        <div className={`relative w-32 h-32 ${bodyClass} ${bgClass} border-4 border-black flex flex-col items-center justify-center transition-all duration-300 shadow-xl`}>
             {/* Horns */}
             <div className="absolute -top-6 w-full flex justify-between px-2">
                 {feats.horn === 1 ? (
                     <>
                        <div className="w-4 h-8 bg-yellow-400 border-2 border-black rounded-t-full -rotate-12"></div>
                        <div className="w-4 h-8 bg-yellow-400 border-2 border-black rounded-t-full rotate-12"></div>
                     </>
                 ) : (
                     <>
                        <div className="w-1 h-6 bg-black"></div>
                        <div className="w-1 h-6 bg-black"></div>
                     </>
                 )}
             </div>

             {/* Eyes */}
             <div className="text-4xl z-10 mt-2">
                 {feats.eye === 1 ? '👁️' : '👀'}
             </div>

             {/* Mouth */}
             <div className="text-4xl z-10">
                 {feats.mouth === 1 ? '👄' : '____'}
             </div>
             
             {/* Texture Overlay */}
             {feats.body === 0 && <div className="absolute inset-2 border-2 border-black/10 rounded-full"></div>}
        </div>
      );
  };

  return (
    <div className="w-full h-full flex flex-col items-center p-4 bg-slate-900 overflow-y-auto relative">
      
       {/* Intro Overlay */}
        {showIntro && (
            <div className="absolute inset-0 z-[60] bg-black/90 flex items-center justify-center p-8 backdrop-blur-md">
                <div className="max-w-2xl w-full border-4 border-purple-500 bg-[#0f172a] p-8 rounded-2xl shadow-[0_0_50px_purple] relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
                    <h2 className="text-3xl font-black text-purple-400 mb-4 pixel-font tracking-widest text-center">MISSION BRIEFING</h2>
                    <div className="flex gap-6 items-start mb-6">
                        <div className="bg-purple-900/30 p-4 rounded-full border border-purple-500/50">
                            <Puzzle size={48} className="text-purple-400"/>
                        </div>
                        <div className="space-y-4 text-sm text-slate-300 font-mono leading-relaxed">
                            <p><strong className="text-white text-lg">核心概念：隐藏层 (Hidden Layers)</strong></p>
                            <p>AI 是怎么认出物体的？它把物体拆成一堆小碎片（特征）。</p>
                            <ul className="list-disc pl-5 space-y-2 text-purple-200">
                                <li><strong>拆解</strong>：一张脸 = 眼睛 + 嘴巴 + 颜色 + 形状...</li>
                                <li><strong>隐藏层</strong>：中间的神经元负责寻找这些特征。比如有的神经元只负责看"有没有尖牙"。</li>
                                <li><strong>合成</strong>：把所有特征组合起来，就是 AI 看到的答案！</li>
                            </ul>
                            <p className="text-yellow-400">任务：根据通缉令，激活正确的特征神经元，合成出目标怪兽！</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setShowIntro(false)}
                        className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded border-b-4 border-purple-800 active:border-b-0 active:translate-y-1 transition-all pixel-font"
                    >
                        START SEARCH (开始搜寻)
                    </button>
                </div>
            </div>
        )}

        {/* Tip Popup */}
        {showTip && (
            <div className="absolute top-20 right-10 z-[55] animate-bounce max-w-xs">
                 <div className="bg-white text-black px-4 py-3 rounded-xl border-4 border-black font-bold shadow-xl flex items-start gap-3 pixel-font text-xs">
                    <Lightbulb size={24} className="fill-yellow-400 text-black flex-shrink-0"/>
                    <span>{currentTip}</span>
                </div>
                 <div className="w-4 h-4 bg-white rotate-45 border-r-4 border-b-4 border-black absolute right-10 -bottom-2"></div>
            </div>
        )}

       {/* Header */}
       <div className="w-full max-w-6xl flex justify-between items-center mb-6 bg-slate-800 p-4 rounded-xl border-4 border-slate-700">
            <div>
                <h2 className="text-purple-400 text-xs font-bold tracking-widest pixel-font mb-1">GAME 02</h2>
                <h1 className="text-2xl text-white font-bold">怪兽通缉令 Lv.2</h1>
            </div>
            <button onClick={newMission} className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded font-bold text-sm border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 flex items-center gap-2 transition-all">
                <RefreshCw size={16}/> 刷新任务
            </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 xl:gap-12 items-start w-full justify-center flex-1 max-w-7xl">
        
        {/* LEFT: TARGET */}
        <div className="relative group self-center lg:self-start">
             <div className="absolute -inset-2 bg-yellow-400 rotate-2 rounded-lg blur opacity-30 group-hover:opacity-60 transition-opacity"></div>
             <div className="bg-[#e6d5b8] text-[#2c241b] p-6 rounded shadow-xl rotate-[-2deg] w-64 flex flex-col items-center border-4 border-[#2c241b] relative z-10">
                <div className="w-full text-center border-b-4 border-[#2c241b] pb-2 mb-4">
                    <h3 className="font-black text-3xl tracking-widest pixel-font">WANTED</h3>
                    <div className="text-xs font-bold">通缉目标</div>
                </div>
                
                <div className={`w-40 h-40 border-4 border-[#2c241b] mb-4 flex items-center justify-center bg-white/50`}>
                     {renderMonster(target)}
                </div>

                <div className="w-full bg-[#2c241b] text-[#e6d5b8] p-2 text-center font-mono text-xs break-all">
                    Code: {target.eye}{target.mouth}{target.color}{target.horn}{target.body}
                </div>
            </div>
        </div>

        {/* CENTER: CONTROLS */}
        <div className="bg-slate-800 p-6 rounded-xl border-4 border-slate-700 shadow-2xl flex-1 max-w-2xl w-full">
             <div className="text-center text-xs text-purple-400 font-bold mb-4 pixel-font uppercase tracking-widest">Hidden Layers (Feature Extraction)</div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 
                 {[
                     { label: '神经元 A: 眼睛', feat: '独眼', icon: '👁️' },
                     { label: '神经元 B: 嘴巴', feat: '红唇', icon: '👄' },
                     { label: '神经元 C: 肤色', feat: '绿色', icon: '🎨' },
                     { label: '神经元 D: 头饰', feat: '牛角', icon: '😈' },
                     { label: '神经元 E: 体型', feat: '方形', icon: '🔲' },
                 ].map((item, idx) => (
                    <button key={idx} onClick={() => toggleNeuron(idx)} className="w-full flex items-center gap-3 bg-slate-900 p-3 rounded border-2 border-slate-600 hover:border-purple-400 transition-all group active:scale-95">
                        <div className={`w-12 h-6 rounded-full relative transition-colors duration-200 ${activations[idx] ? 'bg-green-500 shadow-[0_0_10px_lime]' : 'bg-slate-700'}`}>
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${activations[idx] ? 'left-7' : 'left-1'}`}></div>
                        </div>
                        <div className="text-left flex-1">
                            <div className="text-[10px] text-slate-500 font-mono">{item.label}</div>
                            <div className={`font-bold text-sm ${activations[idx] ? 'text-white' : 'text-slate-600'}`}>{activations[idx] ? item.feat : '---'}</div>
                        </div>
                        <div className="text-2xl opacity-50">{item.icon}</div>
                    </button>
                 ))}

             </div>
             
             <div className="mt-6 text-[10px] text-slate-400 bg-black/30 p-2 rounded text-center">
                 提示：观察通缉令上的特征，点亮对应的神经元。例如：如果是绿色的，就点亮 C。
             </div>
        </div>

        {/* RIGHT: RESULT */}
        <div className="flex flex-col items-center self-center lg:self-start">
             <div className="text-center text-xs text-slate-400 font-bold mb-2 pixel-font">最终合成 (OUTPUT)</div>
             
             <div className={`relative w-56 h-56 border-8 transition-all duration-300 rounded-xl flex items-center justify-center bg-slate-900
                ${isWin ? 'border-green-400 shadow-[0_0_40px_lime]' : 'border-red-900 grayscale opacity-80'}
             `}>
                 {renderMonster({
                     eye: activations[0] ? 1 : 0,
                     mouth: activations[1] ? 1 : 0,
                     color: activations[2] ? 1 : 0,
                     horn: activations[3] ? 1 : 0,
                     body: activations[4] ? 1 : 0,
                 })}

                 {/* Stamp */}
                 {isWin && (
                     <div className="absolute inset-0 flex items-center justify-center rotate-[-10deg] z-20">
                         <div className="border-8 border-green-500 text-green-500 font-black text-4xl px-6 py-2 rounded bg-black/80 backdrop-blur pixel-font animate-bounce">
                             MATCHED!
                         </div>
                     </div>
                 )}
             </div>

             <div className="mt-6 flex gap-2">
                 {isWin ? (
                    <div className="flex items-center gap-2 text-green-400 font-bold bg-green-900/30 px-6 py-3 rounded-full border border-green-500/50 animate-pulse">
                        <Check size={24}/> 抓捕成功！
                    </div>
                 ) : (
                    <div className="flex items-center gap-2 text-red-400 font-bold bg-red-900/30 px-6 py-3 rounded-full border border-red-500/50">
                        <X size={24}/> 特征不符
                    </div>
                 )}
             </div>
        </div>

      </div>
    </div>
  );
};

export default NetworkModule;