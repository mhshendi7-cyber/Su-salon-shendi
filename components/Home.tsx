
import React, { useState } from 'react';
import { User, Gender, Expert } from '../types';
import { MOCK_EXPERTS } from '../constants';
import { Search, SlidersHorizontal, Star, MapPin, Sparkles } from 'lucide-react';

interface HomeProps {
  user: User;
  onSelectExpert: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ user, onSelectExpert }) => {
  const [activeGender, setActiveGender] = useState<Gender>(user.gender);
  const [searchQuery, setSearchQuery] = useState('');

  // Auto-filter based on user gender for "privacy/cultural norms" but allow switching
  const filteredExperts = MOCK_EXPERTS.filter(expert => 
    expert.gender === activeGender && 
    (expert.name.includes(searchQuery) || expert.skills.some(s => s.includes(searchQuery)))
  );

  return (
    <div className="fade-in space-y-6 pb-10">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-royal pt-2">
          مرحباً، <span className="text-maroon">{user.name}</span>
        </h1>
        
        {/* Search & Filter */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="ابحث عن خبير أو خدمة..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-4 bg-white rounded-2xl border border-gray-100 shadow-sm focus:ring-2 focus:ring-gold outline-none text-sm"
            />
          </div>
          <button className="p-4 bg-maroon text-gold rounded-2xl shadow-lg">
            <SlidersHorizontal size={24} />
          </button>
        </div>

        {/* Gender Toggle */}
        <div className="flex p-1 bg-gray-200/50 rounded-xl">
          <button 
            onClick={() => setActiveGender('FEMALE')}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeGender === 'FEMALE' ? 'bg-white text-maroon shadow-sm' : 'text-gray-500'}`}
          >
            خبيرات (سيدات)
          </button>
          <button 
            onClick={() => setActiveGender('MALE')}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeGender === 'MALE' ? 'bg-white text-maroon shadow-sm' : 'text-gray-500'}`}
          >
            خبراء (رجال)
          </button>
        </div>
      </div>

      {/* Featured Banner */}
      <div className="royal-gradient p-6 rounded-[2rem] text-gold relative overflow-hidden shadow-xl shadow-maroon/20">
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest opacity-80">
            <Sparkles size={14} />
            <span>عرض ملكي</span>
          </div>
          <h3 className="text-xl font-bold">خصم ٢٠٪ على أول طلب</h3>
          <p className="text-xs opacity-70">استخدم الكود: <span className="text-white border-b border-white">ROYAL20</span></p>
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute right-0 top-0 opacity-10">
          <svg width="150" height="150" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0L61.8 38.2H100L69.1 61.8L80.9 100L50 76.4L19.1 100L30.9 61.8L0 38.2H38.2L50 0Z" />
          </svg>
        </div>
      </div>

      {/* Vertical Expert List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-maroon">أبرز {activeGender === 'MALE' ? 'الخبراء' : 'الخبيرات'}</h3>
          <button className="text-sm text-gold font-bold">عرض الكل</button>
        </div>

        {filteredExperts.length > 0 ? (
          filteredExperts.map((expert) => (
            <div 
              key={expert.id}
              onClick={() => onSelectExpert(expert.id)}
              className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex gap-4 items-center active:scale-95 transition-transform cursor-pointer"
            >
              <div className="relative w-20 h-20 shrink-0">
                <img 
                  src={expert.avatar} 
                  alt={expert.name} 
                  className="w-full h-full object-cover rounded-2xl"
                />
                {expert.isVerified && (
                  <div className="absolute -top-1 -right-1 bg-gold text-white p-1 rounded-full border-2 border-white shadow-sm">
                    <CheckCircle2 size={12} fill="currentColor" />
                  </div>
                )}
              </div>
              <div className="flex-1 space-y-1 overflow-hidden">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-royal truncate">{expert.name}</h4>
                  <div className="flex items-center gap-1 text-gold">
                    <Star size={14} fill="currentColor" />
                    <span className="text-xs font-bold">{expert.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-maroon font-medium truncate">{expert.title}</p>
                <div className="flex items-center gap-1 text-gray-400 text-[10px]">
                  <MapPin size={10} />
                  <span className="truncate">{expert.location.address}</span>
                </div>
                <div className="flex gap-1 pt-1 overflow-hidden">
                  {expert.skills.slice(0, 2).map((skill, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-gray-100 text-[9px] font-bold text-gray-600 rounded-full whitespace-nowrap">
                      {skill}
                    </span>
                  ))}
                  {expert.skills.length > 2 && (
                    <span className="px-2 py-0.5 bg-gray-100 text-[9px] font-bold text-gray-600 rounded-full whitespace-nowrap">
                      +{expert.skills.length - 2}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 space-y-2 opacity-50">
            <div className="text-4xl">🔍</div>
            <p>لا يوجد خبراء متاحين بهذا الاسم حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper for the verified badge
const CheckCircle2 = ({ size, fill, ...props }: any) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill={fill} stroke="white" />
    <path d="m9 12 2 2 4-4" stroke="white" />
  </svg>
);

export default Home;
