import React from 'react';
import { Target, Gift, Store, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export function GameModule() {
  return (
    <div className="bg-white rounded-[32px] shadow-sm border border-[#F2EDE4] overflow-hidden flex flex-col h-full">
      <div className="bg-[#FAF9F6] border-b border-[#F2EDE4] px-6 py-5 flex justify-between items-center text-[#4A4F44]">
        <h2 className="text-xl font-serif italic font-bold">模块四：儿童专属的“游戏化”激励端</h2>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
        {/* Left Column: Pet Avatar */}
        <div className="flex flex-col border border-[#E5DFD3] bg-[#FAF9F6] rounded-[24px] overflow-hidden relative pb-16">
           <div className="p-5 relative z-10 w-full text-[#4A4F44] bg-[#F2EDE4]">
             <div className="font-serif italic font-bold text-lg">我的宠物：乐乐龙</div>
             <div className="text-3xl font-bold mt-1 text-[#7C8B76]">Lv.15</div>
             <div className="mt-4 w-full">
                <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-[#A8A297] mb-2"><span>经验值</span> <span>680/1000</span></div>
                <div className="h-2 w-full bg-[#E5DFD3] rounded-full overflow-hidden">
                   <div className="h-full bg-[#7C8B76] w-[68%] rounded-full shadow-sm"></div>
                </div>
             </div>
           </div>
           
           <div className="flex-1 flex justify-center items-center relative min-h-[140px] z-0 mt-4">
             <div className="relative transform scale-110 translate-y-2 drop-shadow-md hover:scale-125 hover:-translate-y-2 transition-transform duration-500 cursor-pointer">
               <div className="text-8xl opacity-90">🐉</div>
               {/* Sparkles */}
               <div className="absolute top-0 right-0 text-[#D6B08D] animate-pulse text-2xl">✨</div>
               <div className="absolute top-8 -left-4 text-[#D6B08D] animate-pulse text-xl delay-300">✨</div>
             </div>
           </div>

           <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-sm border border-[#E5DFD3] flex gap-3 items-center z-10">
              <div className="w-10 h-10 rounded-full bg-[#F2EDE4] flex items-center justify-center text-xl shrink-0">👶</div>
              <div className="text-xs text-[#5A5A40] italic leading-tight">太棒啦！你让乐乐龙<br/>又长大了一点！</div>
              <div className="ml-auto text-[#D6B08D] animate-bounce">🤎</div>
           </div>
        </div>

        {/* Middle Column: Tasks */}
        <div className="flex flex-col border-r border-[#E5DFD3] pr-0 md:pr-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">今日任务</h3>
            <button className="text-[10px] text-[#A8A297] font-bold uppercase tracking-widest hover:text-[#7C8B76]">全部</button>
          </div>

          <div className="space-y-3 flex-1">
             <div className="bg-[#FAF9F6] border border-[#F2EDE4] rounded-2xl p-3 flex items-center gap-3">
                <div className="text-2xl bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm">🥛</div>
                <div className="flex-1">
                   <div className="font-bold text-sm text-[#3D3B38]">喝够 6 杯水</div>
                   <div className="w-full bg-[#E5DFD3] h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-[#7C8B76] w-full"></div>
                   </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <span className="text-[10px] font-bold text-[#A8A297]">6/6</span>
                   <CheckCircle2 className="w-4 h-4 text-[#7C8B76]" />
                </div>
             </div>

             <div className="bg-[#FAF9F6] border border-[#F2EDE4] rounded-2xl p-3 flex items-center gap-3">
                <div className="text-2xl bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm">🍎</div>
                <div className="flex-1">
                   <div className="font-bold text-sm text-[#3D3B38]">吃健康加餐</div>
                   <div className="w-full bg-[#E5DFD3] h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-[#7C8B76] w-full"></div>
                   </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <span className="text-[10px] font-bold text-[#A8A297]">1/1</span>
                   <CheckCircle2 className="w-4 h-4 text-[#7C8B76]" />
                </div>
             </div>

             <div className="bg-[#FAF9F6] border border-[#F2EDE4] rounded-2xl p-3 flex items-center gap-3">
                <div className="text-2xl bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm">🏃‍♂️</div>
                <div className="flex-1">
                   <div className="font-bold text-sm text-[#3D3B38]">运动 30 分钟</div>
                   <div className="w-full bg-[#E5DFD3] h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-[#D6B08D] w-full"></div>
                   </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <span className="text-[10px] font-bold text-[#D6B08D]">35/30</span>
                   <CheckCircle2 className="w-4 h-4 text-[#7C8B76]" />
                </div>
             </div>

             <div className="bg-[#FAF9F6] border border-[#F2EDE4] rounded-2xl p-3 flex items-center gap-3">
                <div className="text-2xl bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm">🌙</div>
                <div className="flex-1">
                   <div className="font-bold text-sm text-[#3D3B38]">21:30 前睡觉</div>
                </div>
                <div className="flex flex-col items-end">
                   <span className="text-xs font-bold text-[#7C8B76]">21:20</span>
                   <CheckCircle2 className="w-4 h-4 text-[#7C8B76] mt-1" />
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Coin Rewards */}
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">家庭金币</h3>
            <button className="text-[10px] font-bold uppercase tracking-widest text-[#A8A297] border border-[#E5DFD3] px-3 py-1 rounded-full hover:bg-[#F2EDE4]">金币明细</button>
          </div>

          <div className="flex items-center gap-4 mb-6 bg-[#F2EDE4] p-5 rounded-[24px]">
             <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm text-2xl border-4 border-[#FAF9F6]">
                ⭐
             </div>
             <div>
                <div className="text-4xl font-serif italic text-[#4A4F44]">320 <span className="text-xs font-sans not-italic text-[#A8A297] font-bold ml-1">枚</span></div>
             </div>
          </div>

          <h4 className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest mb-3">兑换奖励</h4>
          
          <div className="space-y-3 flex-1 text-sm">
             <div className="flex items-center justify-between group cursor-pointer bg-[#FAF9F6] hover:bg-white p-3 rounded-2xl border border-[#F2EDE4] transition-colors">
                <div className="flex items-center gap-3">
                   <div className="text-xl w-8 text-center opacity-80">🎢</div>
                   <div className="font-bold text-[#3D3B38]">周末去游乐园</div>
                </div>
                <div className="flex items-center gap-1 font-bold text-[#D6B08D]">
                   <span className="text-xs">🪙</span> 500
                </div>
             </div>
             
             <div className="flex items-center justify-between group cursor-pointer bg-[#FAF9F6] hover:bg-white p-3 rounded-2xl border border-[#F2EDE4] transition-colors">
                <div className="flex items-center gap-3">
                   <div className="text-xl w-8 text-center opacity-80">📚</div>
                   <div className="font-bold text-[#3D3B38]">买一本喜欢的书</div>
                </div>
                <div className="flex items-center gap-1 font-bold text-[#D6B08D]">
                   <span className="text-xs">🪙</span> 200
                </div>
             </div>

             <div className="flex items-center justify-between group cursor-pointer bg-[#FAF9F6] hover:bg-white p-3 rounded-2xl border border-[#F2EDE4] transition-colors">
                <div className="flex items-center gap-3">
                   <div className="text-xl w-8 text-center opacity-80">🎮</div>
                   <div className="font-bold text-[#3D3B38]">免除一次家务</div>
                </div>
                <div className="flex items-center gap-1 font-bold text-[#D6B08D]">
                   <span className="text-xs">🪙</span> 150
                </div>
             </div>
          </div>

          <button className="w-full mt-4 bg-[#7C8B76] hover:bg-[#687663] text-white py-3 rounded-full text-sm font-bold shadow-sm transition-all active:scale-95">
            我要兑换
          </button>
        </div>
      </div>
    </div>
  );
}
