import { Star, Download, MapPin, Calendar, Users, Shield, Clock, Award } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onViewBlog: () => void;
}

export function LandingPage({ onGetStarted, onViewBlog }: LandingPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // حفظ في localStorage
    const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
    contacts.push({ ...formData, date: new Date().toISOString() });
    localStorage.setItem('contacts', JSON.stringify(contacts));
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  const testimonials = [
    {
      name: 'أحمد العمري',
      rating: 5,
      comment: 'تجربة رائعة! التطبيق سهل الاستخدام والحجز كان سريعاً جداً. الغرفة كانت نظيفة ومريحة.',
      location: 'الرياض',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed'
    },
    {
      name: 'فاطمة السالم',
      rating: 5,
      comment: 'خدمة ممتازة وأسعار مناسبة. استخدمت التطبيق عدة مرات وكانت التجربة دائماً مميزة.',
      location: 'جدة',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima'
    },
    {
      name: 'محمد الشهري',
      rating: 5,
      comment: 'أفضل تطبيق حجز فنادق استخدمته. التصميم جميل والواجهة بسيطة وسهلة.',
      location: 'الدمام',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mohammed'
    },
    {
      name: 'نورة القحطاني',
      rating: 5,
      comment: 'حجزت غرفة VIP وكانت التجربة فوق التوقعات. أنصح الجميع بتجربة فنادق إيلود.',
      location: 'مكة المكرمة',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Noura'
    },
    {
      name: 'خالد المطيري',
      rating: 5,
      comment: 'سرعة في الحجز، أسعار منافسة، وخدمة عملاء ممتازة. شكراً لفريق العمل!',
      location: 'الطائف',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khalid'
    },
    {
      name: 'سارة الدوسري',
      rating: 5,
      comment: 'التطبيق يوفر الوقت والجهد. أحجز كل احتياجاتي الفندقية من خلاله بكل سهولة.',
      location: 'أبها',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" dir="rtl">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
                <span className="text-2xl">🏨</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Hotel Eloud
                </h1>
                <p className="text-xs text-gray-600">احجز إقامتك المثالية</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={onViewBlog}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                المدونة
              </button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all"
              >
                ابدأ الآن
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-bold leading-tight">
                احجز إقامتك المثالية في
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> أفضل الفنادق</span>
              </h2>
              <p className="text-xl text-gray-600">
                مع تطبيق Hotel Eloud، استمتع بتجربة حجز سهلة وسريعة في أكثر من 15 مدينة سعودية
              </p>
              <div className="flex gap-4">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:shadow-2xl transition-all transform hover:scale-105"
                >
                  ابدأ الحجز الآن
                </button>
                <a 
                  href="#download"
                  className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-50 transition-all"
                >
                  حمّل التطبيق
                </a>
              </div>
              <div className="flex gap-8 pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">15+</p>
                  <p className="text-gray-600">مدينة</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">1000+</p>
                  <p className="text-gray-600">حجز ناجح</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">4.9</p>
                  <p className="text-gray-600">تقييم العملاء</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
                  alt="Hotel Room"
                  className="rounded-xl w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">لماذا تختار Hotel Eloud؟</h3>
            <p className="text-xl text-gray-600">نقدم لك تجربة حجز متميزة بمزايا استثنائية</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl hover:shadow-xl transition-shadow bg-gradient-to-br from-blue-50 to-purple-50">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-bold text-xl mb-2">حجز فوري</h4>
              <p className="text-gray-600">احجز غرفتك في دقائق معدودة</p>
            </div>
            <div className="text-center p-6 rounded-xl hover:shadow-xl transition-shadow bg-gradient-to-br from-purple-50 to-pink-50">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-bold text-xl mb-2">15+ مدينة</h4>
              <p className="text-gray-600">نغطي أهم المدن السعودية</p>
            </div>
            <div className="text-center p-6 rounded-xl hover:shadow-xl transition-shadow bg-gradient-to-br from-pink-50 to-blue-50">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-pink-600" />
              </div>
              <h4 className="font-bold text-xl mb-2">دفع آمن</h4>
              <p className="text-gray-600">نقداً عند الوصول للفندق</p>
            </div>
            <div className="text-center p-6 rounded-xl hover:shadow-xl transition-shadow bg-gradient-to-br from-blue-50 to-purple-50">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-bold text-xl mb-2">جودة مضمونة</h4>
              <p className="text-gray-600">غرف بمعايير عالمية</p>
            </div>
          </div>
        </div>
      </section>

      {/* Room Types Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">أنواع الغرف المتوفرة</h3>
            <p className="text-xl text-gray-600">اختر ما يناسب احتياجاتك وميزانيتك</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: 'غرفة قياسية', price: '150', features: ['سرير مزدوج', 'واي فاي مجاني', 'تلفاز ذكي'], image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400' },
              { name: 'غرفة ديلوكس', price: '300', features: ['سرير كينج', 'إطلالة مميزة', 'ميني بار'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400' },
              { name: 'جناح عائلي', price: '500', features: ['غرفتي نوم', 'صالة معيشة', 'مطبخ صغير'], image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400' },
              { name: 'جناح VIP', price: '800', features: ['3 غرف نوم', 'حمام جاكوزي', 'خدمة الغرف 24/7'], image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400' }
            ].map((room, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-105">
                <img src={room.image} alt={room.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h4 className="font-bold text-xl mb-2">{room.name}</h4>
                  <p className="text-3xl font-bold text-blue-600 mb-4">{room.price} ر.س <span className="text-sm text-gray-600">/ليلة</span></p>
                  <ul className="space-y-2">
                    {room.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600">
                        <span className="text-green-500">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">آراء عملائنا</h3>
            <p className="text-xl text-gray-600">اكتشف تجارب الآلاف من العملاء السعداء</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {testimonial.location}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <Download className="w-20 h-20 mx-auto mb-6" />
          <h3 className="text-4xl font-bold mb-4">حمّل التطبيق الآن</h3>
          <p className="text-xl mb-8 opacity-90">
            احجز غرفتك في أي وقت ومن أي مكان عبر تطبيق Hotel Eloud
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all flex items-center gap-3">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              App Store
            </button>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all flex items-center gap-3">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              Google Play
            </button>
          </div>
          <p className="mt-6 text-sm opacity-75">
            التطبيق متوفر قريباً على المتاجر الإلكترونية
          </p>
          <div className="mt-8 p-6 bg-white/10 rounded-xl backdrop-blur-sm">
            <p className="mb-2">أو ابدأ الاستخدام مباشرة من المتصفح:</p>
            <button
              onClick={onGetStarted}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:shadow-xl transition-all"
            >
              الدخول إلى التطبيق
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">تواصل معنا</h3>
            <p className="text-xl text-gray-600">نسعد بالإجابة على استفساراتك</p>
          </div>
          {formSubmitted && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 text-center">
              تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.
            </div>
          )}
          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl shadow-xl">
            <div className="mb-6">
              <label className="block text-gray-700 font-bold mb-2">الاسم</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="أدخل اسمك"
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-bold mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="example@email.com"
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-bold mb-2">الرسالة</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-bold hover:shadow-xl transition-all"
            >
              إرسال الرسالة
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-xl mb-4">Hotel Eloud</h4>
              <p className="text-gray-400">
                منصة حجز فندقية رائدة في المملكة العربية السعودية
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={onGetStarted} className="hover:text-white transition-colors">الرئيسية</button></li>
                <li><button onClick={onViewBlog} className="hover:text-white transition-colors">المدونة</button></li>
                <li><a href="#download" className="hover:text-white transition-colors">تحميل التطبيق</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-gray-400">
                <li>البريد: info@hoteleloud.shop</li>
                <li>الهاتف: +966 50 123 4567</li>
                <li>العنوان: الرياض، السعودية</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">تم التطوير بواسطة</h4>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-lg hover:shadow-xl transition-all"
              >
                <span className="font-bold">Hoska Dev</span>
              </a>
              <p className="text-gray-400 mt-4 text-sm">
                شركة متخصصة في تطوير تطبيقات الويب والموبايل
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Hotel Eloud. جميع الحقوق محفوظة.</p>
            <p className="mt-2 text-sm">
              تطوير وتصميم: 
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 mr-1">
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
