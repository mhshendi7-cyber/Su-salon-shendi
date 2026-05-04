
import React from 'react';
import { Home, ClipboardList, Wallet, MapPin, LayoutDashboard } from 'lucide-react';
import { AppState, UserRole } from '../types';

interface BottomNavProps {
  activeView: AppState['view'];
  userRole: UserRole;
  onNavigate: (view: AppState['view']) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, userRole, onNavigate }) => {
  const isClient = userRole === 'CLIENT';

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t gold-border/20 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] px-6 py-3 flex justify-between items-center z-50">
      {isClient ? (
        <>
          <NavItem 
            icon={<Home size={24} />} 
            label="الرئيسية" 
            isActive={activeView === 'HOME' || activeView === 'PROFILE'} 
            onClick={() => onNavigate('HOME')} 
          />
          <NavItem 
            icon={<MapPin size={24} />} 
            label="الخريطة" 
            isActive={activeView === 'MAP'} 
            onClick={() => onNavigate('MAP')} 
          />
          <NavItem 
            icon={<ClipboardList size={24} />} 
            label="طلباتي" 
            isActive={activeView === 'REQUESTS'} 
            onClick={() => onNavigate('REQUESTS')} 
          />
          <NavItem 
            icon={<Wallet size={24} />} 
            label="المحفظة" 
            isActive={activeView === 'WALLET'} 
            onClick={() => onNavigate('WALLET')} 
          />
        </>
      ) : (
        <>
          <NavItem 
            icon={<LayoutDashboard size={24} />} 
            label="لوحة التحكم" 
            isActive={activeView === 'EXPERT_DASHBOARD'} 
            onClick={() => onNavigate('EXPERT_DASHBOARD')} 
          />
          <NavItem 
            icon={<ClipboardList size={24} />} 
            label="الطلبات" 
            isActive={activeView === 'REQUESTS'} 
            onClick={() => onNavigate('REQUESTS')} 
          />
          <NavItem 
            icon={<Wallet size={24} />} 
            label="الأرباح" 
            isActive={activeView === 'WALLET'} 
            onClick={() => onNavigate('WALLET')} 
          />
        </>
      )}
    </nav>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-maroon scale-110' : 'text-gray-400'}`}
    >
      <div className={`${isActive ? 'text-gold' : ''}`}>
        {icon}
      </div>
      <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-70'}`}>
        {label}
      </span>
      {isActive && <div className="w-1 h-1 bg-maroon rounded-full mt-0.5"></div>}
    </button>
  );
};

export default BottomNav;
