
import React from 'react';
import { 
  Plane, 
  LayoutDashboard, 
  Map, 
  Calendar, 
  User as UserIcon, 
  PlusCircle, 
  Settings,
  LogOut,
  Compass
} from 'lucide-react';
import { COLORS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: any;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, user }) => {
  const navItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { id: 'trips', icon: <Map size={20} />, label: 'My Trips' },
    { id: 'search', icon: <Compass size={20} />, label: 'Explore' },
    { id: 'profile', icon: <UserIcon size={20} />, label: 'Profile' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col shadow-sm">
        <div className="p-6 flex items-center gap-3">
          <div className="p-2 rounded-xl" style={{ backgroundColor: COLORS.primary }}>
            <Plane className="text-white" size={24} />
          </div>
          <span className="text-2xl font-poppins font-bold tracking-tight" style={{ color: COLORS.primary }}>GlobeTrotter</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id 
                  ? 'text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
              style={activeTab === item.id ? { backgroundColor: COLORS.primary } : {}}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
          
          <div className="pt-6 border-t border-slate-100 mt-6">
             <button
              onClick={() => setActiveTab('create')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white font-semibold shadow-lg hover:opacity-90 transition-all"
              style={{ backgroundColor: COLORS.secondary }}
            >
              <PlusCircle size={20} />
              <span>Plan New Trip</span>
            </button>
          </div>
        </nav>

        <div className="p-6 border-t border-slate-100">
          <div className="flex items-center gap-3 mb-6 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 overflow-hidden">
              {user?.photo ? <img src={user.photo} className="w-full h-full object-cover" /> : user?.name?.[0] || 'U'}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">{user?.name || 'Guest User'}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email || 'guest@globetrotter.io'}</p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-slate-400 text-sm hover:text-red-500 transition-colors">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto scroll-smooth">
        {/* Mobile Nav Placeholder */}
        <div className="md:hidden bg-white border-b p-4 flex justify-between items-center sticky top-0 z-50">
          <span className="text-xl font-poppins font-bold" style={{ color: COLORS.primary }}>GlobeTrotter</span>
          <button onClick={() => setActiveTab('profile')} className="w-8 h-8 rounded-full bg-slate-200"></button>
        </div>
        
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </div>

        {/* Mobile Bottom Bar */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-3 z-50">
           {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                activeTab === item.id ? 'text-primary' : 'text-slate-400'
              }`}
              style={activeTab === item.id ? { color: COLORS.primary } : {}}
            >
              {item.icon}
              <span className="text-[10px] uppercase font-bold">{item.label}</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Layout;
