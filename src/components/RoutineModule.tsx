import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { CheckCircle2, Circle, Target, CalendarDays, Coffee, Moon } from 'lucide-react';

const reviewData = [
  { name: '完美达成', value: 4, color: '#7C8B76' },
  { name: '基本达成', value: 2, color: '#D6B08D' },
  { name: '未达成', value: 1, color: '#E5DFD3' },
];

export function RoutineModule() {
  return (
    <div className="bg-white rounded-[32px] shadow-sm border border-[#F2EDE4] overflow-hidden flex flex-col h-full">
      <div className="bg-[#FAF9F6] border-b border-[#F2EDE4] px-6 py-5 flex justify-between items-center text-[#4A4F44]">
        <h2 className="text-xl font-serif italic font-bold">模块三：动态作息与闭环任务系统</h2>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
        {/* Left Column: Timeline */}
        <div className="flex flex-col border-r border-[#E5DFD3] pr-0 md:pr-8">
          <div className="flex gap-3 mb-6">
             <button className="flex-1 bg-[#7C8B76] text-white py-2 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-sm">
                <CalendarDays className="w-4 h-4" /> 上学日
             </button>
             <button className="flex-1 bg-[#F2EDE4] hover:bg-[#E5DFD3] text-[#A8A297] py-2 rounded-full text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <Coffee className="w-4 h-4" /> 周末
             </button>
             <button className="flex-1 bg-[#F2EDE4] hover:bg-[#E5DFD3] text-[#A8A297] py-2 rounded-full text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <Moon className="w-4 h-4" /> 假期
             </button>
          </div>

          <div className="flex-1 space-y-4 text-sm relative">
             <div className="absolute left-[24px] top-2 bottom-2 w-px bg-[#E5DFD3] z-0"></div>
             
             <div className="flex items-center gap-4 relative z-10 w-full">
                <div className="w-12 text-[10px] font-bold text-[#A8A297] text-right">07:00</div>
                <div className="w-5 h-5 bg-[#7C8B76] rounded-full border-4 border-white shadow-sm shrink-0 flex items-center justify-center">
                   <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div className="flex-1 text-[#A8A297] font-medium line-through">起床 + 喝水</div>
             </div>
             <div className="flex items-center gap-4 relative z-10 w-full">
                <div className="w-12 text-[10px] font-bold text-[#A8A297] text-right">07:30</div>
                <div className="w-5 h-5 bg-[#7C8B76] rounded-full border-4 border-white shadow-sm shrink-0 flex items-center justify-center">
                   <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div className="flex-1 text-[#A8A297] font-medium line-through">营养早餐</div>
             </div>
             <div className="flex items-center gap-4 relative z-10 w-full">
                <div className="w-12 text-[10px] font-bold text-[#A8A297] text-right">08:00</div>
                <div className="w-5 h-5 bg-[#7C8B76] rounded-full border-4 border-white shadow-sm shrink-0 flex items-center justify-center">
                   <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div className="flex-1 text-[#A8A297] font-medium line-through">上学出发</div>
             </div>
             <div className="flex items-center gap-4 relative z-10 w-full mt-6">
                <div className="w-12 text-[10px] font-bold text-[#D6B08D] text-right">12:30</div>
                <div className="w-5 h-5 bg-white rounded-full border-[3px] border-[#D6B08D] shadow-sm shrink-0"></div>
                <div className="flex-1 text-[#3D3B38] font-bold">午餐</div>
             </div>
             <div className="flex items-center gap-4 relative z-10 w-full">
                <div className="w-12 text-[10px] font-bold text-[#D6B08D] text-right">17:30</div>
                <div className="w-5 h-5 bg-white rounded-full border-[3px] border-[#D6B08D] shadow-sm shrink-0"></div>
                <div className="flex-1 text-[#3D3B38] font-bold">健康加餐</div>
             </div>
             <div className="flex items-center gap-4 relative z-10 w-full bg-[#FAF9F6] rounded-2xl p-3 border border-[#7C8B76] -ml-3 w-[calc(100%+24px)]">
                <div className="w-9 text-[10px] font-bold text-[#7C8B76] text-right">19:30</div>
                <div className="w-5 h-5 bg-[#7C8B76] rounded-full border-4 border-white shadow-sm shrink-0"></div>
                <div className="flex-1 text-[#7C8B76] font-bold pl-1">运动 30 分钟</div>
             </div>
             <div className="flex items-center gap-4 relative z-10 w-full mt-2">
                <div className="w-12 text-[10px] font-bold text-[#D6B08D] text-right">21:30</div>
                <div className="w-5 h-5 bg-white rounded-full border-[3px] border-[#D6B08D] shadow-sm shrink-0"></div>
                <div className="flex-1 text-[#3D3B38] font-bold">洗漱睡觉</div>
             </div>
          </div>
        </div>

        {/* Right Column: Weekly Review */}
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">本周复盘报告</h3>
            <span className="text-[10px] uppercase font-bold text-[#A8A297] tracking-widest bg-[#FAF9F6] px-3 py-1 rounded-full border border-[#E5DFD3]">11.11 - 11.17</span>
          </div>

          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 relative shrink-0">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={reviewData}
                      innerRadius={35}
                      outerRadius={45}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                      cornerRadius={4}
                    >
                      {reviewData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
               </ResponsiveContainer>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="font-serif italic font-bold text-2xl text-[#4A4F44] leading-none">85<span className="text-sm font-sans not-italic">分</span></span>
                 <span className="text-[10px] text-[#A8A297] font-bold uppercase tracking-widest mt-1">良好</span>
               </div>
            </div>
            
            <div className="flex flex-col gap-3 flex-1 text-sm border-l border-[#E5DFD3] pl-6">
                <div className="flex justify-between items-center"><div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#7C8B76]"></span> <span className="text-[#A8A297]">完美达成</span></div> <span className="font-bold text-[#3D3B38]">4 天</span></div>
                <div className="flex justify-between items-center"><div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#D6B08D]"></span> <span className="text-[#A8A297]">基本达成</span></div> <span className="font-bold text-[#3D3B38]">2 天</span></div>
                <div className="flex justify-between items-center"><div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#E5DFD3]"></span> <span className="text-[#A8A297]">未达成</span></div> <span className="font-bold text-[#3D3B38]">1 天</span></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
             <div className="bg-[#FAF9F6] rounded-2xl p-4 border border-[#F2EDE4]">
                <h4 className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest mb-3">本周表现</h4>
                <ul className="text-xs space-y-3 text-[#3D3B38] font-medium">
                   <li className="flex items-center justify-between"><span>睡眠达标率 86%</span> <span className="text-[#7C8B76]">↑</span></li>
                   <li className="flex items-center justify-between"><span>运动达标率 71%</span> <span className="text-[#A8A297]">—</span></li>
                   <li className="flex items-center justify-between"><span>加餐达标率 100%</span> <span className="text-[#7C8B76]">↑</span></li>
                </ul>
             </div>
             <div className="bg-[#FAF9F6] rounded-2xl p-4 border border-[#F2EDE4]">
                <h4 className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest mb-3">主要失分项 TOP3</h4>
                <ul className="text-xs space-y-3 text-[#3D3B38]">
                   <li className="flex items-center"><span className="text-[#D6B08D] font-bold w-4">1</span><span className="flex-1">晚上20点后进食</span><span className="font-bold text-[#A8A297]">4次</span></li>
                   <li className="flex items-center"><span className="text-[#D6B08D] font-bold w-4">2</span><span className="flex-1">运动时长不足</span><span className="font-bold text-[#A8A297]">2天</span></li>
                   <li className="flex items-center"><span className="text-[#D6B08D] font-bold w-4">3</span><span className="flex-1">睡觉时间延迟</span><span className="font-bold text-[#A8A297]">1天</span></li>
                </ul>
             </div>
          </div>

          <div className="bg-[#F2EDE4] rounded-2xl p-4 flex items-start gap-3 mt-auto">
             <div className="flex-1">
                <h4 className="text-[10px] font-bold text-[#7C8B76] uppercase tracking-widest mb-2 flex items-center gap-1">下周焦点建议</h4>
                <div className="text-sm italic text-[#5A5A40] leading-relaxed">
                   继续保持早睡习惯，<span className="font-bold not-italic border-b border-[#D6B08D]">避免晚上20点后进食</span>，每天保证30分钟以上运动。
                </div>
             </div>
             <div className="text-2xl pt-2 opacity-50">🎯</div>
          </div>

        </div>
      </div>
    </div>
  );
}
