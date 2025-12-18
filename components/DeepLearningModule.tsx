import React, { useState, useEffect, useRef } from 'react';
import { Layers, Zap, Flame, Trophy, ChevronsUp, AlertTriangle, Lightbulb, Siren, Wind, Gauge } from 'lucide-react';

interface Props {
  onBack: () => void;
}

type ObstacleType = 'ROCK' | 'BARRIER' | 'METEOR' | 'SMALL_FIREBALL';

interface Obstacle {
  id: number;
  y: number;
  type: ObstacleType;
  lanes: number[];
  speed: number;
}

const DeepLearningModule: React.FC<Props> = ({ onBack }) => {
  // 游戏状态
  const [showIntro, setShowIntro] = useState(true);
  const [showTip, setShowTip] = useState(false);
  const [currentTip, setCurrentTip] = useState("");
  const [layers, setLayers] = useState(1);
  const [carX, setCarX] = useState(50);
  const [prevCarX, setPrevCarX] = useState(50);
  
  // 障碍物数组状态
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [showWarning, setShowWarning] = useState(false);
  const [status, setStatus] = useState<'RUNNING' | 'CRASHED'>('RUNNING');
  const [score, setScore] = useState(0);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [shake, setShake] = useState(false);
  const [rumble, setRumble] = useState(false);
  
  const lastSpawnRef = useRef<number>(0);

  const tips = [
    "深度学习就像千层饼，层数越多，理解越丰富！",
    "每一层神经元都在提取更高级的特征。",
    "数据在网络里传输，就像电流流过大脑。",
    "第5层代表了终极算力，可以同时处理多个方向的危险！",
    "流星雨是对 AI 并行处理能力的终极考验。"
  ];

  useEffect(() => {
    if (status !== 'RUNNING' || showIntro) return;
    const timer = setInterval(() => {
        if (Math.random() > 0.7) {
            setCurrentTip(tips[Math.floor(Math.random() * tips.length)]);
            setShowTip(true);
            setTimeout(() => setShowTip(false), 4000);
        }
    }, 8000);
    return () => clearInterval(timer);
  }, [status, showIntro]);

  const upgradeLayers = () => {
    if (layers >= 5) return;
    setIsUpgrading(true);
    // 升级震动反馈
    setShake(true);
    setTimeout(() => {
        setLayers(l => l + 1);
        setIsUpgrading(false);
        setShake(false);
    }, 1500);
  };

  // 游戏主循环
  useEffect(() => {
    if (status === 'CRASHED' || isUpgrading || showIntro) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const spawnRate = Math.max(700, 2500 - layers * 400); // 第5层：每0.7秒一个障碍物

      // 生成逻辑
      if (now - lastSpawnRef.current > spawnRate) {
          lastSpawnRef.current = now;
          
          let newType: ObstacleType = 'ROCK';
          let newLanes = [20];
          let baseSpeed = 3 + layers * 0.7;

          const rand = Math.random();
          
          if (layers === 5) {
              // 第5层：混合波次 (流星雨 + 巨型陨石)
              if (rand > 0.6) {
                  // 流星雨模式
                  const count = Math.random() > 0.5 ? 2 : 1;
                  const possibleLanes = [20, 50, 80];
                  for(let i=0; i<count; i++) {
                      const lIdx = Math.floor(Math.random() * possibleLanes.length);
                      const l = possibleLanes.splice(lIdx, 1);
                      setObstacles(prev => [...prev, {
                          id: now + i,
                          y: -20,
                          type: 'SMALL_FIREBALL',
                          lanes: l,
                          speed: baseSpeed * 1.5
                      }]);
                  }
                  return;
              } else if (rand > 0.4) {
                  // 巨型陨石模式
                  newType = 'METEOR';
                  newLanes = Math.random() > 0.5 ? [20, 50] : [50, 80];
                  setShowWarning(true);
                  setTimeout(() => setShowWarning(false), 2000);
              } else {
                  // 普通石头增加干扰
                  newLanes = [[20], [50], [80]][Math.floor(Math.random() * 3)];
              }
          } else if (layers >= 4 && rand > 0.8) {
              newType = 'METEOR';
              newLanes = Math.random() > 0.5 ? [20, 50] : [50, 80];
              setShowWarning(true);
              setTimeout(() => setShowWarning(false), 2000);
          } else if (layers >= 3 && rand > 0.7) {
              newType = 'BARRIER';
              newLanes = Math.random() > 0.5 ? [20, 50] : [50, 80];
          } else {
              newLanes = [[20], [50], [80]][Math.floor(Math.random() * 3)];
          }

          setObstacles(prev => [...prev, {
              id: now,
              y: -50,
              type: newType,
              lanes: newLanes,
              speed: newType === 'METEOR' ? baseSpeed * 0.4 : baseSpeed
          }]);
      }

      // 更新位置与 AI 决策
      setObstacles(prev => {
          let hasRumble = false;
          const next = prev.map(obs => {
              if (obs.type === 'METEOR' && obs.y > -20 && obs.y < 100) hasRumble = true;
              
              // AI 躲避决策
              const reactionThreshold = 95 - (layers * 16);
              if (obs.y > reactionThreshold && obs.y < 90 && obs.lanes.includes(carX)) {
                  const lanes = [20, 50, 80];
                  const safeLanes = lanes.filter(l => !obs.lanes.includes(l));
                  if (safeLanes.length > 0) {
                      setPrevCarX(carX);
                      setCarX(safeLanes[Math.floor(Math.random() * safeLanes.length)]);
                  }
              }
              
              return { ...obs, y: obs.y + obs.speed };
          }).filter(obs => obs.y < 180);

          setRumble(hasRumble);
          return next;
      });

      // 碰撞检测
      obstacles.forEach(obs => {
          const hitRange = obs.type === 'METEOR' ? [50, 100] : [75, 95];
          if (obs.y > hitRange[0] && obs.y < hitRange[1] && obs.lanes.includes(carX)) {
              // 随着层数增加，容错率极低
              const failChance = Math.max(0.01, 0.45 - (layers * 0.09));
              if (Math.random() < failChance) {
                  setStatus('CRASHED');
                  setShake(true);
              }
          }
      });

      // 分数计算（第5层得分更快）
      setScore(s => s + (status === 'RUNNING' ? (layers === 5 ? 10 : layers) : 0));

    }, 30);

    return () => clearInterval(interval);
  }, [status, layers, carX, obstacles, isUpgrading, showIntro]);

  const resetGame = () => {
      setObstacles([]);
      setStatus('RUNNING');
      setScore(0);
      setShake(false);
      setShowWarning(false);
      setRumble(false);
  };

  const renderObstacle = (obs: Obstacle) => {
      const scale = 0.4 + obs.y/120;
      let leftPos = obs.lanes.length === 1 
        ? obs.lanes[0] 
        : (obs.lanes[0] + obs.lanes[obs.lanes.length-1]) / 2;

      const style = {
          top: `${obs.y}%`, 
          left: `${leftPos}%`, 
          transform: `translateX(-50%) scale(${scale})`
      };

      if (obs.type === 'METEOR') {
          return (
              <div key={obs.id} className="absolute z-20 flex flex-col items-center justify-center w-80 h-80" style={{...style, top: `${obs.y - 20}%`}}>
                  <div className="relative animate-shake">
                      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-full h-24 bg-gradient-to-t from-white/20 to-transparent rounded-full blur-xl animate-pulse"></div>
                      <div className="w-64 h-64 bg-slate-900 rounded-full relative overflow-hidden shadow-[0_0_50px_red] border-4 border-red-500/50">
                          <div className="absolute inset-0 opacity-80" style={{background: 'radial-gradient(circle at 30% 30%, #4a0404 0%, #1a0101 100%)'}}></div>
                          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,#ff4500_20px,#ff4500_25px)] opacity-30 animate-[road-move_2s_linear_infinite]"></div>
                          <div className="absolute top-10 left-10 w-12 h-12 bg-black/40 rounded-full blur-sm"></div>
                      </div>
                      <div className="absolute -inset-4 bg-orange-600 rounded-full blur-xl opacity-60 animate-pulse -z-10"></div>
                  </div>
              </div>
          );
      }

      if (obs.type === 'SMALL_FIREBALL') {
          return (
              <div key={obs.id} className="absolute z-20 w-16 h-16 flex items-center justify-center" style={style}>
                  <div className="text-4xl filter drop-shadow-[0_0_15px_yellow] animate-pulse">🔥</div>
                  <div className="absolute -top-12 w-6 h-24 bg-gradient-to-t from-orange-500 via-red-500 to-transparent blur-md"></div>
              </div>
          );
      }

      if (obs.type === 'BARRIER') {
          return (
              <div key={obs.id} className="absolute z-20 flex flex-col items-center justify-end w-48 h-24" style={style}>
                  <div className="w-full h-8 bg-yellow-400 border-y-4 border-black relative overflow-hidden flex items-center shadow-lg">
                      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent:10px,#000:10px,#000:20px)] opacity-50"></div>
                      <div className="w-full text-center text-black font-black text-[10px] z-10">危险 / DANGER</div>
                  </div>
              </div>
          );
      }

      return (
            <div key={obs.id} className="absolute z-20 flex flex-col items-center justify-end w-24 h-24" style={style}>
                <div className="text-6xl filter drop-shadow-[0_0_10px_red]">🪨</div>
                <div className="w-16 h-4 bg-black/40 blur-md rounded-full mt-[-10px]"></div>
            </div>
      );
  };

  const getCarVisual = () => {
      const colors = ['bg-slate-500', 'bg-blue-600', 'bg-purple-600', 'bg-red-600', 'bg-cyan-400'];
      const color = colors[layers - 1];
      const isL5 = layers === 5;
      
      return (
          <div className="relative">
              {/* 尾部拖尾特效 (Trail) - 确保在车底显示 */}
              <div className="absolute top-20 left-1/2 -translate-x-1/2 flex flex-col items-center -z-10">
                  <div className={`w-8 h-32 bg-gradient-to-b ${isL5 ? 'from-cyan-400 via-cyan-500/40 to-transparent' : 'from-blue-400 via-blue-500/20 to-transparent'} blur-md animate-pulse transform origin-top scale-y-125`}></div>
                  {isL5 && (
                      <div className="absolute top-0 w-16 h-48 bg-gradient-to-b from-cyan-300/40 to-transparent blur-xl"></div>
                  )}
              </div>

              {/* 第5层的残影特效 */}
              {isL5 && status === 'RUNNING' && (
                  <div 
                    className="absolute inset-0 opacity-20 blur-sm pointer-events-none"
                    style={{ left: `${(prevCarX - carX) * 0.8}%`, transition: 'left 0.15s ease-out' }}
                  >
                      <div className={`w-16 h-24 rounded-xl ${color} border-2 border-white/30`}></div>
                  </div>
              )}

              <div className={`relative w-16 h-24 transition-all duration-300 ${isUpgrading ? 'animate-[bounce_0.3s_infinite]' : ''}`}>
                  {/* 升级时的金色闪烁特效 */}
                  {isUpgrading && (
                      <div className="absolute -inset-8 bg-yellow-400 rounded-full blur-2xl opacity-60 animate-ping"></div>
                  )}
                  
                  {isL5 && <div className="absolute -inset-4 rounded-full border-2 border-cyan-300 border-dashed aura-effect pointer-events-none"></div>}
                  
                  <div className={`w-full h-full rounded-xl ${isUpgrading ? 'bg-yellow-300' : color} shadow-[inset_0_2px_10px_rgba(255,255,255,0.5)] relative overflow-hidden border-b-8 border-black/30 z-10 ${isL5 ? 'shadow-[0_0_25px_cyan]' : ''}`}>
                      <div className="absolute top-4 left-2 right-2 h-5 bg-blue-900/90 rounded-sm border border-blue-400/50 overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent animate-[road-move_1s_linear_infinite]"></div>
                      </div>
                      {isL5 && <div className="absolute inset-0 bg-cyan-400/10 animate-pulse"></div>}
                  </div>
                  
                  {/* 车轮细节 */}
                  <div className="absolute top-2 -left-2 w-3 h-6 bg-black rounded"></div>
                  <div className="absolute top-2 -right-2 w-3 h-6 bg-black rounded"></div>
                  <div className="absolute bottom-4 -left-2 w-3 h-6 bg-black rounded"></div>
                  <div className="absolute bottom-4 -right-2 w-3 h-6 bg-black rounded"></div>
              </div>
          </div>
      );
  };

  return (
    <div className={`w-full h-full flex flex-col md:flex-row bg-[#080808] text-white overflow-hidden relative ${shake ? 'shake' : ''}`}>
        
        {/* 升级全屏视觉冲击 */}
        {isUpgrading && (
            <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center bg-cyan-900/40 backdrop-blur-md animate-fade-in pointer-events-none">
                 <div className="bg-white/10 p-12 rounded-full border-4 border-cyan-400 animate-ping absolute"></div>
                 <h2 className="text-6xl font-black text-white pixel-font drop-shadow-[0_0_30px_cyan] mb-4">算力升级！</h2>
                 <p className="text-2xl text-cyan-300 font-bold">正在加载第 {layers + 1} 层神经网...</p>
            </div>
        )}

        {/* 任务简报遮罩 */}
        {showIntro && (
            <div className="absolute inset-0 z-[60] bg-black/95 flex items-center justify-center p-8 backdrop-blur-xl">
                <div className="max-w-2xl w-full border-4 border-cyan-500 bg-[#0a1120] p-8 rounded-2xl shadow-[0_0_60px_cyan] relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
                    <h2 className="text-3xl font-black text-cyan-400 mb-6 pixel-font tracking-widest text-center">任务简报</h2>
                    <div className="flex gap-8 items-start mb-8">
                        <div className="bg-cyan-900/40 p-5 rounded-2xl border border-cyan-500/50 shadow-inner"><Layers size={56} className="text-cyan-400"/></div>
                        <div className="space-y-5 text-slate-300 font-sans">
                            <p><strong className="text-white text-xl">深度学习的核心：层数</strong></p>
                            <p className="leading-relaxed">AI 的大脑由很多层“神经元”组成。层数越多，AI 越聪明，能应对更复杂的危机。</p>
                            <ul className="list-disc pl-5 space-y-3 text-cyan-200">
                                <li><strong>第 5 层：终极算力</strong> —— 迎接流星雨与巨型陨石的双重挑战！</li>
                                <li><strong>动态进化</strong> —— 升级时赛车动力响应和外观都会变得更强。</li>
                            </ul>
                        </div>
                    </div>
                    <button onClick={() => setShowIntro(false)} className="w-full bg-cyan-600 hover:bg-cyan-400 py-5 rounded-xl text-xl font-bold pixel-font shadow-[0_6px_0_#0891b2] active:translate-y-1 transition-all">启动引擎</button>
                </div>
            </div>
        )}

        {/* 随机提示弹窗 */}
        {showTip && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[55] animate-bounce">
                <div className="bg-cyan-500 text-black px-8 py-3 rounded-full border-2 border-white font-bold shadow-2xl flex items-center gap-3 text-base">
                    <Lightbulb size={24} className="fill-white"/> {currentTip}
                </div>
            </div>
        )}

        {/* --- 左侧面板 --- */}
        <div className="w-full md:w-80 bg-[#12121a] border-r-4 border-[#222] p-6 flex flex-col gap-6 relative z-20 shadow-2xl">
             <div className="text-center border-b border-slate-800 pb-4">
                <h2 className="text-cyan-400 font-black text-2xl tracking-tighter">神经元赛车手</h2>
                <div className="text-slate-600 text-[10px] mt-1 font-mono tracking-widest uppercase">Deep Intelligence v2.1</div>
            </div>

            <div className="bg-black/60 p-5 rounded-2xl border border-slate-800 relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex justify-between items-center mb-3">
                         <div className="text-xs text-slate-500 font-bold tracking-widest uppercase">大脑层数</div>
                         <div className="text-cyan-400 text-[10px] font-mono animate-pulse">同步率: {(layers*20)}%</div>
                    </div>
                    <div className="flex gap-2 h-4 mb-4">
                        {Array.from({length: 5}).map((_, i) => (
                            <div key={i} className={`flex-1 rounded-sm transition-all duration-700 ${i < layers ? 'bg-cyan-400 shadow-[0_0_15px_cyan]' : 'bg-slate-900'}`}></div>
                        ))}
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-6xl font-black text-white leading-none">{layers}</span>
                        <span className="text-slate-600 mb-1 font-bold italic">LV.</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 space-y-4">
                <button 
                    onClick={upgradeLayers}
                    disabled={layers >= 5 || isUpgrading}
                    className={`w-full py-6 rounded-2xl font-black text-xl flex flex-col items-center justify-center gap-1 transition-all relative overflow-hidden group
                        ${layers >= 5 ? 'bg-slate-900 text-slate-700 grayscale' : 'bg-gradient-to-r from-blue-700 to-cyan-600 text-white shadow-[0_5px_0_#1e3a8a] active:translate-y-1 active:shadow-none'}`}
                >
                    {isUpgrading ? <Zap className="animate-spin"/> : <ChevronsUp className="group-hover:-translate-y-1 transition-transform" />}
                    <span>{layers >= 5 ? '终极形态' : '神经元升级'}</span>
                    {layers < 5 && <div className="text-[10px] opacity-60 font-normal">点击增加大脑深度</div>}
                </button>
                
                <div className="bg-black/80 p-4 rounded-xl border border-slate-800 font-mono text-[10px] text-cyan-500/60 h-40 overflow-hidden relative">
                    <div className="absolute inset-0 data-rain opacity-20"></div>
                    <div className="relative leading-relaxed">
                        {`> 层级_${layers}_激活\n> 响应延迟: ${Math.max(8, 90 - layers*15)}ms\n> 决策树: 正常运行\n> 并行计算: ${layers >= 5 ? '最大化' : '受限'}\n` + (layers === 5 ? '> 警告：进入超频模式' : '')}
                        <br/>
                        {`> 当前任务分: ${score}`}
                    </div>
                </div>
            </div>

            <div className="bg-black/40 p-5 rounded-2xl border border-slate-800 shadow-inner text-center">
                 <div className="flex items-center justify-center gap-2 text-xs text-slate-500 mb-2 font-bold"><Trophy size={16} className="text-yellow-500"/> 最终同步得分</div>
                 <div className="text-4xl text-yellow-500 font-mono pixel-font tracking-widest">
                     {score.toString().padStart(6, '0')}
                 </div>
            </div>
            <button onClick={resetGame} className="text-[10px] text-slate-700 hover:text-red-500 transition-colors py-2">系统重启 (REBOOT)</button>
        </div>

        {/* --- 右侧游戏区域 --- */}
        <div className={`flex-1 relative bg-[#050505] overflow-hidden ${rumble ? 'animate-shake' : ''}`}>
            
            {/* 动态背景背景特效 */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0a1a3a_0%,#000_100%)]"></div>
            
            {/* 第5层专属数据网格 */}
            {layers === 5 && (
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent:1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent:1px)] bg-[length:50px_50px] animate-[road-move_0.3s_linear_infinite] opacity-40"></div>
            )}
            
            {/* 警告提示 */}
            {showWarning && status === 'RUNNING' && (
                <div className="absolute top-12 w-full z-50 flex justify-center animate-pulse">
                    <div className="bg-red-700 text-white px-10 py-3 font-black border-4 border-yellow-400 shadow-[0_0_30px_red] flex items-center gap-4 skew-x-[-10deg]">
                         <Siren size={28}/> 检测到严重威胁！立即躲避 <Siren size={28}/>
                    </div>
                </div>
            )}

            {/* 赛道容器 */}
            <div className="absolute bottom-0 w-full max-w-2xl left-1/2 -translate-x-1/2 h-full bg-slate-900/5 border-x-[6px] border-slate-800 perspective-[1200px]">
                <div className="absolute inset-0 moving-road opacity-25"></div>
                
                {/* 赛道分界线 */}
                <div className="absolute inset-0 flex justify-center gap-24">
                    <div className="w-[2px] h-full bg-cyan-400/10 shadow-[0_0_15px_cyan]"></div>
                    <div className="w-[2px] h-full bg-cyan-400/10 shadow-[0_0_15px_cyan]"></div>
                </div>

                {/* 障碍物渲染 */}
                {obstacles.map(obs => renderObstacle(obs))}

                {/* 赛车渲染 */}
                <div 
                    className="absolute bottom-24 z-30 transition-all duration-200 ease-out"
                    style={{ left: `${carX}%`, transform: 'translateX(-50%)' }}
                >
                    {getCarVisual()}
                </div>

                {/* 崩溃视觉效果 */}
                {status === 'CRASHED' && (
                    <div className="absolute inset-0 z-50 bg-red-950/40 backdrop-blur-md flex flex-col items-center justify-center animate-fade-in">
                         <div className="bg-black border-4 border-red-600 p-10 rounded-3xl text-center shadow-[0_0_80px_red] transform scale-110">
                            <div className="relative mb-6">
                                <Flame size={100} className="text-red-600 mx-auto animate-bounce"/>
                                <div className="absolute inset-0 text-7xl animate-ping opacity-30">💥</div>
                            </div>
                            <h2 className="text-5xl font-black mb-3 pixel-font text-white tracking-widest">同步失败</h2>
                            <p className="text-red-500 font-mono text-sm mb-10 tracking-widest">神经连接已断开</p>
                            <button onClick={resetGame} className="bg-red-600 hover:bg-red-500 text-white px-16 py-5 rounded-2xl text-2xl font-bold pixel-font shadow-[0_6px_0_#7f1d1d] active:translate-y-1 active:shadow-none transition-all">重试</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default DeepLearningModule;