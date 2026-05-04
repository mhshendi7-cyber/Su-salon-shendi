
import React from 'react';
import { User, RequestStatus } from '../types';
import { MOCK_REQUESTS } from '../constants';
import { ChevronRight, Clock, CheckCircle, XCircle, MoreVertical } from 'lucide-react';

interface RequestsProps {
  user: User;
  onBack: () => void;
}

const Requests: React.FC<RequestsProps> = ({ user, onBack }) => {
  const getStatusInfo = (status: RequestStatus) => {
    switch (status) {
      case 'PENDING': return { label: 'قيد الانتظار', color: 'text-yellow-600', bg: 'bg-yellow-100', icon: <Clock size={14} /> };
      case 'ACCEPTED': return { label: 'مقبول', color: 'text-blue-600', bg: 'bg-blue-100', icon: <CheckCircle size={14} /> };
      case 'COMPLETED': return { label: 'مكتمل', color: 'text-green-600', bg: 'bg-green-100', icon: <CheckCircle size={14} fill="currentColor" className="text-white" /> };
      case 'CANCELLED': return { label: 'ملغي', color: 'text-red-600', bg: 'bg-red-100', icon: <XCircle size={14} /> };
    }
  };

  return (
    <div className="fade-in space-y-6 pb-10">
      <div className="flex items-center gap-4 pt-2">
        <button onClick={onBack} className="p-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <ChevronRight size={24} className="text-maroon" />
        </button>
        <h1 className="text-2xl font-bold text-maroon">طلباتي</h1>
      </div>

      <div className="space-y-4">
        {MOCK_REQUESTS.map((request) => {
          const status = getStatusInfo(request.status);
          return (
            <div key={request.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-bold text-royal text-lg">{request.serviceName}</h3>
                  <p className="text-sm text-gray-500">مع الخبير: <span className="text-maroon font-medium">{request.expertName}</span></p>
                </div>
                <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold ${status.bg} ${status.color}`}>
                  {status.icon}
                  <span>{status.label}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-xs">
                <div className="flex items-center gap-4">
                  <div className="space-y-1">
                    <p className="text-gray-400">التاريخ</p>
                    <p className="font-bold text-royal">{request.date}</p>
                  </div>
                  <div className="w-px h-8 bg-gray-100"></div>
                  <div className="space-y-1">
                    <p className="text-gray-400">القيمة</p>
                    <p className="font-bold text-gold">{request.price.toLocaleString()} ج.س</p>
                  </div>
                </div>
                <button className="p-2 text-gray-400">
                  <MoreVertical size={20} />
                </button>
              </div>

              {request.status === 'ACCEPTED' && (
                <div className="pt-2 flex gap-2">
                  <button className="flex-1 py-3 bg-maroon text-gold rounded-xl font-bold text-sm shadow-lg shadow-maroon/10">
                    تتبع الموقع
                  </button>
                  <button className="flex-1 py-3 bg-white border border-maroon text-maroon rounded-xl font-bold text-sm">
                    تواصل
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Requests;
