import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Trash2, Archive, Play, Settings, Lightbulb, Scale, Scan } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const NeuronModule: React.FC<Props> = ({ onBack }) => {
  const [showIntro, setShowIntro] = useState(true);
  const [showTip, setShowTip] = useState(false);
  const [currentTip, setCurrentTip] = useState("");

  const [score, setScore] = useState(0);
  const [weight, setWeight] = useState(1); // 1 = Keep, -1 = Trash
  const [currentSlime, setCurrentSlime] = useState<'GOOD' | 'BAD'>('GOOD');
  const [isScanning, setIsScanning] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [feedback, setFeedback] = useState<'NONE'|'HIT'|'MISS'>('NONE');

  const tips = [
    "权重(Weight)就像是'偏心'。权重越高，我们越重视它！",
    "神经元就像一个开关，只有信号足够强才会打开。",
    "训练模型其实就是不断调整这些权重，直到它变聪明。",
    "计算机只认识数字，所以我们把'好坏'变成了'1和-1'。",
    "单个神经元能做的事很少，但几十亿个神经元就能聊天画画！"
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

  const generateSlime = () => {
    setCurrentSlime(Math.random() > 0.5 ? 'GOOD' : 'BAD');
    setIsProcessing(false);
    setIsScanning(false);
    setFeedback('NONE');
  };

  const handleAction = () => {
    if (isProcessing || isScanning) return;
    setIsScanning(true);

    // Scan phase
    setTimeout(() => {
        setIsScanning(false);
        setIsProcessing(true);

        let success = false;
        if (currentSlime === 'GOOD' && weight === 1) success = true;
        if (currentSlime === 'BAD' && weight === -1) success = true;

        setTimeout(() => {
            if (success) {
                setScore(s => s + 10);
                setFeedback('HIT');
            } else {
                setScore(s => Math.max(0, s - 5));
                setFeedback('MISS');
            }
            
            setTimeout(generateSlime, 1000);
        }, 600); 
    }, 1000); // Scanning duration
  };

  return (
    <div className="w-full h-full flex flex-col items-center p-4 bg-[#0a0a0a] relative overflow-hidden">
        
        {/* Intro Overlay */}
        {showIntro && (
            <div className="absolute inset-0 z-[60] bg-black/90 flex items-center justify-center p-8 backdrop-blur-md">
                <div className="max-w-2xl w-full border-4 border-green-500 bg-[#0f172a] p-8 rounded-2xl shadow-[0_0_50px_lime] relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
                    <h2 className="text-3xl font-black text-green-400 mb-4 pixel-font tracking-widest text-center">MISSION BRIEFING</h2>
                    <div className="flex gap-6 items-start mb-6">
                        <div className="bg-green-900/30 p-4 rounded-full border border-green-500/50">
                            <Scale size={48} className="text-green-400"/>
                        </div>
                        <div className="space-y-4 text-sm text-slate-300 font-mono leading-relaxed">
                            <p><strong className="text-white text-lg">核心概念：权重 (Weight)</strong></p>
                            <p>欢迎来到史莱姆工厂！AI 是怎么做决定的？它靠**数学**。</p>
                            <ul className="list-disc pl-5 space-y-2 text-green-200">
                                <li>输入(Input)：史莱姆是好的(+1)还是坏的(-1)？</li>
                                <li><strong>权重(Weight)</strong>：这是你控制的！设置成正(+1)还是负(-1)？</li>
                                <li>输出(Output)：输入 x 权重。结果是正的就保留，负的就扔掉！</li>
                            </ul>
                            <p className="text-yellow-400">任务：调整机械臂的方向（权重），把绿色的好史莱姆留下，红色的坏史莱姆扔掉！</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setShowIntro(false)}
                        className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded border-b-4 border-green-800 active:border-b-0 active:translate-y-1 transition-all pixel-font"
                    >
                        START WORKING (开工)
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

        {/* Background Tech Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1a202c_0%,#000_100%)] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[length:40px_40px] pointer-events-none"></div>

        {/* Header */}
        <div className="w-full max-w-4xl flex justify-between items-center mb-6 bg-slate-900/80 p-4 rounded-xl border border-slate-700 z-10 shadow-[0_0_20px_rgba(0,255,0,0.1)] relative backdrop-blur">
            <div>
                <h2 className="text-green-500 text-xs font-bold tracking-widest pixel-font mb-1">GAME 01</h2>
                <h1 className="text-2xl text-white font-bold tracking-wider">AI 生化实验室</h1>
            </div>
            <div className="bg-black/50 px-6 py-2 rounded border border-green-500/30 text-center flex flex-col items-center">
                <div className="text-[10px] text-green-500 mb-1">DATA POINTS</div>
                <div className="text-2xl text-white font-mono pixel-font text-shadow-green">{score.toString().padStart(4, '0')}</div>
            </div>
        </div>

        {/* Game Area */}
        <div className="relative w-full max-w-3xl flex-1 bg-[#111] rounded-xl border-4 border-[#333] flex flex-col items-center justify-end overflow-hidden shadow-2xl mb-6 perspective-[1000px]">
            
            {/* Feedback Overlay */}
            <div className="absolute top-1/3 w-full text-center z-50 pointer-events-none">
                 {feedback === 'HIT' && <div className="text-6xl font-black text-green-400 animate-bounce pixel-font drop-shadow-[0_0_20px_lime] tracking-widest">SUCCESS</div>}
                 {feedback === 'MISS' && <div className="text-6xl font-black text-red-500 animate-shake pixel-font drop-shadow-[0_0_20px_red] tracking-widest">ERROR</div>}
            </div>

            {/* Ceiling Lab Lights */}
            <div className="absolute top-0 w-full h-48 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none"></div>

            {/* The Conveyor Belt (Holographic) */}
            <div className="absolute bottom-0 w-[80%] h-[100%] bg-gradient-to-t from-blue-900/20 to-transparent border-x border-blue-500/20 origin-bottom transform rotate-x-60 shadow-[0_0_50px_blue]">
                 <div className="w-full h-full moving-road opacity-30"></div>
                 {/* Laser guide lines */}
                 <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500/50 blur-sm"></div>
                 <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-500/50 blur-sm"></div>
            </div>

            {/* Left Bin (Red Portal) */}
            <div className={`absolute left-0 bottom-20 w-32 h-64 flex flex-col items-center justify-center transition-all duration-300 transform
                ${weight === -1 ? 'translate-x-4 opacity-100' : '-translate-x-10 opacity-30'}`}>
                {/* Vortex effect */}
                <div className="absolute w-full h-full bg-red-900/20 rounded-full blur-xl animate-pulse"></div>
                <div className="w-4 h-[80%] bg-red-500 rounded-full blur-md shadow-[0_0_30px_red]"></div>
                <div className="absolute text-red-500 font-bold rotate-90 whitespace-nowrap tracking-[1em] text-xs">DISCARD</div>
            </div>

            {/* Right Bin (Green Portal) */}
            <div className={`absolute right-0 bottom-20 w-32 h-64 flex flex-col items-center justify-center transition-all duration-300 transform
                ${weight === 1 ? '-translate-x-4 opacity-100' : 'translate-x-10 opacity-30'}`}>
                {/* Vortex effect */}
                <div className="absolute w-full h-full bg-green-900/20 rounded-full blur-xl animate-pulse"></div>
                <div className="w-4 h-[80%] bg-green-500 rounded-full blur-md shadow-[0_0_30px_lime]"></div>
                <div className="absolute text-green-500 font-bold -rotate-90 whitespace-nowrap tracking-[1em] text-xs">KEEP</div>
            </div>

            {/* The Robotic Arm Base */}
            <div className="absolute bottom-[-50px] left-1/2 -translate-x-1/2 w-48 h-32 bg-slate-800 rounded-t-full border border-slate-600 z-30 shadow-2xl">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-2 bg-blue-500/50 rounded-full shadow-[0_0_10px_blue]"></div>
            </div>

            {/* The Arm */}
            <div 
                className="absolute bottom-0 left-1/2 w-16 h-72 bg-gradient-to-t from-slate-800 to-slate-600 origin-bottom transition-transform duration-500 z-20 border-x border-slate-500 shadow-2xl rounded-t-lg"
                style={{
                    transform: `translateX(-50%) rotate(${
                        isProcessing 
                            ? (weight === 1 ? '40deg' : '-40deg') 
                            : '0deg'
                    })`
                }}
            >
                {/* Tech details */}
                <div className="absolute top-10 left-1/2 -translate-x-1/2 w-2 h-40 bg-black/30 rounded-full"></div>
                <div className="absolute top-1/3 w-full h-1 bg-blue-400/50"></div>
                <div className="absolute bottom-1/3 w-full h-1 bg-blue-400/50"></div>
                
                {/* Claw Head */}
                <div className="absolute -top-12 -left-8 w-32 h-20 bg-slate-700 rounded-xl border border-slate-500 flex justify-center items-end pb-2 shadow-lg">
                     <div className="w-20 h-2 bg-blue-500/80 shadow-[0_0_15px_cyan]"></div>
                     <div className="absolute -bottom-4 w-4 h-8 bg-blue-400/30 blur-sm"></div>
                </div>
            </div>

            {/* Scanner Effect */}
            {isScanning && (
                <div className="absolute bottom-60 left-0 w-full h-2 bg-red-500/80 shadow-[0_0_20px_red] z-50 animate-[scan_1s_ease-in-out]"></div>
            )}
            <style>{`@keyframes scan { 0% { bottom: 300px; opacity: 0; } 50% { opacity: 1; } 100% { bottom: 100px; opacity: 0; } }`}</style>

            {/* The Slime */}
            <div 
                className={`absolute bottom-60 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 
                    ${isProcessing 
                        ? (weight === 1 ? 'translate-x-[300px] translate-y-[50px] scale-0 rotate-180' : 'translate-x-[-300px] translate-y-[50px] scale-0 -rotate-180') 
                        : 'animate-bounce'
                    }`}
            >
                {currentSlime === 'GOOD' ? (
                    <div className="relative group">
                        <div className="absolute -inset-6 bg-green-500 blur-xl opacity-30 group-hover:opacity-50 transition-opacity animate-pulse"></div>
                        <div className="w-24 h-24 bg-green-400 rounded-full border-2 border-green-200 shadow-[inset_-10px_-10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/30"></div>
                            <div className="absolute top-6 left-6 w-4 h-4 bg-white rounded-full opacity-80"></div>
                            <div className="text-black/80 font-black text-3xl z-10">^_^</div>
                        </div>
                    </div>
                ) : (
                    <div className="relative group">
                         <div className="absolute -inset-6 bg-red-500 blur-xl opacity-30 group-hover:opacity-50 transition-opacity animate-pulse"></div>
                        <div className="w-24 h-20 bg-red-600 rounded-t-2xl rounded-b-lg border-2 border-red-400 shadow-[inset_-10px_-10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center relative overflow-hidden">
                             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                             <div className="absolute top-4 left-4 w-4 h-4 bg-white rounded-full opacity-60"></div>
                            <div className="text-white font-black text-3xl z-10">X_X</div>
                        </div>
                    </div>
                )}
            </div>

        </div>

        {/* Controls */}
        <div className="flex gap-6 w-full max-w-3xl items-stretch h-24">
             <button 
                onClick={() => setWeight(-1)}
                className={`flex-1 rounded-xl border-b-4 active:border-b-0 active:translate-y-1 font-bold flex flex-col items-center justify-center gap-2 transition-all group relative overflow-hidden
                    ${weight === -1 ? 'bg-red-900/50 border-red-500 text-red-400 shadow-[0_0_20px_rgba(255,0,0,0.3)]' : 'bg-[#1a1a1a] border-[#333] text-slate-600'}`}
             >
                 <div className="absolute inset-0 bg-red-500/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                 <ArrowLeft size={32} className="group-hover:-translate-x-1 transition-transform relative z-10"/>
                 <div className="text-xs tracking-wider relative z-10">REJECT (丢弃)</div>
             </button>

             <button 
                onClick={handleAction}
                disabled={isProcessing || isScanning}
                className="flex-[2] bg-blue-600 hover:bg-blue-500 text-white text-2xl font-black rounded-xl border-b-8 border-blue-800 active:border-b-0 active:translate-y-2 transition-all pixel-font shadow-[0_0_30px_rgba(37,99,235,0.4)] flex items-center justify-center gap-4 group relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <div className="bg-black/20 p-2 rounded-full group-hover:rotate-180 transition-transform duration-500">
                    <Scan size={32}/>
                </div>
                {isScanning ? 'SCANNING...' : 'SCAN & SORT'}
            </button>

             <button 
                onClick={() => setWeight(1)}
                className={`flex-1 rounded-xl border-b-4 active:border-b-0 active:translate-y-1 font-bold flex flex-col items-center justify-center gap-2 transition-all group relative overflow-hidden
                    ${weight === 1 ? 'bg-green-900/50 border-green-500 text-green-400 shadow-[0_0_20px_rgba(0,255,0,0.3)]' : 'bg-[#1a1a1a] border-[#333] text-slate-600'}`}
             >
                 <div className="absolute inset-0 bg-green-500/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                 <ArrowRight size={32} className="group-hover:translate-x-1 transition-transform relative z-10"/>
                 <div className="text-xs tracking-wider relative z-10">KEEP (保留)</div>
             </button>
        </div>

    </div>
  );
};

export default NeuronModule;