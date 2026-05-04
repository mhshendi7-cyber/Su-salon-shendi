
export type UserRole = 'CLIENT' | 'EXPERT';
export type Gender = 'MALE' | 'FEMALE';
export type RequestStatus = 'PENDING' | 'ACCEPTED' | 'COMPLETED' | 'CANCELLED';
export type ContactMethod = 'PHONE' | 'CHAT';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  gender: Gender;
  isVerified: boolean;
  avatar?: string;
}

export interface Expert extends User {
  title: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  skills: string[];
  pricing: ServicePrice[];
  portfolio: string[];
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  featuredServiceIndex?: number;
  preferredContact: ContactMethod;
}

export interface ServicePrice {
  name: string;
  price: number;
  description?: string;
}

export interface ServiceRequest {
  id: string;
  clientId: string;
  expertId: string;
  serviceName: string;
  status: RequestStatus;
  date: string;
  price: number;
  expertName: string;
}

export interface AppState {
  view: 'ONBOARDING' | 'HOME' | 'PROFILE' | 'REQUESTS' | 'WALLET' | 'EXPERT_DASHBOARD' | 'MAP';
  selectedExpertId?: string;
}
