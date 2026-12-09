import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'standard' as ServiceType,
      name: 'غرفة قياسية',
      description: 'غرفة مريحة مع جميع المرافق الأساسية',
      icon: '🛏️',
      price: 'من 150 ريال/الليلة',
      color: 'from-blue-500 to-cyan-500',
      features: ['سرير مزدوج', 'حمام خاص', 'واي فاي مجاني', 'تلفاز']
    },
    {
      id: 'deluxe' as ServiceType,
      name: 'غرفة ديلوكس',
      icon: '🏩',
      description: 'غرفة فاخرة مع إطلالة رائعة',
      price: 'من 250 ريال/الليلة',
      color: 'from-purple-500 to-pink-500',
      features: ['إطلالة مميزة', 'مساحة أكبر', 'خدمة الغرف', 'ميني بار']
    },
    {
      id: 'suite' as ServiceType,
      name: 'جناح فاخر',
      icon: '🏰',
      description: 'جناح واسع مع غرفة معيشة منفصلة',
      price: 'من 400 ريال/الليلة',
      color: 'from-orange-400 to-red-500',
      features: ['غرفة معيشة', 'شرفة خاصة', 'جاكوزي', 'إفطار مجاني']
    },
    {
      id: 'vip' as ServiceType,
      name: 'جناح VIP',
      icon: '👑',
      description: 'تجربة فندقية فاخرة من الدرجة الأولى',
      price: 'من 600 ريال/الليلة',
      color: 'from-amber-400 to-yellow-500',
      features: ['خدمة خاصة', 'بتلر شخصي', 'سبا مجاني', 'نقل مطار']
    }
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر نوع الغرفة</h2>
        <p className="text-gray-600">اختر الغرفة المناسبة لإقامتك</p>
      </div>

      <div className="space-y-4">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer active:scale-98 border border-gray-100"
          >
            <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="text-white mb-1">{service.name}</h3>
                    <p className="text-sm text-white/90">{service.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-white/90">{service.price}</p>
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors text-white">
                  احجز الآن ←
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-3">المميزات:</p>
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-500">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">✨</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">ضيافة استثنائية</p>
            <p className="text-xs text-gray-600">
              نضمن لك إقامة مريحة مع أفضل الخدمات والمرافق
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}