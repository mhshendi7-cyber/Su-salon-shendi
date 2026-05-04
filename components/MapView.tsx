
import React from 'react';
import { ChevronRight, MapPin, Navigation, Search } from 'lucide-react';

interface MapViewProps {
  onBack: () => void;
}

const MapView: React.FC<MapViewProps> = ({ onBack }) => {
  return (
    <div className="fade-in fixed inset-0 z-[60] bg-silk flex flex-col font-tajawal">
      {/* Map Header */}
      <div className="p-4 flex items-center gap-2 bg-white/80 backdrop-blur-md absolute top-4 left-4 right-4 rounded-2xl shadow-lg z-10">
        <button onClick={onBack} className="p-2 bg-maroon text-gold rounded-xl">
          <ChevronRight size={20} />
        </button>
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="ابحث عن موقعك..." 
            className="w-full pr-10 pl-4 py-2 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>
      </div>

      {/* Mock Map Background */}
      <div className="flex-1 bg-blue-50 relative overflow-hidden">
        {/* Simple grid to simulate map */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#800000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        {/* Mock Markers */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-maroon animate-bounce">
          <MapPin size={48} fill="#800000" className="text-gold" />
        </div>
        
        <div className="absolute top-1/3 left-1/4 text-gold">
          <MapPin size={32} fill="#D4AF37" className="text-white" />
        </div>

        <div className="absolute bottom-1/4 right-1/3 text-gold">
          <MapPin size={32} fill="#D4AF37" className="text-white" />
        </div>
      </div>

      {/* Bottom Action Card */}
      <div className="bg-white p-6 rounded-t-[2.5rem] shadow-[0_-10px_30px_rgba(0,0,0,0.1)] space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-maroon/10 text-maroon rounded-full flex items-center justify-center shrink-0">
            <Navigation size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-royal">الخرطوم، الرياض</h3>
            <p className="text-xs text-gray-500">مربع ١٤، شارع المشتل</p>
          </div>
          <button className="text-xs font-bold text-maroon">تغيير</button>
        </div>

        <button 
          onClick={onBack}
          className="w-full py-4 bg-maroon text-gold rounded-2xl font-bold shadow-lg shadow-maroon/20 text-lg active:scale-95 transition-transform"
        >
          تأكيد الموقع
        </button>
      </div>
    </div>
  );
};

export default MapView;
