
import React from 'react';
import { User } from '../types';
import { ChevronRight, CreditCard, Plus, ArrowUpRight, ArrowDownLeft, Gift, Award } from 'lucide-react';

interface WalletProps {
  user: User;
  onBack: () => void;
}

const Wallet: React.FC<WalletProps> = ({ user, onBack }) => {
  return (
    <div className="fade-in space-y-8 pb-10">
      <div className="flex items-center gap-4 pt-2">
        <button onClick={onBack} className="p-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <ChevronRight size={24} className="text-maroon" />
        </button>
        <h1 className="text-2xl font-bold text-maroon">المحفظة الملكية</h1>
      </div>

      {/* Main Balance Card */}
      <div className="royal-gradient p-8 rounded-[2.5rem] text-gold relative overflow-hidden shadow-2xl shadow-maroon/30">
        <div className="relative z-10 space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-xs opacity-70 font-medium">الرصيد المتاح</p>
              <h2 className="text-4xl font-black">٤٥,٠٠٠ <span className="text-xl">ج.س</span></h2>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
              <CreditCard size={24} />
            </div>
          </div>
          
          <div className="flex gap-4">
            <button className="flex-1 bg-gold text-maroon py-3 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
              <Plus size={18} />
              <span>شحن الرصيد</span>
            </button>
            <button className="flex-1 bg-white/10 backdrop-blur-md text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2 border border-white/20">
              <Gift size={18} />
              <span>إهداء</span>
            </button>
          </div>
        </div>
        
        {/* Decorative Circles */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/5 rounded-full"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full"></div>
      </div>

      {/* SU Points Section */}
      <div className="bg-white p-6 rounded-3xl border border-gold/20 shadow-sm flex items-center gap-4 relative overflow-hidden">
        <div className="w-14 h-14 bg-gold/10 text-gold rounded-2xl flex items-center justify-center shrink-0">
          <Award size={32} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-royal">نقاط SU الملكية</h3>
          <p className="text-sm text-gray-500 font-medium">رصيدك الحالي: <span className="text-maroon font-bold">١,٢٥٠ نقطة</span></p>
        </div>
        <button className="text-xs font-bold text-maroon bg-silk px-4 py-2 rounded-full border border-maroon/10">
          استبدال
        </button>
        <div className="absolute top-0 right-0 w-1 h-full bg-gold"></div>
      </div>

      {/* Transactions History */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-maroon">آخر العمليات</h3>
        <div className="space-y-3">
          {[
            { title: 'طلب خدمة حناء', amount: -8000, date: 'أمس، ٠٧:٣٠ م', icon: <ArrowUpRight className="text-red-500" /> },
            { title: 'شحن رصيد - بنكك', amount: 20000, date: '١٠ مايو ٢٠٢٤', icon: <ArrowDownLeft className="text-green-500" /> },
            { title: 'طلب جلسة مساج', amount: -15000, date: '٠٥ مايو ٢٠٢٤', icon: <ArrowUpRight className="text-red-500" /> }
          ].map((tx, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                {tx.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-royal text-sm">{tx.title}</h4>
                <p className="text-[10px] text-gray-400 font-medium">{tx.date}</p>
              </div>
              <div className={`font-bold ${tx.amount > 0 ? 'text-green-600' : 'text-royal'}`}>
                {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wallet;
