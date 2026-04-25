import React from 'react';
import { ShoppingCart, RefreshCcw, Camera, AlertCircle, ArrowUp } from 'lucide-react';

export function DietModule() {
  return (
    <div className="bg-white rounded-[32px] shadow-sm border border-[#F2EDE4] overflow-hidden flex flex-col h-full">
      <div className="bg-[#FAF9F6] border-b border-[#F2EDE4] px-6 py-5 flex justify-between items-center text-[#4A4F44]">
        <h2 className="text-xl font-serif italic font-bold">模块二：智能营养与饮食管家</h2>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 flex-1">
        {/* Left Column: AI Meal Plan */}
        <div className="flex flex-col border-r border-[#E5DFD3] pr-0 xl:pr-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">今日食谱 <span className="text-[10px] font-sans not-italic text-[#A8A297] uppercase tracking-widest ml-1">基于冰箱食材</span></h3>
          </div>

          <div className="space-y-3 flex-1">
            <div className="flex gap-3 items-center bg-[#FAF9F6] p-3 rounded-2xl border border-[#F2EDE4]">
              <div className="w-12 h-12 rounded-xl bg-white border border-[#E5DFD3] shadow-sm flex items-center justify-center text-2xl shrink-0">🥚</div>
              <div>
                <div className="text-[10px] font-bold text-[#A8A297] uppercase tracking-wider">早餐 <span className="text-[10px] font-normal ml-1">07:30</span></div>
                <div className="text-sm text-[#4A4F44] font-bold mt-0.5">燕麦牛奶粥 + 水煮蛋</div>
                <div className="text-xs text-[#A8A297] mt-0.5 italic">蓝莓 + 坚果</div>
              </div>
            </div>
            
            <div className="flex gap-3 items-center bg-[#FAF9F6] p-3 rounded-2xl border border-[#F2EDE4]">
              <div className="w-12 h-12 rounded-xl bg-[#7C8B76]/10 border border-[#7C8B76]/20 shadow-sm flex items-center justify-center text-2xl shrink-0">🥦</div>
              <div>
                <div className="text-[10px] font-bold text-[#7C8B76] uppercase tracking-wider">午餐 <span className="text-[10px] font-normal ml-1">12:30</span></div>
                <div className="text-sm text-[#4A4F44] font-bold mt-0.5">糙米饭 + 香煎鸡胸肉</div>
                <div className="text-xs text-[#A8A297] mt-0.5 italic">清炒西兰花 + 番茄炒蛋</div>
              </div>
            </div>

            <div className="flex gap-3 items-center bg-[#FAF9F6] p-3 rounded-2xl border border-[#F2EDE4]">
              <div className="w-12 h-12 rounded-xl bg-white border border-[#E5DFD3] shadow-sm flex items-center justify-center text-2xl shrink-0">🐟</div>
              <div>
                <div className="text-[10px] font-bold text-[#A8A297] uppercase tracking-wider">晚餐 <span className="text-[10px] font-normal ml-1">18:30</span></div>
                <div className="text-sm text-[#4A4F44] font-bold mt-0.5">虾仁蔬菜面 + 清炒时蔬</div>
                <div className="text-xs text-[#A8A297] mt-0.5 italic">紫菜蛋花汤</div>
              </div>
            </div>

            <div className="flex gap-3 items-center bg-[#D6B08D]/10 p-3 rounded-2xl border border-[#D6B08D]/20">
               <div className="w-12 h-12 rounded-xl bg-white border border-[#D6B08D]/30 shadow-sm flex items-center justify-center text-2xl shrink-0">🍎</div>
              <div>
                <div className="text-[10px] font-bold text-[#D6B08D] uppercase tracking-wider">17:30 加餐</div>
                <div className="text-sm text-[#5A5A40] font-bold mt-0.5">酸奶 + 苹果切块</div>
              </div>
            </div>
          </div>
          
          <button className="w-full mt-4 px-6 py-2 border border-[#7C8B76] text-[#7C8B76] rounded-full text-sm font-medium hover:bg-[#7C8B76] hover:text-white transition-colors flex items-center justify-center gap-2">
            <RefreshCcw className="w-4 h-4" /> 更换食材 / 重新生成
          </button>
        </div>

        {/* Middle Column: Scanner & Traffic Light */}
        <div className="flex flex-col border-r border-[#E5DFD3] pr-0 xl:pr-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">营养拍图识别 <span className="text-[10px] font-sans not-italic text-[#A8A297] uppercase tracking-widest ml-1">红绿灯</span></h3>
            <button className="text-[#7C8B76] hover:text-[#5A5A40]"><Camera className="w-5 h-5" /></button>
          </div>

          <div className="bg-[#FAF9F6] rounded-2xl overflow-hidden border border-[#F2EDE4] mb-4 h-32 relative group cursor-pointer">
            <div className="absolute inset-0 flex items-center justify-center flex-col">
               <div className="w-10 h-10 border-2 border-[#D6B08D] border-dashed rounded-xl mb-2 opacity-60 flex items-center justify-center text-[#D6B08D]">📷</div>
               <div className="text-xs text-[#A8A297] font-medium tracking-wide">上传某品牌薯片成分表</div>
            </div>
          </div>

          <div className="bg-white border text-sm border-[#F2EDE4] rounded-2xl p-4 mb-4 shadow-sm">
            <div className="flex justify-between font-serif font-bold text-[#4A4F44] border-b border-[#F2EDE4] pb-2 mb-2">
              <span>营养成分表</span>
              <span className="text-[10px] font-sans text-[#A8A297] uppercase tracking-wider mt-1">每100g</span>
            </div>
            <div className="flex justify-between py-1"><span className="text-[#A8A297]">能量</span><span className="font-medium text-[#3D3B38]">2010kJ</span></div>
            <div className="flex justify-between py-1"><span className="text-[#A8A297]">蛋白质</span><span className="font-medium text-[#3D3B38]">6.2g</span></div>
            <div className="flex justify-between py-1 text-[#D6B08D] font-bold"><span>脂肪</span><span>24.3g <ArrowUp className="w-3 h-3 inline" /></span></div>
            <div className="flex justify-between py-1 text-[#D6B08D] font-bold"><span>碳水化合物</span><span>63.8g <ArrowUp className="w-3 h-3 inline" /></span></div>
            <div className="flex justify-between py-1 text-[#D6B08D] font-bold"><span>钠</span><span>512mg <ArrowUp className="w-3 h-3 inline" /></span></div>
          </div>

          <div className="bg-[#D6B08D]/10 rounded-2xl p-4 border border-[#D6B08D]/30 flex items-start gap-3 mt-auto">
            <div className="w-8 h-8 rounded-full bg-[#D6B08D] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
               <AlertCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[#5A5A40] text-sm mb-1 uppercase tracking-widest">红灯预警</div>
              <div className="text-xs text-[#5A5A40] italic leading-relaxed">高脂高钠，建议少吃。不建议给儿童作为日常零食。</div>
            </div>
          </div>
        </div>

        {/* Right Column: Grocery List */}
        <div className="flex flex-col col-span-1 lg:col-span-2 xl:col-span-1 border-t xl:border-t-0 pt-6 xl:pt-0 border-[#E5DFD3]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-serif italic text-[#4A4F44]">下周采购清单</h3>
          </div>

          <div className="flex gap-2 mb-4 overflow-x-auto pb-1 no-scrollbar">
            <button className="px-4 py-1.5 bg-[#7C8B76] text-white text-xs rounded-full font-medium whitespace-nowrap shadow-sm">全部 (28)</button>
            <button className="px-4 py-1.5 bg-[#F2EDE4] hover:bg-[#E5DFD3] text-[#A8A297] text-xs rounded-full font-medium whitespace-nowrap transition-colors">生鲜 (12)</button>
            <button className="px-4 py-1.5 bg-[#F2EDE4] hover:bg-[#E5DFD3] text-[#A8A297] text-xs rounded-full font-medium whitespace-nowrap transition-colors">奶制品 (6)</button>
            <button className="px-4 py-1.5 bg-[#F2EDE4] hover:bg-[#E5DFD3] text-[#A8A297] text-xs rounded-full font-medium whitespace-nowrap transition-colors">干货 (10)</button>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-4 flex-1 text-sm bg-[#FAF9F6] p-5 rounded-2xl border border-[#F2EDE4]">
             <div className="flex justify-between items-center border-b border-[#F2EDE4] pb-2">
               <span className="flex items-center gap-2"><span className="text-lg leading-none opacity-80">🥩</span> <span className="text-[#3D3B38] font-medium">生鲜</span></span>
               <span className="text-[#A8A297] text-xs">500g</span>
             </div>
             <div className="flex justify-between items-center border-b border-[#F2EDE4] pb-2">
               <span className="flex items-center gap-2"><span className="text-lg leading-none opacity-80">🦐</span> <span className="text-[#3D3B38] font-medium">虾仁</span></span>
               <span className="text-[#A8A297] text-xs">300g</span>
             </div>
             <div className="flex justify-between items-center border-b border-[#F2EDE4] pb-2">
               <span className="flex items-center gap-2"><span className="text-lg leading-none opacity-80">🥚</span> <span className="text-[#3D3B38] font-medium">鸡蛋</span></span>
               <span className="text-[#A8A297] text-xs">12个</span>
             </div>
             <div className="flex justify-between items-center border-b border-[#F2EDE4] pb-2">
               <span className="flex items-center gap-2"><span className="text-lg leading-none opacity-80">🥛</span> <span className="text-[#3D3B38] font-medium">牛奶</span></span>
               <span className="text-[#A8A297] text-xs">2L</span>
             </div>
             <div className="flex justify-between items-center border-b border-[#F2EDE4] pb-2">
               <span className="flex items-center gap-2"><span className="text-lg leading-none opacity-80">🥦</span> <span className="text-[#3D3B38] font-medium">西兰花</span></span>
               <span className="text-[#A8A297] text-xs">2个</span>
             </div>
             <div className="flex justify-between items-center border-b border-[#F2EDE4] pb-2">
               <span className="flex items-center gap-2"><span className="text-lg leading-none opacity-80">🍅</span> <span className="text-[#3D3B38] font-medium">番茄</span></span>
               <span className="text-[#A8A297] text-xs">6个</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="flex items-center gap-2"><span className="text-lg leading-none opacity-80">🥕</span> <span className="text-[#3D3B38] font-medium">胡萝卜</span></span>
               <span className="text-[#A8A297] text-xs">3根</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="flex items-center gap-2"><span className="text-lg leading-none opacity-80">🍎</span> <span className="text-[#3D3B38] font-medium">苹果</span></span>
               <span className="text-[#A8A297] text-xs">4个</span>
             </div>
          </div>

          <button className="w-full mt-4 px-6 py-2 bg-[#7C8B76] text-white rounded-full text-sm font-bold shadow-sm flex items-center justify-center gap-2 hover:bg-[#687663] transition-colors">
            <ShoppingCart className="w-4 h-4" /> 一键导出清单
          </button>
        </div>

      </div>
    </div>
  );
}
