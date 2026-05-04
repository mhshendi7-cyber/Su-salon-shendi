
import React, { useState, useEffect } from 'react';
import { User, Expert, AppState, UserRole } from './types';
import { MOCK_EXPERTS } from './constants';
import Onboarding from './components/Onboarding';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Home from './components/Home';
import Profile from './components/Profile';
import Requests from './components/Requests';
import Wallet from './components/Wallet';
import MapView from './components/MapView';
import ExpertDashboard from './components/ExpertDashboard';
import Swal from 'sweetalert2';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [appState, setAppState] = useState<AppState>({ view: 'ONBOARDING' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading splash screen
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleRegister = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'CLIENT') {
      setAppState({ view: 'HOME' });
    } else {
      setAppState({ view: 'EXPERT_DASHBOARD' });
    }
    
    Swal.fire({
      title: 'مرحباً بك!',
      text: `تم تسجيلك بنجاح كـ ${user.role === 'CLIENT' ? 'عميل' : (user.gender === 'MALE' ? 'خبير' : 'خبيرة')}`,
      icon: 'success',
      confirmButtonText: 'حسناً',
      confirmButtonColor: '#800000'
    });
  };

  const navigateTo = (view: AppState['view'], expertId?: string) => {
    setAppState({ view, selectedExpertId: expertId });
    window.scrollTo(0, 0);
  };

  if (isLoading) {
    return (
      <div className="h-screen w-full royal-gradient flex flex-col items-center justify-center text-gold">
        <div className="mb-6 animate-pulse">
          <div className="w-24 h-24 border-4 gold-border rounded-full flex items-center justify-center text-4xl font-black">
            SU
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-widest mb-2">SU SALON</h1>
        <p className="text-sm opacity-75">للفخامة عنوان سوداني</p>
      </div>
    );
  }

  if (!currentUser) {
    return <Onboarding onComplete={handleRegister} />;
  }

  const renderView = () => {
    switch (appState.view) {
      case 'HOME':
        return <Home user={currentUser} onSelectExpert={(id) => navigateTo('PROFILE', id)} />;
      case 'PROFILE':
        const expert = MOCK_EXPERTS.find(e => e.id === appState.selectedExpertId);
        return expert ? <Profile expert={expert} onBack={() => navigateTo('HOME')} /> : null;
      case 'REQUESTS':
        return <Requests user={currentUser} onBack={() => navigateTo('HOME')} />;
      case 'WALLET':
        return <Wallet user={currentUser} onBack={() => navigateTo('HOME')} />;
      case 'MAP':
        return <MapView onBack={() => navigateTo('HOME')} />;
      case 'EXPERT_DASHBOARD':
        return <ExpertDashboard expert={currentUser as Expert} />;
      default:
        return <Home user={currentUser} onSelectExpert={(id) => navigateTo('PROFILE', id)} />;
    }
  };

  return (
    <div className="min-h-screen bg-silk pb-24 font-tajawal">
      <Header 
        user={currentUser} 
        onLogoClick={() => navigateTo(currentUser.role === 'EXPERT' ? 'EXPERT_DASHBOARD' : 'HOME')} 
      />
      <main className="max-w-md mx-auto px-4 pt-4">
        {renderView()}
      </main>
      <BottomNav 
        activeView={appState.view} 
        userRole={currentUser.role} 
        onNavigate={navigateTo} 
      />
    </div>
  );
};

export default App;
