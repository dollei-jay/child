import React from 'react';
import { HealthModule } from './HealthModule';
import { DietModule } from './DietModule';
import { RoutineModule } from './RoutineModule';
import { GameModule } from './GameModule';
import { FamilyModule } from './FamilyModule';
import { Search, Bell, Menu } from 'lucide-react';

export function Dashboard({ activeTab }: { activeTab: string }) {
  const getPageInfo = () => {
    switch (activeTab) {
      case 'home': return { title: '总览工作台', subtitle: '今天也是让乐乐健康成长的一天 🌟' };
      case 'health': return { title: '健康监测', subtitle: '随时关注乐乐的生长发育趋势 📈' };
      case 'diet': return { title: '营养饮食', subtitle: '科学搭配，吃出好身体 🍎' };
      case 'routine': return { title: '作息任务', subtitle: '培养好习惯，每天进步一点点 ⏰' };
      case 'game': return { title: '游戏激励', subtitle: '趣味打卡，快乐成长 🎮' };
      case 'family': return { title: '家庭协同', subtitle: '全方位的爱护，我们一起来 👨‍👩‍👦' };
      case 'report': return { title: '报告中心', subtitle: '每一次进步都值得被记录 📄' };
      case 'settings': return { title: '设置中心', subtitle: '个性化定制你的专属工作台 ⚙️' };
      default: return { title: '总览工作台', subtitle: '今天也是让乐乐健康成长的一天 🌟' };
    }
  };

  const { title, subtitle } = getPageInfo();

  const renderContent = () => {
    if (activeTab === 'home') {
      return (
         <>
           {/* Top Row: Health & Diet */}
           <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 w-full">
              <div className="w-full xl:h-[460px]">
                 <HealthModule />
              </div>
              <div className="w-full xl:h-[460px]">
                 <DietModule />
              </div>
           </div>

           {/* Middle Row: Routines & Game */}
           <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 w-full">
              <div className="w-full xl:h-[420px]">
                 <RoutineModule />
              </div>
              <div className="w-full xl:h-[420px]">
                 <GameModule />
              </div>
           </div>

           {/* Bottom Row: Family */}
           <div className="grid grid-cols-1 gap-8 w-full mb-8">
              <div className="w-full">
                 <FamilyModule />
              </div>
           </div>
         </>
      );
    }
    
    if (activeTab === 'health') return <div className="w-full pb-8"><HealthModule /></div>;
    if (activeTab === 'diet') return <div className="w-full pb-8"><DietModule /></div>;
    if (activeTab === 'routine') return <div className="w-full pb-8"><RoutineModule /></div>;
    if (activeTab === 'game') return <div className="w-full pb-8"><GameModule /></div>;
    if (activeTab === 'family') return <div className="w-full pb-8"><FamilyModule /></div>;

    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-[32px] border border-[#F2EDE4] shadow-sm text-center">
        <div className="text-6xl mb-6 opacity-60">🚧</div>
        <h3 className="font-serif italic font-bold text-2xl text-[#4A4F44] mb-2">模块开发中...</h3>
        <p className="text-[#A8A297] text-sm">此功能即将上线，敬请期待！</p>
      </div>
    );
  };

  return (
    <div className="flex-1 bg-[#FAF9F6] h-screen overflow-y-auto overflow-x-hidden font-sans flex flex-col">
      {/* Header */}
      <header className="px-8 py-6 bg-[#FAF9F6] border-b border-[#E5DFD3] flex justify-between items-end sticky top-0 z-50">
         <div className="flex items-center gap-4">
            <button className="md:hidden text-[#A8A297] hover:text-[#7C8B76]">
               <Menu className="w-6 h-6" />
            </button>
            <div>
               <h2 className="text-xs uppercase tracking-widest text-[#A8A297] font-semibold mb-1">Child Growth Station</h2>
               <h1 className="text-2xl md:text-3xl font-serif italic text-[#4A4F44] truncate">{title} <span className="text-sm font-sans not-italic text-[#7C8B76] ml-2 hidden sm:inline-block truncate">{subtitle}</span></h1>
            </div>
         </div>
         <div className="flex items-center gap-5 pb-1">
            <div className="relative hidden md:block">
               <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A8A297]" />
               <input 
                  type="text" 
                  placeholder="搜索饮食、计划..." 
                  className="bg-[#F2EDE4] border-transparent focus:bg-white focus:border-[#7C8B76] rounded-full pl-9 pr-4 py-2 text-sm w-48 outline-none transition-all text-[#3D3B38] placeholder:text-[#A8A297]"
               />
            </div>
            <button className="relative text-[#A8A297] hover:text-[#7C8B76] transition-colors">
               <Bell className="w-5 h-5" />
               <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#D6B08D] rounded-full border-2 border-[#FAF9F6]"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-[#E5DFD3] flex items-center justify-center text-sm ring-2 ring-white shadow-sm cursor-pointer hover:opacity-80 transition-opacity">
               👩🏻
            </div>
         </div>
      </header>

      {/* Main Content Grid */}
      <main className="p-4 md:p-8 flex flex-col gap-8 max-w-[1920px] mx-auto w-full">
         {renderContent()}
      </main>
    </div>
  );
}
