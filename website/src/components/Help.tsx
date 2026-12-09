interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-2xl p-5 text-white shadow-lg">
          <h3 className="text-white mb-3">هل تحتاج مساعدة؟</h3>
          <p className="text-sm text-white/90 mb-4">نحن هنا لمساعدتك على مدار الساعة</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+966555123456" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-xs text-white">اتصل بنا</span>
            </a>
            <a href="https://wa.me/966555123456" target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">💬</span>
              <span className="text-xs text-white">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كيف أحجز غرفة فندقية؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك حجز غرفة من خلال الضغط على زر "احجز غرفة" في الشريط السفلي، ثم اختيار نوع الغرفة وملء بيانات الحجز والنزلاء.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل يمكنني إلغاء الحجز؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء الحجز مجاناً قبل 24 ساعة من موعد الوصول. الإلغاء المتأخر يخضع لرسوم 50%.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي عند الوصول للفندق. قريباً سنضيف طرق دفع إلكترونية.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ما هي أوقات تسجيل الوصول والمغادرة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                تسجيل الوصول يبدأ من 2:00 ظهراً، وتسجيل المغادرة حتى 12:00 ظهراً. يمكن التنسيق لأوقات مختلفة حسب التوفر.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل تتوفر خدمات إضافية؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، نوفر خدمات إضافية مثل النقل من المطار، خدمة الغرف، السبا، وخدمة غسيل الملابس. بعضها قد يكون مدفوعاً.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل الأسعار تشمل الضرائب؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، جميع الأسعار المعروضة شاملة ضريبة القيمة المضافة (15%).
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البري�� الإلكتروني</p>
                <p className="text-gray-800">support@hoteleloud.shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الجوال</p>
                <p className="text-gray-800">+966 555 123 456</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <a href="http://hoteleloud.shop" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  hoteleloud.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <h3 className="text-gray-800 mb-3">ساعات العمل - مكتب الحجز</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">السبت - الخميس</span>
              <span className="text-gray-800">8:00 ص - 10:00 م</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الجمعة</span>
              <span className="text-gray-800">2:00 م - 10:00 م</span>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              * خدمة الاستقبال الفندقي متاحة 24 ساعة
            </p>
          </div>
        </div>

        {/* Hotel Features */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">مرافق وخدمات الفندق</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">📶</span>
              <span className="text-gray-700">واي فاي مجاني</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🅿️</span>
              <span className="text-gray-700">موقف سيارات</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🍽️</span>
              <span className="text-gray-700">مطعم</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">💆</span>
              <span className="text-gray-700">سبا</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🏊</span>
              <span className="text-gray-700">مسبح</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🏋️</span>
              <span className="text-gray-700">صالة رياضية</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
