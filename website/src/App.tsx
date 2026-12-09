import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { LandingPage } from './components/LandingPage';
import { BlogPage } from './components/BlogPage';

export type ServiceType = 'standard' | 'deluxe' | 'suite' | 'vip';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  fromCity: string;
  toCity: string;
  address: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  nights?: number;
  guests?: number;
  roomType?: string;
  guestName?: string;
  guestPhone?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'standard',
    date: '2024-12-05',
    time: '14:00',
    fromCity: 'الرياض',
    toCity: 'جدة',
    address: 'فندق إيلود - جدة، حي الشاطئ',
    status: 'completed',
    price: 450,
    details: 'غرفة قياسية - 2 نزلاء',
    nights: 3,
    guests: 2,
    roomType: 'غرفة قياسية',
    guestName: 'أحمد محمد',
    guestPhone: '0501234567'
  },
  {
    id: '2',
    serviceType: 'deluxe',
    date: '2024-12-01',
    time: '15:00',
    fromCity: 'الدمام',
    toCity: 'الرياض',
    address: 'فندق إيلود - الرياض، حي الملقا',
    status: 'completed',
    price: 800,
    details: 'غرفة ديلوكس - 2 نزلاء',
    nights: 2,
    guests: 2,
    roomType: 'غرفة ديلوكس',
    guestName: 'فاطمة علي',
    guestPhone: '0557654321'
  },
  {
    id: '3',
    serviceType: 'suite',
    date: '2024-12-07',
    time: '12:00',
    fromCity: 'جدة',
    toCity: 'مكة المكرمة',
    address: 'فندق إيلود - مكة، حي العزيزية',
    status: 'confirmed',
    price: 1500,
    details: 'جناح عائلي - 4 نزلاء',
    nights: 5,
    guests: 4,
    roomType: 'جناح عائلي',
    guestName: 'خالد عبدالله',
    guestPhone: '0503456789'
  },
  {
    id: '4',
    serviceType: 'standard',
    date: '2024-11-28',
    time: '14:00',
    fromCity: 'الطائف',
    toCity: 'الرياض',
    address: 'فندق إيلود - الرياض، حي العليا',
    status: 'completed',
    price: 350,
    details: 'غرفة قياسية - نزيل واحد',
    nights: 2,
    guests: 1,
    roomType: 'غرفة قياسية',
    guestName: 'سارة حسن',
    guestPhone: '0559876543'
  },
  {
    id: '5',
    serviceType: 'vip',
    date: '2024-12-06',
    time: '12:00',
    fromCity: 'الرياض',
    toCity: 'الدمام',
    address: 'فندق إيلود - الدمام، حي الواجهة البحرية',
    status: 'confirmed',
    price: 2500,
    details: 'جناح VIP - 2 نزلاء',
    nights: 4,
    guests: 2,
    roomType: 'جناح VIP',
    guestName: 'محمد الأحمد',
    guestPhone: '0502345678'
  },
  {
    id: '6',
    serviceType: 'deluxe',
    date: '2024-11-25',
    time: '15:00',
    fromCity: 'أبها',
    toCity: 'جدة',
    address: 'فندق إيلود - جدة، حي الروضة',
    status: 'completed',
    price: 600,
    details: 'غرفة ديلوكس - 2 نزلاء',
    nights: 2,
    guests: 2,
    roomType: 'غرفة ديلوكس',
    guestName: 'نورة سعيد',
    guestPhone: '0551234567'
  },
  {
    id: '7',
    serviceType: 'standard',
    date: '2024-11-22',
    time: '14:00',
    fromCity: 'المدينة المنورة',
    toCity: 'الرياض',
    address: 'فندق إيلود - الرياض، حي السفارات',
    status: 'completed',
    price: 400,
    details: 'غرفة قياسية - 2 نزلاء',
    nights: 2,
    guests: 2,
    roomType: 'غرفة قياسية',
    guestName: 'عبدالرحمن علي',
    guestPhone: '0508765432'
  },
  {
    id: '8',
    serviceType: 'suite',
    date: '2024-12-08',
    time: '12:00',
    fromCity: 'الخبر',
    toCity: 'الرياض',
    address: 'فندق إيلود - الرياض، حي الورود',
    status: 'pending',
    price: 1200,
    details: 'جناح تنفيذي - 3 نزلاء',
    nights: 3,
    guests: 3,
    roomType: 'جناح تنفيذي',
    guestName: 'مريم يوسف',
    guestPhone: '0556543210'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@hoteleloud.shop';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'blog' | 'app' | 'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms'>('landing');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setCurrentScreen('home'); // إذا كان المستخدم مسجل دخول، انتقل للتطبيق مباشرة
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('landing');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  // عرض صفحة الهبوط أو المدونة
  if (currentScreen === 'landing') {
    return (
      <LandingPage 
        onGetStarted={() => setCurrentScreen('app')} 
        onViewBlog={() => setCurrentScreen('blog')}
      />
    );
  }

  if (currentScreen === 'blog') {
    return <BlogPage onBack={() => setCurrentScreen('landing')} />;
  }

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('app')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('app')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('app');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('app');
          setCurrentScreen('terms');
        }}
        onBackToLanding={() => setCurrentScreen('landing')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-blue-600"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'home' 
                ? 'text-blue-600 scale-110' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-2xl">🏠</span>
            <span className="text-xs">الرئيسية</span>
          </button>
          <button
            onClick={() => setCurrentScreen('service')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'text-blue-600 scale-110' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-2xl">🛏️</span>
            <span className="text-xs">احجز غرفة</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'history' 
                ? 'text-blue-600 scale-110' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-2xl">📋</span>
            <span className="text-xs">حجوزاتي</span>
          </button>
          <button
            onClick={() => setCurrentScreen('profile')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'profile' 
                ? 'text-blue-600 scale-110' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-2xl">👤</span>
            <span className="text-xs">حسابي</span>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}