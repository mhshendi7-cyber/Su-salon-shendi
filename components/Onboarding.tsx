
import React, { useState } from 'react';
import { User, UserRole, Gender } from '../types';
import { ChevronRight, ChevronLeft, Upload, CheckCircle2, UserCircle, ShieldCheck } from 'lucide-react';

interface OnboardingProps {
  onComplete: (user: User) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>('CLIENT');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    dob: '',
    nationalId: '',
    gender: 'FEMALE' as Gender,
    idDocument: null as File | null
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      phone: formData.phone,
      role: role,
      gender: formData.gender,
      isVerified: false,
    });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="fade-in space-y-8 text-center pt-10">
            <div className="w-32 h-32 mx-auto royal-gradient text-gold rounded-3xl flex items-center justify-center font-black text-6xl shadow-2xl rotate-3">
              SU
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-maroon">أهلاً بك في SU SALON</h2>
              <p className="text-gray-500">اختر نوع الحساب للبدء في تجربتك الملكية</p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={() => { setRole('CLIENT'); nextStep(); }}
                className="group p-6 bg-white border-2 border-transparent hover:border-gold rounded-2xl shadow-lg transition-all flex items-center gap-6"
              >
                <div className="w-16 h-16 bg-maroon/10 text-maroon rounded-full flex items-center justify-center group-hover:bg-maroon group-hover:text-gold transition-colors">
                  <UserCircle size={32} />
                </div>
                <div className="text-right">
                  <h3 className="text-xl font-bold text-royal">حساب عميل</h3>
                  <p className="text-sm text-gray-500">أريد طلب خدمات التجميل والتدليك</p>
                </div>
              </button>
              <button 
                onClick={() => { setRole('EXPERT'); nextStep(); }}
                className="group p-6 bg-white border-2 border-transparent hover:border-gold rounded-2xl shadow-lg transition-all flex items-center gap-6"
              >
                <div className="w-16 h-16 bg-gold/10 text-gold rounded-full flex items-center justify-center group-hover:bg-gold group-hover:text-maroon transition-colors">
                  <ShieldCheck size={32} />
                </div>
                <div className="text-right">
                  <h3 className="text-xl font-bold text-royal">حساب خبير / خبيرة</h3>
                  <p className="text-sm text-gray-500">أريد تقديم خدماتي وإدارة أعمالي</p>
                </div>
              </button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="fade-in space-y-6 pt-4">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-maroon">بيانات الهوية</h2>
              <p className="text-sm text-gray-500">نحتاج لبعض المعلومات الأساسية لضمان أمان المنصة</p>
            </div>
            <form className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-bold text-gray-700">الاسم بالكامل</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                  placeholder="أدخل اسمك كما في الهوية"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-gray-700">رقم الهاتف</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                  placeholder="09XXXXXXXX"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700">تاريخ الميلاد</label>
                  <input 
                    type="date" 
                    value={formData.dob}
                    onChange={(e) => setFormData({...formData, dob: e.target.value})}
                    className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700">النوع</label>
                  <select 
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value as Gender})}
                    className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                  >
                    <option value="FEMALE">أنثى</option>
                    <option value="MALE">ذكر</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-gray-700">الرقم الوطني / جواز السفر</label>
                <input 
                  type="text" 
                  value={formData.nationalId}
                  onChange={(e) => setFormData({...formData, nationalId: e.target.value})}
                  className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                  placeholder="أدخل الرقم التعريفي"
                />
              </div>
              <div className="pt-4 flex gap-4">
                <button 
                  type="button"
                  onClick={prevStep}
                  className="flex-1 p-4 border border-gray-200 text-gray-500 rounded-xl font-bold"
                >
                  السابق
                </button>
                <button 
                  type="button"
                  onClick={nextStep}
                  disabled={!formData.name || !formData.phone}
                  className="flex-[2] p-4 bg-maroon text-gold rounded-xl font-bold shadow-lg shadow-maroon/20 disabled:opacity-50"
                >
                  التالي
                </button>
              </div>
            </form>
          </div>
        );
      case 3:
        return (
          <div className="fade-in space-y-6 pt-4">
            <div className="space-y-2 text-center">
              <h2 className="text-2xl font-bold text-maroon">توثيق الهوية</h2>
              <p className="text-sm text-gray-500">يرجى رفع صورة واضحة للهوية الوطنية أو جواز السفر لتوثيق حسابك</p>
            </div>
            
            <div className="border-2 border-dashed border-gold/30 rounded-3xl p-10 bg-white flex flex-col items-center justify-center gap-4 text-center">
              <div className="w-20 h-20 bg-gold/10 text-gold rounded-full flex items-center justify-center">
                <Upload size={40} />
              </div>
              <div>
                <p className="font-bold text-royal">اضغط للرفع أو سحب الملف</p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG حتى 5 ميجابايت</p>
              </div>
              <input 
                type="file" 
                className="hidden" 
                id="id-upload" 
                onChange={(e) => setFormData({...formData, idDocument: e.target.files?.[0] || null})}
              />
              <label 
                htmlFor="id-upload" 
                className="mt-2 py-2 px-6 bg-gold/10 text-gold border border-gold rounded-full text-sm font-bold cursor-pointer"
              >
                اختر ملف
              </label>
              {formData.idDocument && (
                <div className="mt-4 flex items-center gap-2 text-green-600 font-medium">
                  <CheckCircle2 size={18} />
                  <span>تم اختيار: {formData.idDocument.name}</span>
                </div>
              )}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl flex gap-3">
              <div className="text-yellow-600 pt-1">
                <ShieldCheck size={20} />
              </div>
              <p className="text-xs text-yellow-800 leading-relaxed">
                تتم معالجة بياناتك بكل سرية وأمان وفقاً لمعايير الخصوصية الملكية. سيتم مراجعة طلبك خلال ٢٤ ساعة.
              </p>
            </div>

            <div className="pt-4 flex gap-4">
              <button 
                type="button"
                onClick={prevStep}
                className="flex-1 p-4 border border-gray-200 text-gray-500 rounded-xl font-bold"
              >
                السابق
              </button>
              <button 
                type="button"
                onClick={handleSubmit}
                className="flex-[2] p-4 bg-maroon text-gold rounded-xl font-bold shadow-lg shadow-maroon/20"
              >
                إكمال التسجيل
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-silk p-6 overflow-x-hidden max-w-md mx-auto">
      <div className="flex justify-between items-center mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= s ? 'bg-maroon text-gold' : 'bg-gray-200 text-gray-400'}`}>
              {s}
            </div>
          </div>
        ))}
        <div className="absolute top-[46px] left-10 right-10 h-0.5 bg-gray-200 -z-10">
          <div className="h-full bg-maroon transition-all duration-300" style={{ width: `${(step - 1) * 50}%` }}></div>
        </div>
      </div>
      {renderStep()}
    </div>
  );
};

export default Onboarding;
