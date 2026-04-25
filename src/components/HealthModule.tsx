import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { Activity, ArrowUp, RefreshCcw, Eye, Shield, Syringe, Footprints, Moon, Scale, Target } from 'lucide-react';

const growthData = [
  { age: '4岁', height: 105, predicted: 105, standard: 103 },
  { age: '6岁', height: 118, predicted: 118, standard: 115 },
  { age: '8岁', height: 128.6, predicted: 128.6, standard: 126 },
  { age: '10岁', height: null, predicted: 140, standard: 138 },
  { age: '12岁', height: null, predicted: 152, standard: 150 },
  { age: '14岁', height: null, predicted: 164, standard: 162 },
  { age: '16岁', height: null, predicted: 170, standard: 171 },
];

export function HealthModule() {
  return (
    <div className="bg-white rounded-[32px] shadow-sm border border-[#F2EDE4] overflow-hidden flex flex-col h-full">
      <div className="bg-[#FAF9F6] border-b border-[#F2EDE4] px-6 py-5 flex justify-between items-center text-[#4A4F44]">
        <h2 className="text-xl font-serif italic font-bold">模块一：全景健康与生长发育监测 <span className="text-[#A8A297] text-sm font-sans not-italic font-normal ml-2">(AI 强化版)</span></h2>
      </div>
      
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
        {/* Left Column: Quick Stats */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">今日概览</h3>
            <span className="text-xs text-[#A8A297] flex items-center gap-1"><RefreshCcw className="w-3 h-3" /> 数据已同步 08:30</span>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#F2EDE4]">
              <div className="flex items-center gap-2 text-[#7C8B76] mb-1">
                <Target className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-wider text-[#A8A297]">身高</span>
              </div>
              <div className="text-xl font-serif text-[#4A4F44]">128.6 <span className="text-xs text-[#A8A297] font-sans">cm</span></div>
              <div className="text-[10px] text-[#7C8B76] flex items-center mt-1"><ArrowUp className="w-3 h-3" /> 0.3cm</div>
            </div>
            <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#F2EDE4]">
              <div className="flex items-center gap-2 text-[#D6B08D] mb-1">
                <Scale className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-wider text-[#A8A297]">体重</span>
              </div>
              <div className="text-xl font-serif text-[#4A4F44]">28.5 <span className="text-xs text-[#A8A297] font-sans">kg</span></div>
              <div className="text-[10px] text-[#7C8B76] flex items-center mt-1"><ArrowUp className="w-3 h-3" /> 0.2kg</div>
            </div>
            <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#F2EDE4]">
              <div className="flex items-center gap-2 text-[#5A5A40] mb-1">
                <Activity className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-wider text-[#A8A297]">BMI</span>
              </div>
              <div className="text-xl font-serif text-[#4A4F44]">17.3</div>
              <div className="text-[10px] text-[#7C8B76] mt-1">正常</div>
            </div>
            <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#F2EDE4]">
              <div className="flex items-center gap-2 text-[#D6B08D] mb-1">
                <Footprints className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-wider text-[#A8A297]">步数</span>
              </div>
              <div className="text-xl font-serif text-[#4A4F44]">8,632 <span className="text-xs text-[#A8A297] font-sans">步</span></div>
              <div className="text-[10px] text-[#7C8B76] mt-1">达标</div>
            </div>
            <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#F2EDE4]">
              <div className="flex items-center gap-2 text-[#7C8B76] mb-1">
                <Moon className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-wider text-[#A8A297]">睡眠时长</span>
              </div>
              <div className="text-xl font-serif text-[#4A4F44]">9.2 <span className="text-xs text-[#A8A297] font-sans">小时</span></div>
              <div className="text-[10px] text-[#7C8B76] mt-1">优</div>
            </div>
            <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#F2EDE4]">
              <div className="flex items-center gap-2 text-[#5A5A40] mb-1">
                <Activity className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-wider text-[#A8A297]">体脂率</span>
              </div>
              <div className="text-xl font-serif text-[#4A4F44]">18.6 <span className="text-xs text-[#A8A297] font-sans">%</span></div>
              <div className="text-[10px] text-[#7C8B76] mt-1">正常</div>
            </div>
          </div>
          
          <div className="mt-2">
            <h4 className="text-[10px] font-bold text-[#A8A297] uppercase tracking-widest mb-2">设备直连</h4>
            <div className="flex gap-2">
               <div className="flex-1 bg-[#FAF9F6] p-2 rounded-2xl border border-[#F2EDE4] text-center flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#F2EDE4] rounded-xl mb-2 flex items-center justify-center text-lg shadow-sm">⚖️</div>
                  <div className="text-[10px] font-medium text-[#4A4F44]">智能体脂秤</div>
                  <div className="text-[9px] text-[#7C8B76]">已连接</div>
               </div>
               <div className="flex-1 bg-[#FAF9F6] p-2 rounded-2xl border border-[#F2EDE4] text-center flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#F2EDE4] rounded-xl mb-2 flex items-center justify-center text-lg shadow-sm">⌚</div>
                  <div className="text-[10px] font-medium text-[#4A4F44]">儿童手表</div>
                  <div className="text-[9px] text-[#7C8B76]">已连接</div>
               </div>
               <div className="flex-1 bg-[#FAF9F6] p-2 rounded-2xl border border-[#F2EDE4] text-center flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#F2EDE4] rounded-xl mb-2 flex items-center justify-center text-lg shadow-sm">🛏️</div>
                  <div className="text-[10px] font-medium text-[#4A4F44]">睡眠监测仪</div>
                  <div className="text-[9px] text-[#7C8B76]">已连接</div>
               </div>
            </div>
          </div>
        </div>

        {/* Middle Column: AI Growth Chart */}
        <div className="flex flex-col col-span-1 border-l border-r border-[#E5DFD3] px-6">
          <h3 className="text-lg font-serif italic text-[#4A4F44] mb-4">AI 生长曲线预测</h3>
          <div className="flex gap-2 mb-4">
            <button className="px-4 py-1.5 bg-[#7C8B76] text-white text-xs rounded-full font-medium shadow-sm">身高曲线</button>
            <button className="px-4 py-1.5 bg-[#F2EDE4] text-[#A8A297] text-xs rounded-full font-medium hover:bg-[#E5DFD3] transition-colors">体重曲线</button>
            <button className="px-4 py-1.5 bg-[#F2EDE4] text-[#A8A297] text-xs rounded-full font-medium hover:bg-[#E5DFD3] transition-colors">BMI曲线</button>
          </div>
          
          <div className="flex-1 min-h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5DFD3" />
                <XAxis dataKey="age" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#A8A297'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#A8A297'}} domain={[80, 180]} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid #E5DFD3', backgroundColor: '#FAF9F6', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="standard" stroke="#A8A297" strokeDasharray="5 5" dot={false} strokeWidth={2} name="标准范围" />
                <Line type="monotone" dataKey="predicted" stroke="#D6B08D" strokeDasharray="5 5" dot={false} strokeWidth={2} name="乐乐(预测)" />
                <Line type="monotone" dataKey="height" stroke="#7C8B76" dot={{r: 4, fill: '#7C8B76', strokeWidth: 2, stroke: '#fff'}} strokeWidth={3} name="乐乐(当前)" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#F2EDE4] rounded-2xl p-4 mt-2">
            <span className="text-[10px] text-[#7C8B76] uppercase tracking-wider mb-2 font-bold block">AI 智能助手</span>
            <div className="text-sm italic text-[#5A5A40] leading-relaxed">
              “身高增长略低于同年龄段平均水平，建议关注营养与睡眠质量。”
            </div>
          </div>
          <button className="w-full mt-3 px-6 py-2 border border-[#7C8B76] text-[#7C8B76] rounded-full text-sm font-medium hover:bg-[#7C8B76] hover:text-white transition-colors">
            查看建议 →
          </button>
        </div>

        {/* Right Column: Health Profile */}
        <div className="flex flex-col">
          <h3 className="text-lg font-serif italic text-[#4A4F44] mb-4">健康档案</h3>
          
          <div className="space-y-4 flex-1">
            <div className="flex items-center space-x-3 p-3 bg-[#FAF9F6] rounded-2xl border border-[#F2EDE4]">
              <div className="w-10 h-10 rounded-full border-2 border-[#7C8B76] bg-white flex items-center justify-center text-[#7C8B76] shrink-0">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#4A4F44]">视力</div>
                <div className="text-xs text-[#A8A297] mt-0.5">5.0 (左)  5.1 (右)</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-[#FAF9F6] rounded-2xl border border-[#F2EDE4]">
               <div className="w-10 h-10 rounded-full border-2 border-[#D6B08D] bg-white flex items-center justify-center text-[#D6B08D] shrink-0">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#4A4F44]">骨龄</div>
                <div className="text-xs text-[#A8A297] mt-0.5">8岁6个月</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-[#FAF9F6] rounded-2xl border border-[#F2EDE4]">
               <div className="w-10 h-10 rounded-full border-2 border-[#E5DFD3] bg-white flex items-center justify-center text-[#A8A297] shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#4A4F44]">过敏史</div>
                <div className="text-xs text-[#A8A297] mt-0.5">尘螨过敏</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-[#FAF9F6] rounded-2xl border border-[#F2EDE4]">
               <div className="w-10 h-10 rounded-full border-2 border-[#7C8B76] bg-white flex items-center justify-center text-[#7C8B76] shrink-0">
                <Syringe className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#4A4F44]">疫苗接种</div>
                <div className="text-xs text-[#A8A297] mt-0.5">已完成 18/20</div>
              </div>
            </div>
          </div>
          
          <button className="w-full mt-4 px-6 py-2 bg-[#F2EDE4] text-[#7C8B76] rounded-full text-sm font-bold shadow-sm hover:bg-[#E5DFD3] transition-colors">
            查看完整档案
          </button>
        </div>
      </div>
    </div>
  );
}
