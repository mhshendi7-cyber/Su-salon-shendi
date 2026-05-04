
import React from 'react';
import { User } from '../types';
import { User as UserIcon, Bell } from 'lucide-react';

interface HeaderProps {
  user: User;
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogoClick }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b gold-border/20 shadow-sm px-4 py-3 flex items-center justify-between">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={onLogoClick}
      >
        <div className="w-10 h-10 royal-gradient text-gold rounded-lg flex items-center justify-center font-bold text-xl shadow-md">
          SU
        </div>
        <span className="font-bold text-maroon text-xl">SALON</span>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative text-maroon p-2 hover:bg-maroon/5 rounded-full transition-colors">
          <Bell size={24} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-gold rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-2 bg-maroon/5 py-1 px-3 rounded-full border border-maroon/10">
          <span className="text-xs font-medium text-maroon">{user.name}</span>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-gold">
            <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=800000&color=D4AF37`} alt={user.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
