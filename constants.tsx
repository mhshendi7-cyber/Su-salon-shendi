
import { Expert, ServiceRequest } from './types';

export const MOCK_EXPERTS: Expert[] = [
  {
    id: '1',
    name: 'أحمد السوداني',
    phone: '0912345678',
    role: 'EXPERT',
    gender: 'MALE',
    isVerified: true,
    title: 'خبير حلاقة وعناية ملكية',
    bio: 'أكثر من ١٠ سنوات من الخبرة في تصفيف الشعر والعناية بالبشرة للرجال باستخدام أفضل المستحضرات.',
    rating: 4.9,
    reviewsCount: 128,
    skills: ['حلاقة شعر', 'تحديد لحية', 'تنظيف بشرة'],
    pricing: [
      { name: 'حلاقة ملكية', price: 15000, description: 'حلاقة شعر وذقن مع مساج للرأس' },
      { name: 'تجهيز عريس كامل', price: 50000, description: 'حلاقة، تنظيف بشرة، ومساج' },
      { name: 'تنظيف بشرة عميق', price: 12000, description: 'باستخدام منتجات طبيعية سودانية' }
    ],
    portfolio: [
      'https://picsum.photos/seed/exp1/400/400',
      'https://picsum.photos/seed/exp2/400/400',
      'https://picsum.photos/seed/exp3/400/400'
    ],
    location: { lat: 15.5007, lng: 32.5599, address: 'الخرطوم، العمارات، شارع ١٥' },
    avatar: 'https://picsum.photos/seed/m1/200/200',
    featuredServiceIndex: 1,
    preferredContact: 'PHONE'
  },
  {
    id: '2',
    name: 'سارة محمد',
    phone: '0912345679',
    role: 'EXPERT',
    gender: 'FEMALE',
    isVerified: true,
    title: 'خبيرة تجميل وحناء',
    bio: 'متخصصة في نقش الحناء السودانية الأصيلة والمكياج السينمائي والعرائسي.',
    rating: 5.0,
    reviewsCount: 245,
    skills: ['نقش حناء', 'مكياج عروس', 'تصفيف شعر'],
    pricing: [
      { name: 'نقش حناء برواز', price: 8000, description: 'نقش ناعم لليدين والقدمين' },
      { name: 'مكياج سهرة', price: 25000, description: 'مكياج احترافي يدوم طويلاً' },
      { name: 'حناء عروس كاملة', price: 45000, description: 'نقش كثيف ومميز للعرائس' }
    ],
    portfolio: [
      'https://picsum.photos/seed/exp4/400/400',
      'https://picsum.photos/seed/exp5/400/400',
      'https://picsum.photos/seed/exp6/400/400'
    ],
    location: { lat: 15.5881, lng: 32.5342, address: 'أم درمان، المهندسين' },
    avatar: 'https://picsum.photos/seed/f1/200/200',
    featuredServiceIndex: 2,
    preferredContact: 'CHAT'
  },
  {
    id: '3',
    name: 'عثمان الفاضل',
    phone: '0912345680',
    role: 'EXPERT',
    gender: 'MALE',
    isVerified: true,
    title: 'خبير مساج وعلاج طبيعي',
    bio: 'خبرة واسعة في تدليك الاسترخاء والتدليك الرياضي والزيوت السودانية الطبيعية.',
    rating: 4.7,
    reviewsCount: 89,
    skills: ['مساج سويدي', 'علاج طبيعي', 'حجامة'],
    pricing: [
      { name: 'جلسة مساج ٦٠ دقيقة', price: 20000, description: 'استرخاء عميق مع زيوت عطرية' },
      { name: 'حجامة وقائية', price: 15000, description: 'جلسة حجامة متكاملة' }
    ],
    portfolio: [
      'https://picsum.photos/seed/exp7/400/400',
      'https://picsum.photos/seed/exp8/400/400'
    ],
    location: { lat: 15.6176, lng: 32.4831, address: 'بحري، كافوري' },
    avatar: 'https://picsum.photos/seed/m2/200/200',
    featuredServiceIndex: 0,
    preferredContact: 'CHAT'
  }
];

export const MOCK_REQUESTS: ServiceRequest[] = [
  {
    id: 'req-1',
    clientId: 'user-1',
    expertId: '2',
    serviceName: 'نقش حناء برواز',
    status: 'COMPLETED',
    date: '٢٠٢٤/٠٥/١٠',
    price: 8000,
    expertName: 'سارة محمد'
  },
  {
    id: 'req-2',
    clientId: 'user-1',
    expertId: '2',
    serviceName: 'مكياج سهرة',
    status: 'ACCEPTED',
    date: '٢٠٢٤/٠٥/٢٠',
    price: 25000,
    expertName: 'سارة محمد'
  }
];
