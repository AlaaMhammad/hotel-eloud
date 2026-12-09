import { useState } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedNights, setSelectedNights] = useState<number>(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    fromCity: '',
    toCity: '',
    address: '',
    details: '',
    nights: 1,
    guests: 1,
    roomType: '',
    guestName: '',
    guestPhone: '',
    price: serviceType === 'standard' ? 150 : serviceType === 'deluxe' ? 250 : serviceType === 'suite' ? 400 : 600
  });

  const serviceName = 
    serviceType === 'standard' ? 'غرفة قياسية' : 
    serviceType === 'deluxe' ? 'غرفة ديلوكس' : 
    serviceType === 'suite' ? 'جناح فاخر' :
    'جناح VIP';

  const serviceIcon = 
    serviceType === 'standard' ? '🛏️' : 
    serviceType === 'deluxe' ? '🏩' : 
    serviceType === 'suite' ? '🏰' :
    '👑';

  const handleNightsChange = (nights: number) => {
    setSelectedNights(nights);
    
    // حساب السعر حسب عدد الليالي
    let pricePerNight = serviceType === 'standard' ? 150 : serviceType === 'deluxe' ? 250 : serviceType === 'suite' ? 400 : 600;
    
    const totalPrice = pricePerNight * nights;
    
    setFormData({ ...formData, nights: nights, price: Math.round(totalPrice) });
  };

  const handleGuestsChange = (guests: number) => {
    setFormData({ ...formData, guests: guests });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData
    });
  };

  const cities = [
    'الرياض',
    'جدة',
    'الدمام',
    'مكة المكرمة',
    'المدينة المنورة',
    'الطائف',
    'تبوك',
    'الخبر',
    'أبها',
    'القطيف',
    'الأحساء',
    'الجبيل',
    'ينبع',
    'الخرج',
    'بريدة'
  ];

  const roomTypes = [
    'غرفة قياسية',
    'غرفة ديلوكس',
    'جناح عائلي',
    'جناح تنفيذي',
    'جناح VIP',
    'غرفة مزدوجة',
    'غرفة مفردة'
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{serviceIcon}</span>
          <h2 className="text-gray-800">{serviceName}</h2>
        </div>
        <p className="text-gray-600">املأ البيانات لإتمام الحجز</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Date */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">تاريخ الوصول</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Time */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">وقت الوصول</label>
          <select
            required
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          >
            <option value="">اختر الوقت</option>
            <option value="08:00">8:00 صباحاً</option>
            <option value="10:00">10:00 صباحاً</option>
            <option value="12:00">12:00 ظهراً</option>
            <option value="14:00">2:00 مساءً</option>
            <option value="16:00">4:00 مساءً</option>
            <option value="18:00">6:00 مساءً</option>
            <option value="20:00">8:00 مساءً</option>
          </select>
        </div>

        {/* City */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">المدينة</label>
          <select
            required
            value={formData.toCity}
            onChange={(e) => setFormData({ ...formData, toCity: e.target.value, fromCity: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          >
            <option value="">اختر المدينة</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Hotel Address */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">عنوان الفندق</label>
          <input
            type="text"
            required
            placeholder="فندق إيلود - المدينة، الحي"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Nights Selection */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">عدد الليالي</label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4, 5, 7, 10, 14].map((nights) => (
              <button
                key={nights}
                type="button"
                onClick={() => handleNightsChange(nights)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedNights === nights
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="text-center">
                  <div className="font-medium">{nights}</div>
                  <div className="text-xs text-gray-600">{nights === 1 ? 'ليلة' : nights === 2 ? 'ليلتان' : 'ليالي'}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Guests Selection */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">عدد النزلاء</label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((guests) => (
              <button
                key={guests}
                type="button"
                onClick={() => handleGuestsChange(guests)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.guests === guests
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="text-center">
                  <div className="font-medium">{guests}</div>
                  <div className="text-xs text-gray-600">{guests === 1 ? 'نزيل' : guests === 2 ? 'نزيلان' : 'نزلاء'}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Room Type */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">نوع الغرفة</label>
          <select
            required
            value={formData.roomType}
            onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          >
            <option value="">اختر نوع الغرفة</option>
            {roomTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Guest Name */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">
            اسم النزيل <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="اسم النزيل"
            value={formData.guestName}
            onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Guest Phone */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">
            رقم هاتف النزيل <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            required
            placeholder="05xxxxxxxx"
            value={formData.guestPhone}
            onChange={(e) => setFormData({ ...formData, guestPhone: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Details */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">ملاحظات إضافية (اختياري)</label>
          <textarea
            rows={3}
            placeholder="أي طلبات خاصة أو معلومات إضافية..."
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none resize-none"
          />
        </div>

        {/* Price Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">السعر الأساسي</span>
            <span className="text-gray-800">{formData.price} ريال</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">ضريبة القيمة المضافة</span>
            <span className="text-gray-800">{(formData.price * 0.15).toFixed(2)} ريال</span>
          </div>
          <div className="border-t border-gray-300 pt-2 mt-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-800">المجموع</span>
              <span className="text-blue-600">{(formData.price * 1.15).toFixed(2)} ريال</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">طريقة الدفع</label>
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer">
              <input type="radio" name="payment" defaultChecked className="text-blue-600" />
              <span className="text-sm">نقداً عند الوصول</span>
              <span className="mr-auto">💵</span>
            </label>
          </div>
        </div>

        {/* Safety Note */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-start gap-3">
            <span className="text-xl">✨</span>
            <div>
              <p className="text-sm text-gray-700 mb-1">ملاحظة مهمة</p>
              <p className="text-xs text-gray-600">
                سيتم إرسال تفاصيل الحجز عبر الرسائل النصية. نضمن لك إقامة مريحة ومميزة.
              </p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl py-4 shadow-lg hover:shadow-xl transition-all"
          >
            تأكيد الحجز
          </button>
        </div>
      </form>
    </div>
  );
}
