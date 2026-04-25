import React from 'react';
import { Home, Activity, Apple, CheckSquare, Gamepad2, Users, FileText, Settings, Cloud } from 'lucide-react';
import { cn } from '../lib/utils';

export function Sidebar({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) {
  const navItems = [
    { id: 'home', icon: Home, label: '首页' },
    { id: 'health', icon: Activity, label: '健康监测' },
    { id: 'diet', icon: Apple, label: '营养饮食' },
    { id: 'routine', icon: CheckSquare, label: '作息任务' },
    { id: 'game', icon: Gamepad2, label: '游戏激励' },
    { id: 'family', icon: Users, label: '家庭协同' },
    { id: 'report', icon: FileText, label: '报告中心' },
    { id: 'settings', icon: Settings, label: '设置中心' },
  ];

  return (
    <aside className="w-64 bg-[#F2EDE4] border-r border-[#E5DFD3] text-[#3D3B38] flex flex-col p-6 flex-shrink-0 sticky top-0 h-screen overflow-y-auto hidden md:flex">
      <div className="flex items-center gap-3 mb-10 mt-2 px-2 text-[#4A4F44]">
        <Cloud className="w-9 h-9 text-[#7C8B76]" />
        <span className="font-bold text-[17px] leading-tight font-serif italic text-[#4A4F44]">
          AI儿童健康<br />成长协同平台
        </span>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-medium text-[15px]",
              activeTab === item.id 
                ? "bg-white text-[#7C8B76] shadow-sm font-serif italic border border-[#E5DFD3]" 
                : "text-[#A8A297] hover:bg-white/60 hover:text-[#7C8B76]"
            )}
          >
            <item.icon className="w-5 h-5 opacity-90" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-8 bg-[#FAF9F6] rounded-3xl p-5 flex flex-col items-center shadow-sm border border-[#E5DFD3]">
        <div className="w-16 h-16 rounded-full bg-[#D6B08D] border-2 border-white mb-3 overflow-hidden flex items-center justify-center text-3xl shadow-sm text-white">
          👦🏻
        </div>
        <div className="text-[#4A4F44] font-serif italic font-bold text-lg">乐乐 <span className="text-[#A8A297] text-sm font-sans not-italic font-normal">| 8岁</span></div>
        <div className="mt-4 flex flex-col items-center">
           <div className="text-xs text-[#A8A297] uppercase tracking-widest font-bold mb-2">家庭金币</div>
           <div className="flex items-center gap-2 bg-white text-[#7C8B76] px-4 py-1.5 rounded-full font-bold border border-[#E5DFD3] shadow-sm">
             <span className="text-lg">💰</span> <span className="text-xl">320</span>
           </div>
        </div>
      </div>
    </aside>
  );
}
