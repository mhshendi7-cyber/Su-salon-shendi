
import React, { useState } from 'react';
import { Expert, ContactMethod } from '../types';
import { ChevronRight, Star, MapPin, Share2, Heart, ShieldCheck, MessageCircle, Phone, Sparkles } from 'lucide-react';
import Swal from 'sweetalert2';

interface ProfileProps {
  expert: Expert;
  onBack: () => void;
}

const Profile: React.FC<ProfileProps> = ({ expert, onBack }) => {
  const [activeTab, setActiveTab] = useState<'GALLERY' | 'PRICING'>('GALLERY');
  const featuredService = expert.featuredServiceIndex !== undefined ? expert.pricing[expert.featuredServiceIndex] : null;

  const handleRequest = (serviceName: string, price: number) => {
    Swal.fire({
      title: 'تأكيد الطلب',
      text: `هل تود طلب خدمة "${serviceName}" من ${expert.name}؟`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'نعم، أطلب الآن',
      cancelButtonText: 'إلغاء',
      confirmButtonColor: '#800000',
      cancelButtonColor: '#d33',
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'تم إرسال طلبك!',
          text: 'بانتظار موافقة الخبير. ستصلك إشعارات بالتحديثات.',
          icon: 'success',
          confirmButtonColor: '#800000'
        });
      }
    });
  };

  const handleContact = () => {
    if (expert.preferredContact === 'PHONE') {
      window.location.href = `tel:${expert.phone}`;
    } else {
      Swal.fire({
        title: 'المحادثة الفورية',
        text: 'سيتم فتح نافذة المحادثة مع الخبير الآن.',
        icon: 'info',
        confirmButtonText: 'بدء المحادثة',
        confirmButtonColor: '#800000'
      });
    }
  };

  return (
    <div className="fade-in pb-20 -mt-4 -mx-4">
      {/* Hero Header */}
      <div className="relative h-64">
        <img 
          src={expert.portfolio[0]} 
          alt="cover" 
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute top-6 left-4 right-4 flex justify-between items-center text-white">
          <button onClick={onBack} className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
            <ChevronRight size={24} />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
              <Share2 size={20} />
            </button>
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Expert Info Card */}
      <div className="relative px-6 -mt-16">
        <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-gray-100 space-y-4">
          <div className="flex items-end gap-4">
            <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-white shadow-lg shrink-0">
              <img src={expert.avatar} alt={expert.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 pb-2 space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <h2 className="text-xl font-bold text-royal">{expert.name}</h2>
                  <div className="text-gold"><ShieldCheck size={18} fill="currentColor" className="text-white" /></div>
                </div>
                <button 
                  onClick={handleContact}
                  className="p-2 bg-maroon/5 text-maroon rounded-full border border-maroon/10 hover:bg-maroon hover:text-gold transition-all"
                  title={expert.preferredContact === 'PHONE' ? 'اتصال هاتف' : 'دردشة فورية'}
                >
                  {expert.preferredContact === 'PHONE' ? <Phone size={20} /> : <MessageCircle size={20} />}
                </button>
              </div>
              <p className="text-maroon text-sm font-bold">{expert.title}</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-2 py-4 border-y border-gray-50">
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center gap-1 text-gold font-bold">
                <Star size={16} fill="currentColor" />
                <span>{expert.rating}</span>
              </div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">التقييم</p>
            </div>
            <div className="text-center space-y-1 border-x border-gray-100">
              <div className="text-maroon font-bold">+{expert.reviewsCount}</div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">مراجعة</p>
            </div>
            <div className="text-center space-y-1">
              <div className="text-green-600 font-bold">١٠٠٪</div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">التزام</p>
            </div>
          </div>

          {/* Featured Service Section */}
          {featuredService && (
            <div className="royal-gradient p-4 rounded-2xl text-gold relative overflow-hidden shadow-lg">
              <div className="relative z-10 flex justify-between items-center">
                <div className="space-y-1 max-w-[70%]">
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={14} />
                    <span className="text-[10px] font-bold tracking-widest uppercase opacity-80">خدمة مميزة</span>
                  </div>
                  <h4 className="font-bold text-base leading-tight">{featuredService.name}</h4>
                  <p className="text-[10px] opacity-70 line-clamp-1">{featuredService.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-lg">{featuredService.price.toLocaleString()} <span className="text-[10px]">ج.س</span></p>
                  <button 
                    onClick={() => handleRequest(featuredService.name, featuredService.price)}
                    className="mt-1 px-3 py-1 bg-gold text-maroon text-[10px] font-bold rounded-lg shadow-sm"
                  >
                    اطلبها الآن
                  </button>
                </div>
              </div>
              <div className="absolute -left-4 -bottom-4 w-20 h-20 bg-white/5 rounded-full blur-xl"></div>
            </div>
          )}

          <div className="space-y-2">
            <h3 className="font-bold text-maroon text-sm">نبذة عن الخبير</h3>
            <p className="text-gray-500 text-xs leading-relaxed">{expert.bio}</p>
          </div>

          <div className="flex items-center gap-2 p-3 bg-silk rounded-2xl border border-gray-100">
            <div className="w-8 h-8 bg-gold/10 text-gold rounded-full flex items-center justify-center shrink-0">
              <MapPin size={16} />
            </div>
            <div className="text-[10px] flex-1 min-w-0">
              <p className="font-bold text-royal">الموقع</p>
              <p className="text-gray-500 truncate">{expert.location.address}</p>
            </div>
            <button className="text-[9px] font-bold text-maroon bg-white px-3 py-1 rounded-full border border-maroon/20 whitespace-nowrap">
              عرض الخريطة
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 mt-8 space-y-6">
        <div className="flex gap-4 border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('GALLERY')}
            className={`pb-2 px-2 text-sm font-bold transition-colors relative ${activeTab === 'GALLERY' ? 'text-maroon' : 'text-gray-400'}`}
          >
            معرض الأعمال
            {activeTab === 'GALLERY' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-maroon"></div>}
          </button>
          <button 
            onClick={() => setActiveTab('PRICING')}
            className={`pb-2 px-2 text-sm font-bold transition-colors relative ${activeTab === 'PRICING' ? 'text-maroon' : 'text-gray-400'}`}
          >
            قائمة الأسعار
            {activeTab === 'PRICING' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-maroon"></div>}
          </button>
        </div>

        {activeTab === 'GALLERY' ? (
          <div className="grid grid-cols-2 gap-3">
            {expert.portfolio.map((img, idx) => (
              <div key={idx} className="aspect-square rounded-2xl overflow-hidden border border-gray-100 shadow-sm relative group">
                <img src={img} alt={`work-${idx}`} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {expert.pricing.map((service, idx) => (
              <div key={idx} className={`bg-white p-4 rounded-2xl border flex justify-between items-center shadow-sm ${expert.featuredServiceIndex === idx ? 'border-gold/50 bg-gold/5' : 'border-gray-100'}`}>
                <div className="max-w-[60%]">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-royal text-sm">{service.name}</h4>
                    {expert.featuredServiceIndex === idx && <Sparkles size={12} className="text-gold" />}
                  </div>
                  {service.description && <p className="text-[10px] text-gray-400 mt-1">{service.description}</p>}
                  <p className="text-maroon font-black text-sm mt-1">{service.price.toLocaleString()} ج.س</p>
                </div>
                <button 
                  onClick={() => handleRequest(service.name, service.price)}
                  className="bg-maroon text-gold px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-maroon/10 active:scale-95 transition-transform"
                >
                  طلب الخدمة
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
