
import React from 'react';
import { Expert, ContactMethod } from '../types';
import { Settings, BarChart3, Users, Star, MessageCircle, Phone, Plus, Bell } from 'lucide-react';
import Swal from 'sweetalert2';

interface ExpertDashboardProps {
  expert: Expert;
}

const ExpertDashboard: React.FC<ExpertDashboardProps> = ({ expert }) => {
  const [prefContact, setPrefContact] = React.useState<ContactMethod>(expert.preferredContact);

  const toggleContact = (method: ContactMethod) => {
    setPrefContact(method);
    Swal.fire({
      title: 'تم التحديث',
      text: `وسيلة التواصل المفضلة الآن هي ${method === 'PHONE' ? 'الهاتف' : 'المحادثة'}`,
      icon: 'success',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    });
  };

  return (
    <div className="fade-in space-y-6 pb-10">
      <div className="pt-2 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-maroon">لوحة التحكم</h1>
          <p className="text-sm text-gray-500">مرحباً {expert.name}، إليك ملخص اليوم</p>
        </div>
        <button className="p-3 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400">
          <Settings size={24} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-2">
          <div className="w-10 h-10 bg-gold/10 text-gold rounded-xl flex items-center justify-center">
            <BarChart3 size={20} />
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase">أرباح الشهر</p>
          <h4 className="text-lg font-black text-royal">٢٥٠,٠٠٠ ج.س</h4>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-2">
          <div className="w-10 h-10 bg-maroon/10 text-maroon rounded-xl flex items-center justify-center">
            <Users size={20} />
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase">إجمالي العملاء</p>
          <h4 className="text-lg font-black text-royal">١٥٨</h4>
        </div>
      </div>

      {/* Primary Contact Setting */}
      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-maroon flex items-center gap-2">
          <MessageCircle size={16} />
          وسيلة التواصل المفضلة للعملاء
        </h3>
        <div className="flex gap-2 p-1 bg-silk rounded-xl border border-gray-50">
          <button 
            onClick={() => toggleContact('CHAT')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${prefContact === 'CHAT' ? 'bg-white text-maroon shadow-sm border border-maroon/10' : 'text-gray-400'}`}
          >
            <MessageCircle size={14} />
            محادثة فورية
          </button>
          <button 
            onClick={() => toggleContact('PHONE')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${prefContact === 'PHONE' ? 'bg-white text-maroon shadow-sm border border-maroon/10' : 'text-gray-400'}`}
          >
            <Phone size={14} />
            اتصال هاتفي
          </button>
        </div>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-1 gap-4">
        <button className="royal-gradient p-6 rounded-3xl text-gold flex items-center justify-between shadow-xl shadow-maroon/10 group active:scale-95 transition-transform">
          <div className="flex items-center gap-4 text-right">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
              <Plus size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold">إضافة خدمة جديدة</h3>
              <p className="text-xs opacity-70">أضف خدمات أو حدث أسعارك</p>
            </div>
          </div>
          <div className="p-2 bg-white/10 rounded-full group-hover:translate-x-1 transition-transform">
            <Bell size={20} className="rotate-180" />
          </div>
        </button>
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-maroon">طلبات حديثة</h3>
          <button className="text-sm text-gold font-bold">عرض الكل</button>
        </div>

        <div className="space-y-3">
          {[
            { client: 'منال علي', service: 'نقش حناء', time: 'منذ ١٠ دقائق', status: 'NEW' },
            { client: 'رندا يوسف', service: 'مكياج سهرة', time: 'منذ ساعة', status: 'PAID' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-silk overflow-hidden">
                <img src={`https://picsum.photos/seed/${idx+10}/200/200`} alt="client" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 text-right">
                <h4 className="font-bold text-royal text-sm">{item.client}</h4>
                <p className="text-[10px] text-gray-400 font-medium">{item.service} • {item.time}</p>
              </div>
              {item.status === 'NEW' ? (
                <div className="flex gap-2">
                  <button className="p-2 bg-green-500 text-white rounded-lg shadow-sm"><Star size={16} fill="currentColor" /></button>
                  <button className="p-2 bg-red-500 text-white rounded-lg shadow-sm"><Settings size={16} /></button>
                </div>
              ) : (
                <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">مدفوع</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Profile Overview Card */}
      <div className="bg-white p-6 rounded-[2rem] border-2 border-gold/10 space-y-4 text-right">
        <h3 className="font-bold text-maroon">حالة ملفك الشخصي</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gold w-[85%]" style={{ width: '85%' }}></div>
          </div>
          <span className="text-xs font-bold text-royal">٨٥٪</span>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">
          أكمل رفع صور معرض أعمالك لتظهر في مقدمة البحث وتزيد من طلباتك الملكية.
        </p>
        <button className="w-full py-3 border border-maroon text-maroon rounded-xl font-bold text-sm">تعديل الملف الشخصي</button>
      </div>
    </div>
  );
};

export default ExpertDashboard;
