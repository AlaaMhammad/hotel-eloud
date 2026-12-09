interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">سياسة الخصوصية</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>آخر تحديث:</strong> 19 يناير 2026
            </p>
            <p className="text-sm text-blue-800 mt-2">
              نحن في hotel Eloud نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. البيانات التي نجمعها</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. البيانات الشخصية:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>الاسم الكامل</li>
                <li>البريد الإلكتروني</li>
                <li>رقم الجوال</li>
                <li>معلومات الهوية (عند الحجز)</li>
                <li>الصورة الشخصية (اختياري)</li>
              </ul>
              
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. بيانات الاستخدام:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تاريخ ووقت استخدام التطبيق</li>
                <li>الصفحات والخدمات التي تتصفحها</li>
                <li>نوع الجهاز ونظام التشغيل</li>
                <li>عنوان IP</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. بيانات الحجوزات:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>نوع الغرفة المحجوزة (قياسية، ديلوكس، جناح، VIP)</li>
                <li>تاريخ الوصول والمغادرة</li>
                <li>عدد الليالي وعدد النزلاء</li>
                <li>معلومات النزلاء (الأسماء وأرقام الهواتف)</li>
                <li>الطلبات الخاصة والملاحظات</li>
                <li>المبالغ المدفوعة وطريقة الدفع</li>
                <li>رقم الحجز ومعلومات الفاتورة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. كيفية استخدام البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم المعلومات المجمعة للأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>تنفيذ حجوزات الفندق وإدارة الإقامات</li>
              <li>التواصل معك بشأن حجوزاتك وخدمات الفندق</li>
              <li>تنسيق وصولك ومغادرتك مع فريق الاستقبال</li>
              <li>تحسين جودة خدماتنا الفندقية وتجربة النزلاء</li>
              <li>إرسال إشعارات حول الحجوزات والعروض الخاصة (بموافقتك)</li>
              <li>معالجة المدفوعات والفواتير</li>
              <li>الامتثال للمتطلبات القانونية والأمنية</li>
              <li>حماية حقوقنا وحقوق نزلائنا</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. مشاركة المعلومات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong>لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة.</strong> قد نشارك معلوماتك فقط في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>فريق الفندق:</strong> لتقديم خدمات الإقامة والضيافة</li>
              <li><strong>مزودي خدمات الدفع:</strong> لإتمام المعاملات المالية بشكل آمن</li>
              <li><strong>شركاء النقل:</strong> لتنسيق خدمات النقل من وإلى المطار</li>
              <li><strong>الامتثال القانوني:</strong> عند الطلب من الجهات الحكومية أو الأمنية</li>
              <li><strong>حماية الحقوق:</strong> لحماية حقوقنا القانونية أو سلامة النزلاء</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. مدة تخزين البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بمعلوماتك الشخصية طالما كان حسابك نشطاً أو حسب الحاجة لتقديم الخدمات. يتم الاحتفاظ ببيانات الحجوزات والفواتير لمدة <strong>5 سنوات</strong> للامتثال للمتطلبات الضريبية والقانونية في المملكة العربية السعودية. بعد ذلك، يتم حذف البيانات أو إخفاء هويتها بشكل آمن.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نطبق إجراءات أمنية متقدمة لحماية معلوماتك:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>تشفير البيانات أثناء النقل والتخزين (SSL/TLS)</li>
              <li>أنظمة مصادقة قوية وآمنة</li>
              <li>مراقبة مستمرة للوصول غير المصرح به</li>
              <li>تحديثات أمنية منتظمة</li>
              <li>تدريب الموظفين على حماية البيانات</li>
              <li>أنظمة أمان فندقية متطورة على مدار الساعة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. حقوقك</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لديك الحقوق التالية بخصوص بياناتك الشخصية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>حق الوصول:</strong> طلب نسخة من بياناتك الشخصية</li>
              <li><strong>حق التصحيح:</strong> تحديث أو تصحيح معلوماتك غير الدقيقة</li>
              <li><strong>حق الحذف:</strong> طلب حذف حسابك وجميع بياناتك (عبر الإعدادات)</li>
              <li><strong>حق الاعتراض:</strong> الاعتراض على معالجة بياناتك لأغراض معينة</li>
              <li><strong>حق نقل البيانات:</strong> الحصول على بياناتك بصيغة قابلة للاستخدام</li>
              <li><strong>حق سحب الموافقة:</strong> سحب موافقتك على معالجة بياناتك في أي وقت</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              لممارسة أي من هذه الحقوق، يرجى التواصل معنا على البريد الإلكتروني أدناه.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. الكوكيز والتقنيات المشابهة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم الكوكيز (Cookies) وتقنيات تتبع مشابهة لـ:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>تذكر تفضيلاتك وإعداداتك</li>
              <li>تتبع حجوزاتك وإظهار حالتها الحالية</li>
              <li>تحليل كيفية استخدامك للتطبيق</li>
              <li>تحسين أداء وسرعة التطبيق</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              يمكنك التحكم في الكوكيز من خلال إعدادات المتصفح أو التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">8. خصوصية الأطفال</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تطبيقنا غير موجه للأطفال دون سن 18 عاماً. لا نجمع عن عمد معلومات شخصية من الأطفال. إذا علمنا أننا جمعنا بيانات من طفل، سنقوم بحذفها فوراً.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">9. التحديثات على السياسة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نقوم بتحديث هذه السياسة من وقت لآخر لتعكس التغييرات في ممارساتنا أو المتطلبات القانونية. سنخطرك بأي تغييرات جوهرية عبر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>إشعار داخل التطبيق</li>
              <li>البريد الإلكتروني المسجل</li>
              <li>رسالة نصية (للتغييرات المهمة)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">10. القانون الحاكم</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              هذه السياسة تخضع لقوانين المملكة العربية السعودية وأنظمة حماية البيانات الشخصية المعمول بها، بما في ذلك اللوائح المتعلقة بقطاع الضيافة والفنادق.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mt-6">
            <h3 className="text-gray-800 mb-3">📧 للتواصل بخصوص الخصوصية</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <strong>البريد الإلكتروني:</strong>{' '}
                <a href="mailto:privacy@hoteleloud.shop" className="text-blue-600 hover:text-blue-700 underline">
                  privacy@hoteleloud.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الهاتف:</strong>{' '}
                <a href="tel:+966555123456" className="text-blue-600 hover:text-blue-700">
                  +966 555 123 456
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الموقع الإلكتروني:</strong>{' '}
                <a href="http://hoteleloud.shop" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline">
                  http://hoteleloud.shop
                </a>
              </p>
              <p className="text-gray-700 mt-3">
                <strong>سياسة الخصوصية متاحة دائماً على:</strong>{' '}
                <a href="http://hoteleloud.shop/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline">
                  http://hoteleloud.shop/privacy
                </a>
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              ✨ <strong>ملاحظة مهمة:</strong> نلتزم بتقديم أعلى معايير الخدمة والضيافة. جميع معلومات نزلائنا محمية بأنظمة أمان متقدمة ونطبق أفضل الممارسات العالمية في قطاع الفنادق.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
