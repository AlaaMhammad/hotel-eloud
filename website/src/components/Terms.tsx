interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>آخر تحديث:</strong> 19 يناير 2026
            </p>
            <p className="text-sm text-blue-800 mt-2">
              مرحباً بك في تطبيق hotel Eloud لحجز الفنادق. باستخدامك للتطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدامك لتطبيق hotel Eloud، سواء كزائر أو مستخدم مسجل، فإنك توافق على الالتزام بهذه الشروط والأحكام وسياسة الخصوصية الخاصة بنا. إذا لم توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. وصف الخدمات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              hotel Eloud منصة تقنية توفر خدمات حجز الفنادق في مختلف المدن في المملكة العربية السعودية. نحن نقدم:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>غرفة قياسية:</strong> غرفة مريحة بمرافق أساسية وأسعار اقتصادية</li>
              <li><strong>غرفة ديلوكس:</strong> غرفة فاخرة مع إطلالات مميزة ومساحة أكبر</li>
              <li><strong>جناح فاخر:</strong> جناح واسع مع غرفة معيشة منفصلة ومرافق متميزة</li>
              <li><strong>جناح VIP:</strong> تجربة فندقية فاخرة من الدرجة الأولى مع خدمات حصرية</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              <strong>ملاحظة مهمة:</strong> نحن منصة حجز تربط بين النزلاء والفنادق المعتمدة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. التسجيل والحساب</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. متطلبات التسجيل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يجب أن تكون بعمر 18 عاماً أو أكثر</li>
                <li>تقديم معلومات دقيقة وكاملة وحديثة</li>
                <li>امتلاك عنوان بريد إلكتروني ورقم جوال صالحين</li>
                <li>الموافقة على سياسة الخصوصية وشروط الاستخدام</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية الحساب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور</li>
                <li>أنت مسؤول عن جميع الأنشطة التي تحدث في حسابك</li>
                <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به</li>
                <li>لا يجوز نقل أو بيع حسابك لآخرين</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. الحجوزات</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. إجراء الحجز:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>اختر نوع الغرفة وتاريخ الوصول والمغادرة</li>
                <li>قدم معلومات دقيقة عن عدد النزلاء</li>
                <li>حدد المدينة والفندق المطلوب</li>
                <li>وفر معلومات النزلاء الكاملة (الأسماء، الهواتف)</li>
                <li>راجع الأسعار والضرائب قبل التأكيد</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. الإلغاء والتعديل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يمكن إلغاء الحجز مجاناً قبل 24 ساعة من الوصول</li>
                <li>الإلغاء خلال 24 ساعة يخضع لرسوم 50% من قيمة الحجز</li>
                <li>عدم الحضور يؤدي لخصم كامل قيمة الحجز</li>
                <li>تعديل الحجز متاح حسب توفر الغرف</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. الأسعار والدفع</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>جميع الأسعار المعروضة <strong>شاملة ضريبة القيمة المضافة (15%)</strong></li>
                <li>الدفع حالياً <strong>نقداً فقط</strong> عند الوصول للفندق</li>
                <li>نحتفظ بالحق في تغيير الأسعار في أي وقت</li>
                <li>الأسعار قد تختلف حسب الموسم والعروض الخاصة</li>
                <li>قد تُطبق رسوم إضافية للخدمات الإضافية</li>
                <li>المبالغ المدفوعة غير قابلة للاسترداد إلا في حالات معينة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. سياسة الفندق</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. قواعد الإقامة:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>تسجيل الوصول من 2:00 ظهراً، تسجيل المغادرة حتى 12:00 ظهراً</li>
                <li>يجب إبراز الهوية الوطنية أو جواز السفر عند الوصول</li>
                <li>الالتزام بقواعد الفندق وتعليمات السلامة</li>
                <li>عدم التدخين في الأماكن المحظورة</li>
                <li>احترام النزلاء الآخرين وعدم إزعاجهم</li>
                <li>الحفاظ على ممتلكات الفندق</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. المحظورات:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>إدخال الحيوانات الأليفة (إلا الفنادق المصرح بها)</li>
                <li>إقامة حفلات أو تجمعات صاخبة</li>
                <li>استضافة ضيوف غير مسجلين في الحجز</li>
                <li>أي أنشطة غير قانونية أو غير أخلاقية</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. المسؤولية والتأمين</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. مسؤولية الفندق:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>توفير غرفة نظيفة ومريحة حسب المواصفات المحجوزة</li>
                <li>خدمة عملاء على مدار الساعة</li>
                <li>أنظمة أمان وسلامة متطورة</li>
                <li>خدمات الطوارئ والإسعافات الأولية</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية النزيل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>الحفاظ على ممتلكاتك الشخصية</li>
                <li>الإبلاغ عن أي أضرار أو مشاكل فوراً</li>
                <li>دفع تكاليف أي أضرار تسببت بها</li>
                <li>الالتزام بسياسات وقواعد الفندق</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">8. الخدمات الإضافية</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نوفر خدمات إضافية قد تكون مدفوعة:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>خدمة الغرف على مدار الساعة</li>
              <li>خدمة النقل من وإلى المطار</li>
              <li>خدمة غسيل وكي الملابس</li>
              <li>الإفطار، الغداء، أو العشاء</li>
              <li>استخدام مرافق السبا واللياقة البدنية</li>
              <li>خدمات الإنترنت عالي السرعة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">9. القانون الحاكم</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              هذه الشروط تخضع لقوانين المملكة العربية السعودية وأنظمة قطاع الضيافة والفنادق المعمول بها. أي نزاع ينشأ عن استخدام التطبيق يخضع لاختصاص المحاكم السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">10. تعديل الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم نشر النسخة المحدثة في التطبيق مع تاريخ التحديث. استمرارك في استخدام التطبيق بعد التعديلات يعني موافقتك على الشروط الجديدة.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mt-6">
            <h3 className="text-gray-800 mb-3">📧 للاستفسارات أو الشكاوى</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <strong>البريد الإلكتروني:</strong>{' '}
                <a href="mailto:support@hoteleloud.shop" className="text-blue-600 hover:text-blue-700 underline">
                  support@hoteleloud.shop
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
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              ✨ <strong>ملاحظة:</strong> نلتزم بتقديم أفضل تجربة فندقية ممكنة. سعادتك وراحتك هي أولويتنا القصوى.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
