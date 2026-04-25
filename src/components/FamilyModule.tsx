import React from 'react';
import { Volume2, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

export function FamilyModule() {
  return (
    <div className="bg-white rounded-[32px] shadow-sm border border-[#F2EDE4] overflow-hidden flex flex-col h-full">
      <div className="bg-[#FAF9F6] border-b border-[#F2EDE4] px-6 py-5 flex justify-between items-center text-[#4A4F44]">
        <h2 className="text-xl font-serif italic font-bold">模块五：家庭协同与权限管理</h2>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Left Column: Elderly Simplified View */}
        <div className="flex bg-[#F2EDE4] rounded-3xl overflow-hidden col-span-1 lg:col-span-1">
           <div className="w-1/3 bg-[#E5DFD3] flex items-end justify-center pt-6 pb-2">
              <div className="text-6xl opacity-90">👵</div>
           </div>
           <div className="w-2/3 p-6 flex flex-col justify-center">
              <div className="text-[10px] text-[#A8A297] font-bold uppercase tracking-widest mb-2">现在该给乐乐吃：</div>
              <div className="text-2xl font-serif italic font-bold text-[#4A4F44] mb-6 leading-tight">酸奶 + <br/>苹果切块</div>
              
              <div className="flex flex-col gap-3 mt-auto">
                 <button className="w-full bg-[#7C8B76] hover:bg-[#687663] active:scale-95 transition-all text-white py-3 rounded-full font-bold shadow-sm">
                    我知道了
                 </button>
                 <button className="w-full bg-white border border-[#E5DFD3] text-[#7C8B76] py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#FAF9F6] transition-all">
                    <Volume2 className="w-4 h-4" /> <span className="text-xs">播放语音</span>
                 </button>
              </div>
           </div>
        </div>

        {/* Middle Column 1: Family Feed */}
        <div className="col-span-1 flex flex-col border-x border-[#E5DFD3] px-0 lg:px-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">家庭动态 <span className="text-[10px] font-sans not-italic text-[#A8A297] uppercase tracking-widest ml-1">全家同步</span></h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4 flex-1">
             <div className="bg-[#FAF9F6] border border-[#F2EDE4] rounded-2xl p-4 flex flex-col justify-between">
                <div>
                   <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs shadow-sm border border-[#E5DFD3]">👩🏻</div>
                      <span className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest">妈妈</span>
                   </div>
                   <div className="text-sm text-[#3D3B38] font-medium leading-relaxed mt-2">完成了本周采购清单</div>
                </div>
                <div className="text-[10px] text-[#A8A297] mt-3 font-medium">10:20</div>
             </div>

             <div className="bg-[#FAF9F6] border border-[#7C8B76]/20 rounded-2xl p-4 flex flex-col justify-between shadow-sm">
                <div>
                   <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs shadow-sm border border-[#E5DFD3]">👨🏻</div>
                      <span className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest">爸爸</span>
                   </div>
                   <div className="text-sm text-[#3D3B38] font-medium leading-relaxed mt-2">提醒乐乐完成运动</div>
                </div>
                <div className="text-[10px] text-[#7C8B76] mt-3 font-bold flex items-center gap-1">19:05 <span className="w-1.5 h-1.5 bg-[#7C8B76] rounded-full"></span></div>
             </div>

             <div className="bg-[#FAF9F6] border border-[#F2EDE4] rounded-2xl p-4 flex flex-col justify-between">
                <div>
                   <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs shadow-sm border border-[#E5DFD3]">👵</div>
                      <span className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest">奶奶</span>
                   </div>
                   <div className="text-sm text-[#3D3B38] font-medium leading-relaxed mt-2">打卡：健康加餐</div>
                </div>
                <div className="text-[10px] text-[#A8A297] mt-3 font-medium">17:30</div>
             </div>

             <div className="bg-[#D6B08D]/10 border border-[#D6B08D]/20 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden">
                <div>
                   <div className="flex items-center gap-2 mb-2 relative z-10">
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs shadow-sm border border-[#D6B08D]">👦🏻</div>
                      <span className="text-[10px] font-bold text-[#D6B08D] uppercase tracking-widest">乐乐</span>
                   </div>
                   <div className="text-sm text-[#5A5A40] leading-relaxed relative z-10 font-medium mt-2">完成作息打卡，获得</div>
                   <div className="text-sm font-bold text-[#D6B08D] mt-1 flex items-center gap-1 relative z-10">⭐ 金币 +10</div>
                </div>
                <div className="text-[10px] text-[#A8A297] mt-3 font-medium relative z-10">21:35</div>
             </div>
          </div>
        </div>

        {/* Middle Column 2: Chat / Group */}
        <div className="col-span-1 flex flex-col border-r border-[#E5DFD3] pr-0 lg:pr-6">
           <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">家庭群组</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-5 text-sm pr-2">
             <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-white border border-[#E5DFD3] shadow-sm rounded-full flex items-center justify-center text-sm shrink-0">👩🏻</div>
                <div className="flex-1">
                   <div className="flex items-end gap-2 mb-1">
                      <span className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest">妈妈</span>
                   </div>
                   <div className="bg-[#F2EDE4] px-4 py-2.5 rounded-2xl rounded-tl-sm text-[#4A4F44] inline-block font-medium">
                      乐乐今天睡得很早，真棒！ 🌙
                   </div>
                   <div className="text-[10px] text-[#A8A297] mt-1 text-right w-full block">21:36</div>
                </div>
             </div>

             <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-white border border-[#E5DFD3] shadow-sm rounded-full flex items-center justify-center text-sm shrink-0">👨🏻</div>
                <div className="flex-1">
                   <div className="flex items-end gap-2 mb-1">
                      <span className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest">爸爸</span>
                   </div>
                   <div className="bg-[#FAF9F6] border border-[#F2EDE4] px-4 py-2.5 rounded-2xl rounded-tl-sm text-[#4A4F44] inline-block font-medium">
                      已经把周末去游乐园设为奖励啦！ 🎢
                   </div>
                   <div className="text-[10px] text-[#A8A297] mt-1 text-right w-full block">21:37</div>
                </div>
             </div>

             <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-white border border-[#E5DFD3] shadow-sm rounded-full flex items-center justify-center text-sm shrink-0">👩🏻</div>
                <div className="flex-1">
                   <div className="flex items-end gap-2 mb-1">
                      <span className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest">妈妈</span>
                   </div>
                   <div className="bg-[#7C8B76]/10 px-4 py-2.5 rounded-2xl rounded-tl-sm text-[#4A4F44] inline-block font-medium border border-[#7C8B76]/20">
                      我知道了，以后不随便给他零食啦 😅
                   </div>
                   <div className="text-[10px] text-[#A8A297] mt-1 text-right w-full block">21:38</div>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Roles & Settings */}
        <div className="col-span-1 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">成员与权限管理</h3>
          </div>

          <div className="space-y-4 flex-1">
             <div className="flex justify-between items-center bg-[#FAF9F6] border border-[#F2EDE4] p-3 rounded-2xl">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white border border-[#E5DFD3] shadow-sm rounded-full flex items-center justify-center text-sm">👩🏻</div>
                   <div>
                      <div className="text-sm font-bold text-[#4A4F44]">妈妈 <span className="text-[10px] font-normal text-[#A8A297] uppercase tracking-widest ml-1">管理员</span></div>
                      <div className="text-[10px] text-[#A8A297]">可管理全部内容</div>
                   </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#7C8B76]"></span>
             </div>

             <div className="flex justify-between items-center bg-[#FAF9F6] border border-[#F2EDE4] p-3 rounded-2xl">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white border border-[#E5DFD3] shadow-sm rounded-full flex items-center justify-center text-sm">👨🏻</div>
                   <div>
                      <div className="text-sm font-bold text-[#4A4F44]">爸爸</div>
                      <div className="text-[10px] text-[#A8A297]">可查看与提醒</div>
                   </div>
                </div>
             </div>

             <div className="flex justify-between items-center bg-[#FAF9F6] border border-[#F2EDE4] p-3 rounded-2xl">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white border border-[#E5DFD3] shadow-sm rounded-full flex items-center justify-center text-sm">👵</div>
                   <div>
                      <div className="text-sm font-bold text-[#4A4F44]">奶奶 <span className="text-[10px] font-normal text-[#A8A297] uppercase tracking-widest ml-1">简易模式</span></div>
                      <div className="text-[10px] text-[#A8A297]">仅接收关键提醒</div>
                   </div>
                </div>
             </div>

             <div className="flex justify-between items-center bg-[#FAF9F6] border border-[#F2EDE4] p-3 rounded-2xl">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white border border-[#E5DFD3] shadow-sm rounded-full flex items-center justify-center text-sm">👦🏻</div>
                   <div>
                      <div className="text-sm font-bold text-[#4A4F44]">乐乐</div>
                      <div className="text-[10px] text-[#A8A297]">儿童端账号</div>
                   </div>
                </div>
             </div>
          </div>

          <button className="w-full mt-4 bg-white border border-[#D6B08D] text-[#D6B08D] py-3 rounded-full text-sm font-bold flex justify-center items-center gap-2 hover:bg-[#FAF9F6] transition-colors">
             <Plus className="w-4 h-4" /> 邀请成员
          </button>
        </div>
      </div>
    </div>
  );
}
