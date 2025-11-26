import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Sprout, 
  Wallet, 
  Bot,
  LogOut,
  Bell
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  userRole: string;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, onLogout, userRole }) => {
  
  // Mobile Nav Items (5 max for best UI)
  const navItems = [
    { id: 'dashboard', label: '首页', icon: LayoutDashboard },
    { id: 'farmers', label: '农户', icon: Users },
    { id: 'operations', label: '作业', icon: Sprout }, // Includes Inventory
    { id: 'finance', label: '结算', icon: Wallet },
    { id: 'ai', label: '助手', icon: Bot },
  ];

  const getTitle = () => {
    switch(activeTab) {
      case 'dashboard': return '普惠农户CRM';
      case 'farmers': return '签约农户';
      case 'operations': return '农事作业';
      case 'finance': return '财务结算';
      case 'ai': return '智能助手';
      default: return '普惠农户CRM';
    }
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden relative">
      
      {/* Mobile Header */}
      <header className="h-14 bg-white/90 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 sticky top-0 z-20 shrink-0">
        <h1 className="text-lg font-bold text-gray-800">{getTitle()}</h1>
        <div className="flex items-center gap-3">
          <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          <button onClick={onLogout} className="p-2 text-gray-500 hover:bg-gray-50 rounded-full">
             <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      {/* Added relative positioning to allow sub-pages to position absolutely within this container */}
      <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth relative">
        <div className="min-h-full px-4 pt-4"> 
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center pb-safe pt-2 px-2 z-30 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex-1 flex flex-col items-center justify-center py-2 active:scale-95 transition-transform"
            >
              <div className={`relative p-1.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-emerald-50' : 'bg-transparent'}`}>
                <item.icon 
                  className={`w-6 h-6 transition-colors duration-300 ${isActive ? 'text-emerald-600 fill-emerald-600' : 'text-gray-400'}`} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span className={`text-[10px] font-medium mt-0.5 transition-colors duration-300 ${isActive ? 'text-emerald-700' : 'text-gray-400'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Layout;