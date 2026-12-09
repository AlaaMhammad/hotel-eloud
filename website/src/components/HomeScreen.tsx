import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'confirmed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'standard': return 'غرفة قياسية';
      case 'deluxe': return 'غرفة ديلوكس';
      case 'suite': return 'جناح فاخر';
      case 'vip': return 'جناح VIP';
      default: return 'غرفة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'standard': return '🛏️';
      case 'deluxe': return '🏩';
      case 'suite': return '🏰';
      case 'vip': return '👑';
      default: return '🛏️';
    }
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6 mt-2">
        <h1 className="text-gray-800 mb-1">مرحباً بك في hotel Eloud 🏨</h1>
        <p className="text-gray-600">احجز غرفتك المثالية الآن</p>
      </div>

      {/* Services Grid - Moved to top */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3">أنواع الغرف</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🛏️</span>
            <span className="text-sm">غرفة قياسية</span>
            <p className="text-xs opacity-80 mt-1">150 ريال/الليلة</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🏩</span>
            <span className="text-sm">غرفة ديلوكس</span>
            <p className="text-xs opacity-80 mt-1">250 ريال/الليلة</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-orange-400 to-red-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🏰</span>
            <span className="text-sm">جناح فاخر</span>
            <p className="text-xs opacity-80 mt-1">400 ريال/الليلة</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-amber-400 to-yellow-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">👑</span>
            <span className="text-sm">جناح VIP</span>
            <p className="text-xs opacity-80 mt-1">600 ريال/الليلة</p>
          </button>
        </div>
      </div>

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div className="mb-6">
          <h3 className="text-gray-800 mb-3">الحجوزات الحالية</h3>
          <div className="space-y-3">
            {pendingOrders.map(order => (
              <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">
                      {getServiceIcon(order.serviceType)}
                    </span>
                    <div>
                      <p className="text-gray-800">
                        {getServiceName(order.serviceType)}
                      </p>
                      <p className="text-sm text-gray-600">{order.date} - {order.time}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    order.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status === 'confirmed' ? 'مؤكدة' : 'قيد المراجعة'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{order.address}</p>
                {order.nights && (
                  <p className="text-sm text-gray-600 mb-2">
                    {order.nights} {order.nights === 1 ? 'ليلة' : order.nights === 2 ? 'ليلتان' : 'ليالي'} • {order.guests} {order.guests === 1 ? 'نزيل' : order.guests === 2 ? 'نزيلان' : 'نزلاء'}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <p className="text-blue-600">{order.price} ريال</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3">إحصائياتك</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-blue-500 mb-1">{orders.length}</p>
            <p className="text-xs text-gray-600">إجمالي الحجوزات</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-green-600 mb-1">{orders.filter(o => o.status === 'completed').length}</p>
            <p className="text-xs text-gray-600">إقامات مكتملة</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-purple-600 mb-1">
              {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
            </p>
            <p className="text-xs text-gray-600">ريال تم إنفاقه</p>
          </div>
        </div>
      </div>

      {/* Safety Badge */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
        <div className="flex items-center gap-3">
          <span className="text-3xl">✨</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">تجربة فندقية استثنائية</p>
            <p className="text-xs text-gray-600">
              خدمة متميزة على مدار الساعة مع أفضل المرافق
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}