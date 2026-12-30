/* ==========================================================================
   السويدية للأعمال الكهروميكانيكية (SEMW) — Interactive Logic
   ========================================================================== */

(function () {
  "use strict";

  const SERVICES_DATA = {
    gen_install: {
      num: "01",
      en: "Generator Sets Installation & Commissioning",
      title: "توريد وتركيب وتشغيل وحدات توليد الكهرباء",
      desc:
        "تنفيذ متكامل لغرف ومحطات المولدات الكهربائية سواء بكابينة كاتمة للصوت (Soundproof Canopy) أو وحدات مفتوحة بدون كابينة (Open-Frame) بجميع القدرات، شامل القواعد الميكانيكية والعادم والوقود والتزامن واختبارات التحميل.",
      gallery: [
        {
          image: "assets/gen-silent.jpg",
          label: "مولد كاتم صوت",
          en: "Silent Canopy Generator",
          alt: "مولد كهرباء ديزل بكابينة كاتمة للصوت مثبت على قاعدة خرسانية"
        },
        {
          image: "assets/gen-open.jpg",
          label: "مولد بدون كابينة",
          en: "Open-Frame Generator",
          alt: "مجموعة مولدات كهرباء ديزل مفتوحة بدون كابينة كاتمة للصوت"
        }
      ],
      standards: ["ISO 8528", "NFPA 110", "IEC 60034"],
      scope: [
        "تركيب وتثبيت المولدات على قواعد مانعة للاهتزاز",
        "تنفيذ شبكات العادم والعزل الحراري وكواتم الصوت",
        "تمديدات خزانات الوقود اليومية والرئيسية والتهوية",
        "ربط الكابلات الرئيسية مع لوحات التحويل ATS",
        "تزامن وتشغيل أكثر من مولد على التوازي (Sync)",
        "اختبارات التشغيل والتحميل الفعلي (Load Bank Test)"
      ],
      ctaScope: "gen_install"
    },
    gen_maint: {
      num: "02",
      en: "Preventive & Emergency Generator Maintenance",
      title: "برامج الصيانة الوقائية والطوارئ للمولدات",
      desc:
        "عقود صيانة وقائية وزيارات دورية مجدولة حسب ساعات التشغيل لضمان جاهزية المولد للعمل فور انقطاع التيار، مع تشخيص إلكتروني دقيق للأعطال وفرق طوارئ مجهزة للاستجابة السريعة.",
      gallery: [
        {
          image: "assets/gen-open.jpg",
          label: "فحص وصيانة المولدات",
          en: "Open-Frame PM Inspection",
          alt: "مولدات كهرباء ديزل جاهزة للفحص والصيانة الوقائية"
        },
        {
          image: "assets/part-filter.jpg",
          label: "تغيير الفلاتر والزيوت",
          en: "Oil & Fuel Filter Service",
          alt: "فلتر زيت محرك ديزل أصلي جاهز للاستبدال في الصيانة الدورية"
        }
      ],
      standards: ["PM Schedule", "Load Test", "24/7 SLA"],
      scope: [
        "تغيير الزيوت والفلاتر (زيت / سولار / هواء / مياه)",
        "فحص واختبار البطاريات ودوائر الشحن والتشغيل",
        "فحص الرادياتير وسائل التبريد والسيور والخراطيم",
        "اختبار وحدات التحكم (DeepSea / ComAp) والحمايات",
        "فحص ملفات الدينامو ومنظم الجهد (AVR)",
        "تقارير فنية مفصلة بعد كل زيارة مع خطة استباقية"
      ],
      ctaScope: "gen_maint"
    },
    gen_overhaul: {
      num: "03",
      en: "Top & Major Mechanical Overhauls",
      title: "العمرات الميكانيكية للمولدات الكهربائية",
      desc:
        "تنفيذ العمرات الميكانيكية الجزئية والكاملة (Top & Major Overhaul) لمحركات المولدات الكهربائية بجميع ماركاتها العالمية، مع فحص القياسات الدقيقة، الخراطة، استبدال البساتم والرشاشات الأصلية، والاختبار تحت الحمل.",
      gallery: [
        {
          image: "assets/part-piston.jpg",
          label: "بساتم المحركات",
          en: "Diesel Engine Piston",
          alt: "بستم محرك ديزل معدني دقيق للعمرات الميكانيكية",
          contain: true
        },
        {
          image: "assets/part-injector.jpg",
          label: "رشاشات السولار",
          en: "Diesel Fuel Injector",
          alt: "رشاش سولار أصلي لمحركات الديزل والمولدات الكهربائية"
        }
      ],
      standards: ["OEM Specs", "Torque Check", "Load Bank"],
      scope: [
        "العمرة الجزئية العلوية (Top Overhaul) وفحص وش السلندر",
        "العمرة الكاملة (Major Overhaul) للمحرك من الأساس",
        "فحص وتغيير البساتم والشنابر والسبائك والقمصان",
        "إصلاح ومعايرة طلمبات الجاز والرشاشات والتيربو",
        "اختبار ضغط المكبس وضبط خلوص الصبابات بدقة",
        "تشغيل تجريبي واختبار أداء تحت الحمل مع ضمان مكتوب"
      ],
      ctaScope: "gen_overhaul"
    },
    spare_parts: {
      num: "04",
      en: "Genuine Generator Spare Parts",
      title: "توريد قطع الغيار الأصلية للمولدات الكهربائية",
      desc:
        "توفير وتوريد قطع الغيار الميكانيكية والكهربائية الأصلية والمعتمدة — بساتم، رشاشات سولار، فلاتر زيت ووقود وهواء، وقواطع ومكونات كهربائية — لأشهر ماركات المولدات العالمية.",
      gallery: [
        {
          image: "assets/part-piston.jpg",
          label: "بساتم وشنابر",
          en: "Pistons & Rings",
          alt: "بستم محرك ديزل أصلي لعمرات المولدات الكهربائية",
          contain: true
        },
        {
          image: "assets/part-injector.jpg",
          label: "رشاشات سولار",
          en: "Fuel Injectors",
          alt: "رشاش سولار أصلي لمحركات الديزل"
        },
        {
          image: "assets/part-filter.jpg",
          label: "فلاتر أصلية",
          en: "Oil & Fuel Filters",
          alt: "فلتر زيت محرك أصلي بعلبته"
        },
        {
          image: "assets/part-breakers.jpg",
          label: "مكونات كهربائية",
          en: "MCB & Electrical Parts",
          alt: "قواطع كهربائية ومكونات لوحات تحكم وتوزيع على DIN rail"
        }
      ],
      standards: ["OEM Parts", "Warranty", "Fast Supply"],
      scope: [
        "فلاتر أصلية (زيت، وقود، هواء، فلاتر مياه)",
        "بساتم وشنابر وسبائك ورشاشات سولار وأطقم جوانات",
        "قواطع كهربائية ومنظمات الجهد (AVR) وكروت التحكم",
        "مستشعرات الحرارة والضغط والسرعة وActuators",
        "طلمبات المياه والوقود والسيور ومراوح التبريد",
        "بادئات الحركة (مارش) وديناموهات الشحن والبطاريات"
      ],
      ctaScope: "spare_parts"
    },
    lv_panels: {
      num: "05",
      en: "Low Voltage Switchgear & Panel Applications",
      title: "تطبيقات وتصميم وصيانة لوحات الجهد المنخفض",
      desc:
        "تصميم هندسي وتجميع وتركيب وصيانة جميع أنواع لوحات الجهد المنخفض: التوزيع الرئيسية MDB، التحويل التلقائي ATS، تحسين معامل القدرة PFC (باور فاكتور)، ولوحات التوازي والتزامن Sync وفق معايير IEC.",
      gallery: [
        {
          image: "assets/electrical.jpg",
          label: "لوحات MDB",
          en: "Main Distribution Board",
          alt: "غرفة لوحات توزيع كهربائية رئيسية وقضبان نحاسية وحوامل كابلات"
        },
        {
          image: "assets/panel-ats.jpg",
          label: "لوحة ATS",
          en: "Automatic Transfer Switch",
          alt: "لوحة تحويل تلقائي ATS بين الكهرباء العمومية والمولد"
        },
        {
          image: "assets/panel-pfc.jpg",
          label: "باور فاكتور PFC",
          en: "Capacitor Bank Panel",
          alt: "لوحة تحسين معامل القدرة باور فاكتور بمكثفات ومفاعلات وقضبان نحاسية"
        },
        {
          image: "assets/panel-sync.jpg",
          label: "لوحات التوازي Sync",
          en: "Synchronization Switchgear",
          alt: "ورشة تجميع واختبار لوحات الجهد المنخفض والتوازي والتزامن"
        }
      ],
      standards: ["IEC 61439", "IEC 60364", "IP54 / IP65"],
      scope: [
        'لوحات التوزيع الرئيسية والفرعية <span class="ltr-inline">(MDB / SMDB / DB)</span>',
        'لوحات التحويل التلقائي بين الكهرباء والمولد <span class="ltr-inline">(ATS)</span>',
        'لوحات التزامن والربط بين المولدات <span class="ltr-inline">(Synchronization)</span>',
        'لوحات تحسين معامل القدرة <span class="ltr-inline">(PFC / Capacitor Banks)</span>',
        "أعمال الصيانة والشد والفحص الحراري للقضبان النحاسية",
        'إعداد المخططات الكهربائية <span class="ltr-inline">(SLD &amp; Panel Schedules)</span>'
      ],
      ctaScope: "lv_panels"
    },
    fire_wet: {
      num: "06",
      en: "Wet Fire Fighting Systems",
      title: "أعمال مكافحة الحريق بالأنظمة المائية",
      desc:
        "تصميم وتوريد وتركيب واختبار وصيانة شبكات مكافحة الحريق المائية المعتمدة للمصانع والمخازن والمباني الإدارية والتجارية، بدءاً من غرف مضخات الحريق وشبكات الرشاشات التلقائية وحتى صناديق الحريق والاختبار الهيدروستاتيكي.",
      image: "assets/fire.jpg",
      imageAlt: "غرفة مضخات مكافحة حريق مائية بمواسير حمراء وعدادات ضغط وصمامات معتمدة",
      standards: ["NFPA 13", "NFPA 14", "NFPA 20", "UL / FM"],
      scope: [
        'غرف مضخات الحريق <span class="ltr-inline">(Electric / Diesel / Jockey)</span>',
        'شبكات الرشاشات التلقائية المائية <span class="ltr-inline">(Wet Sprinklers)</span>',
        'صناديق وخراطيم الحريق وعساكر الإطفاء <span class="ltr-inline">(FHC &amp; Hydrants)</span>',
        "تمديدات المواسير السوداء والمجلفنة ووصلات المحابس المعتمدة",
        "اختبارات الضغط الهيدروستاتيكي والتشغيل التجريبي والتسليم",
        "برامج الصيانة الدورية لفحص المضخات والشبكات والصمامات"
      ],
      ctaScope: "fire_wet"
    }
  };

  const PROJECTS_DATA = [
    {
      id: "proj-1",
      category: "lv",
      categoryLabel: "لوحات الجهد المنخفض",
      title: "تصميم وتركيب لوحات التوزيع الرئيسية MDB — منشأة صناعية",
      location: "القطاع الصناعي",
      excerpt: "تصميم وتجميع وتركيب لوحات جهد منخفض رئيسية وفرعية مع قضبان نحاسية معزولة ومسارات كابلات منظمة.",
      spec: "IEC 61439",
      year: "2026",
      scopeLabel: "توزيع قوى وتيار منخفض",
      image: "assets/electrical.jpg",
      imageAlt: "غرفة لوحات توزيع كهربائية رئيسية وقضبان نحاسية وحوامل كابلات منظمة",
      description:
        "نموذج لأعمال تصميم وتنفيذ لوحات الجهد المنخفض التي تقدمها السويدية للأعمال الكهروميكانيكية، وتشمل الحسابات الكهربائية واختيار القواطع الرئيسية والفرعية وتنفيذ القضبان النحاسية وفق أعلى معايير الأمان وسهولة الصيانة.",
      scope: [
        "لوحات توزيع رئيسية MDB ولوحات فرعية SMDB",
        "قضبان نحاسية معزولة ومسارات كابلات علوية",
        "مراجعة معامل القدرة وحماية القواطع ضد القصر",
        "اختبارات العزل والاستمرارية والتسليم النهائي"
      ]
    },
    {
      id: "proj-2",
      category: "generators",
      categoryLabel: "وحدات التوليد والعمرات",
      title: "توريد وتركيب مولد كهرباء كاتم صوت بكابينة عازلة",
      location: "المشروعات التجارية والصناعية",
      excerpt: "تثبيت مولد ديزل بكابينة كاتمة للصوت على قاعدة خرسانية وربطه بشبكة الكهرباء ولوحة ATS.",
      spec: "ISO 8528 • Silent",
      year: "2026",
      scopeLabel: "مولدات كاتمة للصوت",
      image: "assets/gen-silent.jpg",
      imageAlt: "مولد كهرباء ديزل بكابينة كاتمة للصوت مثبت على قاعدة خرسانية",
      description:
        "حزمة متكاملة لتوريد وتركيب وتشغيل وحدات توليد الكهرباء بكابينة كاتمة للصوت (Soundproof Canopy) للتركيب الخارجي أو القريب من المباني السكنية والإدارية، مع ربط كامل بلوحات التحويل التلقائي ATS.",
      scope: [
        "توريد وتثبيت مولد كاتم صوت بكابينة عازلة",
        "تنفيذ القواعد الخرسانية ومانعات الاهتزاز",
        "ربط الكابلات الرئيسية مع لوحات التحويل ATS",
        "إجراء اختبارات التحميل الكامل قبل التسليم"
      ]
    },
    {
      id: "proj-3",
      category: "generators",
      categoryLabel: "وحدات التوليد والعمرات",
      title: "عمرة ميكانيكية كاملة لمحرك مولد ديزل (Major Overhaul)",
      location: "خدمة ميدانية وورشة متخصصة",
      excerpt: "فك وفحص وتجديد شامل لأجزاء المحرك الميكانيكية واستبدال البساتم والشنابر والرشاشات الأصلية.",
      spec: "OEM Overhaul",
      year: "2026",
      scopeLabel: "عمرة ميكانيكية شاملة",
      image: "assets/part-piston.jpg",
      imageAlt: "بستم محرك ديزل أصلي لعمرات المولدات الكهربائية",
      contain: true,
      description:
        "تنفيذ عمرة ميكانيكية متكاملة لإعادة محرك المولد إلى كفاءته المصنعية، بدءاً من فحص القياسات وتآكل الأجزاء وحتى توريد البساتم والشنابر والرشاشات الأصلية والتشغيل التجريبي تحت الأحمال الفعلية.",
      scope: [
        "تجديد وش السلندر والصمامات ومجموعة الكبس",
        "تغيير البساتم والشنابر والقمصان والسبائك",
        "معايرة طلمبة الوقود والرشاشات والتيربو",
        "تقرير اختبار ضغط وحمل وضمان على الأعمال"
      ]
    },
    {
      id: "proj-4",
      category: "lv",
      categoryLabel: "لوحات الجهد المنخفض",
      title: "لوحة تحسين معامل القدرة باور فاكتور (PFC Capacitor Bank)",
      location: "مصانع ومجمعات تجارية",
      excerpt: "تصميم وتجميع لوحات مكثفات أوتوماتيكية مع قواطع ومفاعلات لرفع كفاءة الشبكة وخفض الفقد والغرامات.",
      spec: "PFC • IEC 61921",
      year: "2026",
      scopeLabel: "لوحات باور فاكتور",
      image: "assets/panel-pfc.jpg",
      imageAlt: "لوحة تحسين معامل القدرة باور فاكتور بمكثفات ومفاعلات وقضبان نحاسية",
      description:
        "تنفيذ لوحات تحسين معامل القدرة (Power Factor Correction) بتحكم أوتوماتيكي ومكثفات ومفاعلات حماية عالية الجودة لخفض القدرة غير الفعالة وتقليل فواتير وغرامات الكهرباء.",
      scope: [
        "حساب سعة بنك المكثفات المطلوب (kVAR) بدقة",
        "تركيب كونتاكتورات مكثفات ومنظم رقمي أوتوماتيكي",
        "تمديد قضبان نحاسية معزولة ومراوح تبريد",
        "فحص حراري وصيانة دورية للوحة والمكثفات"
      ]
    },
    {
      id: "proj-5",
      category: "generators",
      categoryLabel: "وحدات التوليد والعمرات",
      title: "وحدات توليد مفتوحة بدون كابينة وصيانة دورية",
      location: "غرف المولدات بالمصانع والشركات",
      excerpt: "تجهيز وتركيب وصيانة وحدات توليد الكهرباء المفتوحة (Open-Frame) داخل غرف المولدات المجهزة.",
      spec: "Open-Frame • 24/7",
      year: "2026",
      scopeLabel: "مولدات بدون كابينة",
      image: "assets/gen-open.jpg",
      imageAlt: "مجموعة مولدات كهرباء ديزل مفتوحة بدون كابينة كاتمة للصوت",
      description:
        "توريد وتركيب وتشغيل وصيانة مولدات الديزل المفتوحة بدون كابينة (Open-Frame) داخل الغرف المخصصة، مع ضبط التهوية والعادم وبرامج الصيانة الدورية كل 250 / 500 ساعة تشغيل.",
      scope: [
        "تركيب المولدات المفتوحة على شاسيه مانع للاهتزاز",
        "تنفيذ مسارات الهواء الساخن ومداخن العادم المعزولة",
        "صيانة دورية للزيوت والفلاتر والبطاريات",
        "دعم فني فوري وفرق تدخل سريع للطوارئ"
      ]
    },
    {
      id: "proj-6",
      category: "maintenance",
      categoryLabel: "صيانة وقطع غيار",
      title: "توريد رشاشات سولار وفلاتر ومكونات كهربائية أصلية",
      location: "توريد سريع لجميع المحافظات",
      excerpt: "توفير قطع الغيار الميكانيكية والكهربائية الأصلية: رشاشات سولار، بساتم، فلاتر، قواطع، وAVR.",
      spec: "OEM Spare Parts",
      year: "2026",
      scopeLabel: "توريد قطع غيار",
      image: "assets/part-injector.jpg",
      imageAlt: "رشاش سولار أصلي لمحركات الديزل والمولدات الكهربائية",
      description:
        "تأمين كافة احتياجات المولدات الكهربائية من قطع الغيار الميكانيكية والكهربائية الأصلية، مع مطابقة الأرقام التسلسلية للمحرك (Part Numbers) لضمان التوافق الكامل وسرعة التوريد.",
      scope: [
        "رشاشات سولار وطلمبات وقود ومياه أصلية",
        "أطقم فلاتر (زيت / سولار / هواء) وبساتم وشنابر",
        "قواطع كهربائية وكونتاكتورات ومنظمات جهد AVR",
        "كروت تحكم DeepSea وComAp ومستشعرات حرارة وضغط"
      ]
    },
    {
      id: "proj-9",
      category: "lv",
      categoryLabel: "لوحات الجهد المنخفض",
      title: "لوحة التحويل التلقائي ATS والربط مع المولد الاحتياطي",
      location: "مبانٍ إدارية ومستشفيات ومصانع",
      excerpt: "تصميم وتركيب وصيانة لوحات التحويل التلقائي ATS ولوحات التوازي لضمان عدم انقطاع التيار.",
      spec: "ATS • Sync Panel",
      year: "2026",
      scopeLabel: "لوحات ATS وتوازي",
      image: "assets/panel-ats.jpg",
      imageAlt: "لوحة تحويل تلقائي ATS بين مصدر الكهرباء العمومي والمولد الاحتياطي",
      description:
        "تصميم وتنفيذ وصيانة لوحات التحويل التلقائي (Automatic Transfer Switch) ولوحات التوازي والتزامن (Synchronization) بين عدة مولدات لضمان انتقال آمن وسريع للأحمال عند انقطاع الكهرباء العمومية.",
      scope: [
        "لوحات تحويل تلقائي ATS بمختلف الأمبيرات",
        "لوحات توازي وتزامن Sync لتوزيع الأحمال بين المولدات",
        "اختبار دوائر الحماية والإنترلوك الكهربائي والميكانيكي",
        "توريد قواطع ومرحلات ومكونات أصلية للوحات"
      ]
    },
    {
      id: "proj-7",
      category: "fire",
      categoryLabel: "مكافحة الحريق المائي",
      title: "غرفة مضخات الحريق المعتمدة وشبكات التغذية الرئيسية",
      location: "مصانع ومخازن ومبانٍ تجارية",
      excerpt: "توريد وتركيب غرف مضخات الحريق (كهرباء / ديزل / جوكي) مع خطوط السحب والطرد والمحابس والعدادات.",
      spec: "NFPA 20 • UL/FM",
      year: "2026",
      scopeLabel: "غرف مضخات حريق مائية",
      image: "assets/fire.jpg",
      imageAlt: "غرفة مضخات مكافحة حريق مائية حمراء مع عدادات ضغط ومحابس معتمدة",
      description:
        "تنفيذ غرف مضخات الحريق المائية بالكامل وفق اشتراطات NFPA 20، شاملاً المضخة الكهربائية ومضخة الديزل ومضخة الجوكي ولوحات التحكم واختبارات التشغيل والضغط الهيدروستاتيكي.",
      scope: [
        "تركيب مضخات الحريق الكهربائية والديزل والجوكي",
        "تنفيذ الهيدر الرئيسي ووصلات السحب والطرد والمحابس",
        "ربط لوحات تشغيل المضخات وضبط ضغوط البدء والإيقاف",
        "اختبارات الأداء والضغط والتسليم الفني للمنشأة"
      ]
    },
    {
      id: "proj-8",
      category: "fire",
      categoryLabel: "مكافحة الحريق المائي",
      title: "شبكات الرشاشات التلقائية وصناديق الحريق المائية",
      location: "منشآت صناعية ولوجستية وإدارية",
      excerpt: "تمديد واختبار شبكات الرشاشات المائية (Wet Sprinklers) وصناديق وخراطيم الحريق وعساكر الإطفاء الخارجية.",
      spec: "NFPA 13 / 14",
      year: "2026",
      scopeLabel: "شبكات إطفاء مائية",
      techVisual: {
        variant: "fire",
        icon: "droplet",
        label: "أنظمة الإطفاء المائية",
        sub: "Wet Sprinkler & FHC Networks"
      },
      description:
        "تنفيذ شبكات توزيع المياه الخاصة بمكافحة الحريق داخل المنشآت والمخازن بقطر ومسارات مدروسة لضمان التغطية الكاملة وسهولة الصيانة وفق أكواد NFPA 13 وNFPA 14.",
      scope: [
        "توزيع الرشاشات التلقائية ومجموعات التحكم (Zone Control)",
        "توريد وتركيب صناديق الحريق والخراطيم والوصلات السريعة",
        "تركيب عساكر الإطفاء الخارجية ووصلة الدفاع المدني",
        "اختبار الضغط الهيدروستاتيكي وصيانة الصمامات والخطوط"
      ]
    }
  ];

  const CHECKLIST_BY_SCOPE = {
    gen_install: "قدرة المولد المطلوبة (kVA) وموقع التركيب التقريبي وحالة التهوية والوقود.",
    gen_maint: "ماركة المولد، القدرة (kVA)، عدد ساعات التشغيل الحالية، وموعد آخر صيانة.",
    gen_overhaul: "ماركة المحرك ورقمه التسلسلي ووصف العطل أو الأعراض الميكانيكية الحالية.",
    spare_parts: "رقم القطعة (Part Number) أو صورة لوحة بيانات المحرك (Nameplate).",
    lv_panels: "نوع اللوحة المطلوبة (MDB / ATS / Sync / PFC)، الأمبير، أو المخطط الأحادي (SLD).",
    fire_wet: "نوع المنشأة ومساحة الحماية أو مخطط المسقط الأفقي ونوع النظام المطلوب (مضخات، رشاشات، صناديق حريق)."
  };

  function getTechSvg(name) {
    if (name === "gear") {
      return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>';
    }
    if (name === "layers") {
      return '<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>';
    }
    if (name === "droplet") {
      return '<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>';
    }
    return '<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>';
  }

  function renderMediaContent(item) {
    if (item.image) {
      const style = item.contain ? ' style="object-fit:contain;background:#ffffff;"' : "";
      return '<img src="' + item.image + '" alt="' + item.imageAlt + '"' + style + " />";
    }
    const tv = item.techVisual || { variant: "blue", icon: "wrench", label: item.title, sub: "" };
    const cls =
      tv.variant === "amber"
        ? "tech-visual tech-visual--amber"
        : tv.variant === "fire"
          ? "tech-visual tech-visual--fire"
          : "tech-visual";
    return (
      '<div class="' + cls + '">' +
      getTechSvg(tv.icon) +
      '<div class="tech-visual-label">' + tv.label + "</div>" +
      '<div class="tech-visual-sub">' + tv.sub + "</div>" +
      "</div>"
    );
  }

  /* ----------------------------------------------------------------------
     Sticky Header Scroll State & Mobile Navigation
     ---------------------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  window.addEventListener("scroll", function () {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 18);
  }, { passive: true });

  function toggleMobileNav(forceClose) {
    if (!mobileNav || !mobileMenuBtn) return;
    const isOpen = forceClose ? false : !mobileNav.classList.contains("open");
    mobileNav.classList.toggle("open", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", function () {
      toggleMobileNav(false);
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target === mobileNav || e.target.closest("a")) {
        toggleMobileNav(true);
      }
    });
  }

  /* ----------------------------------------------------------------------
     Interactive Service Tabs
     ---------------------------------------------------------------------- */
  const serviceTabs = document.querySelectorAll(".service-tab");
  const servicePanelContainer = document.getElementById("servicePanel");

  function activateServiceTab(key, scrollIntoView) {
    const targetBtn = document.querySelector('.service-tab[data-service="' + key + '"]');
    if (!targetBtn) return;
    serviceTabs.forEach(function (t) {
      t.setAttribute("aria-selected", t === targetBtn ? "true" : "false");
    });
    renderService(key);
    if (scrollIntoView) {
      const sec = document.getElementById("services");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    }
  }

  function renderService(key) {
    const data = SERVICES_DATA[key];
    if (!data || !servicePanelContainer) return;

    const standardsHtml = data.standards
      .map(function (s) {
        return '<span class="std-tag">' + s + "</span>";
      })
      .join("");

    const scopeHtml = data.scope
      .map(function (item) {
        return (
          '<li class="service-scope-item">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
          "<span>" + item + "</span>" +
          "</li>"
        );
      })
      .join("");

    const hasGallery = Array.isArray(data.gallery) && data.gallery.length > 0;
    const firstSlide = hasGallery ? data.gallery[0] : null;
    const mainMediaHtml = hasGallery
      ? '<img id="serviceMainImg" src="' +
        firstSlide.image +
        '" alt="' +
        firstSlide.alt +
        '"' +
        (firstSlide.contain ? ' class="is-contain"' : "") +
        " />"
      : renderMediaContent(data);

    const galleryCaptionHtml = hasGallery
      ? '<div class="service-img-caption" id="serviceImgCaption">' +
        '<span id="serviceCaptionAr">' + firstSlide.label + "</span>" +
        '<span class="service-img-caption-en" id="serviceCaptionEn">' + firstSlide.en + "</span>" +
        "</div>"
      : "";

    const galleryStripHtml =
      hasGallery && data.gallery.length > 1
        ? '<div class="service-gallery-strip" role="group" aria-label="صور توضيحية للخدمة">' +
          data.gallery
            .map(function (slide, idx) {
              return (
                '<button type="button" class="gallery-thumb' +
                (idx === 0 ? " active" : "") +
                '" data-gallery-idx="' +
                idx +
                '" aria-pressed="' +
                (idx === 0 ? "true" : "false") +
                '">' +
                '<img src="' +
                slide.image +
                '" alt="' +
                slide.alt +
                '" class="gallery-thumb-img' +
                (slide.contain ? " is-contain" : "") +
                '" />' +
                '<span class="gallery-thumb-label">' +
                slide.label +
                "</span>" +
                "</button>"
              );
            })
            .join("") +
          "</div>"
        : "";

    servicePanelContainer.innerHTML =
      '<div class="service-media-col">' +
      '<div class="service-panel-media' + (firstSlide && firstSlide.contain ? " is-light-bg" : "") + '" id="serviceMediaFrame">' +
      mainMediaHtml +
      '<div class="service-std-bar">' +
      '<span class="std-label">المعايير المعتمدة:</span>' +
      standardsHtml +
      "</div>" +
      "</div>" +
      galleryCaptionHtml +
      galleryStripHtml +
      "</div>" +
      '<div class="service-panel-body">' +
      '<span class="service-panel-meta">' + data.num + " — " + data.en + "</span>" +
      '<h3 class="service-panel-title">' + data.title + "</h3>" +
      '<p class="service-panel-desc">' + data.desc + "</p>" +
      '<ul class="service-scope-list">' + scopeHtml + "</ul>" +
      '<div class="service-panel-footer">' +
      '<button type="button" class="btn btn-primary" data-prefill-scope="' + data.ctaScope + '">' +
      "اطلب هذه الخدمة الآن" +
      "</button>" +
      '<a href="#projects" class="btn btn-outline-dark">استعرض نماذج الأعمال</a>' +
      "</div>" +
      "</div>";

    servicePanelContainer.classList.remove("service-panel");
    void servicePanelContainer.offsetWidth;
    servicePanelContainer.classList.add("service-panel");

    if (hasGallery && data.gallery.length > 1) {
      const mainImg = document.getElementById("serviceMainImg");
      const mediaFrame = document.getElementById("serviceMediaFrame");
      const capAr = document.getElementById("serviceCaptionAr");
      const capEn = document.getElementById("serviceCaptionEn");
      const thumbs = servicePanelContainer.querySelectorAll(".gallery-thumb");

      thumbs.forEach(function (thumb) {
        thumb.addEventListener("click", function () {
          const idx = parseInt(thumb.getAttribute("data-gallery-idx"), 10);
          const slide = data.gallery[idx];
          if (!slide || !mainImg) return;
          thumbs.forEach(function (t) {
            const active = t === thumb;
            t.classList.toggle("active", active);
            t.setAttribute("aria-pressed", String(active));
          });
          mainImg.src = slide.image;
          mainImg.alt = slide.alt;
          mainImg.classList.toggle("is-contain", Boolean(slide.contain));
          if (mediaFrame) mediaFrame.classList.toggle("is-light-bg", Boolean(slide.contain));
          if (capAr) capAr.textContent = slide.label;
          if (capEn) capEn.textContent = slide.en;
        });
      });
    }

    const prefillBtn = servicePanelContainer.querySelector("[data-prefill-scope]");
    if (prefillBtn) {
      prefillBtn.addEventListener("click", function () {
        const targetScope = prefillBtn.getAttribute("data-prefill-scope");
        const checkbox = document.querySelector('input[name="scopes"][value="' + targetScope + '"]');
        if (checkbox) {
          checkbox.checked = true;
          updateQuoteChecklist();
        }
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  }

  serviceTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateServiceTab(tab.getAttribute("data-service"), false);
    });
  });

  // Division card quick jump buttons
  document.querySelectorAll("[data-jump-service]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateServiceTab(btn.getAttribute("data-jump-service"), true);
    });
  });

  // Preload all service gallery images so tab/thumbnail switching is instant
  Object.keys(SERVICES_DATA).forEach(function (k) {
    const svc = SERVICES_DATA[k];
    if (Array.isArray(svc.gallery)) {
      svc.gallery.forEach(function (slide) {
        if (slide.image) {
          const im = new Image();
          im.src = slide.image;
        }
      });
    } else if (svc.image) {
      const im = new Image();
      im.src = svc.image;
    }
  });

  renderService("gen_install");

  /* ----------------------------------------------------------------------
     Filterable Projects Grid & Modal
     ---------------------------------------------------------------------- */
  const projectsGrid = document.getElementById("projectsGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const modalBackdrop = document.getElementById("projectModal");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  function renderProjects(filter) {
    if (!projectsGrid) return;
    const filtered =
      filter === "all"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter(function (p) {
            return p.category === filter;
          });

    projectsGrid.innerHTML = filtered
      .map(function (proj) {
        return (
          '<article class="project-card" tabindex="0" role="button" data-project-id="' + proj.id + '" aria-label="عرض تفاصيل ' + proj.title + '">' +
          '<div class="project-media">' +
          renderMediaContent(proj) +
          '<span class="project-cat-badge">' + proj.categoryLabel + "</span>" +
          "</div>" +
          '<div class="project-body">' +
          '<span class="project-location">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>' +
          proj.location +
          "</span>" +
          '<h3 class="project-title">' + proj.title + "</h3>" +
          '<p class="project-excerpt">' + proj.excerpt + "</p>" +
          '<div class="project-footer">' +
          '<span class="project-spec tabular" dir="ltr">' + proj.spec + "</span>" +
          '<span class="project-more">' +
          "التفاصيل" +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>' +
          "</span>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    projectsGrid.querySelectorAll(".project-card").forEach(function (card) {
      function openHandler() {
        openProjectModal(card.getAttribute("data-project-id"));
      }
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function openProjectModal(projectId) {
    const proj = PROJECTS_DATA.find(function (p) {
      return p.id === projectId;
    });
    if (!proj || !modalBackdrop || !modalContent) return;

    const scopeHtml = proj.scope
      .map(function (s) {
        return "<li>" + s + "</li>";
      })
      .join("");

    modalContent.innerHTML =
      '<div class="modal-media">' +
      renderMediaContent(proj) +
      "</div>" +
      '<div class="modal-body">' +
      '<div class="modal-meta-row">' +
      '<span class="modal-tag">' + proj.categoryLabel + "</span>" +
      '<span class="modal-tag">' + proj.location + "</span>" +
      "</div>" +
      '<h3 class="modal-title" id="modalTitle">' + proj.title + "</h3>" +
      '<p class="modal-desc">' + proj.description + "</p>" +
      '<div class="modal-specs">' +
      '<div><div class="spec-label">المعيار / النطاق</div><div class="spec-value tabular" dir="ltr" style="text-align:right">' + proj.spec + "</div></div>" +
      '<div><div class="spec-label">نوع الخدمة</div><div class="spec-value">' + proj.scopeLabel + "</div></div>" +
      '<div><div class="spec-label">التحديث</div><div class="spec-value tabular">' + proj.year + "</div></div>" +
      "</div>" +
      '<h4 class="modal-scope-title">نطاق الأعمال الهندسية</h4>' +
      '<ul class="modal-scope-list">' + scopeHtml + "</ul>" +
      '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;">' +
      '<a href="#contact" class="btn btn-primary" id="modalQuoteBtn">اطلب خدمة مماثلة</a>' +
      '<button type="button" class="btn btn-outline-dark" id="modalDismissBtn">إغلاق</button>' +
      "</div>" +
      "</div>";

    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";

    const quoteBtn = document.getElementById("modalQuoteBtn");
    const dismissBtn = document.getElementById("modalDismissBtn");
    if (quoteBtn) quoteBtn.addEventListener("click", closeProjectModal);
    if (dismissBtn) dismissBtn.addEventListener("click", closeProjectModal);
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderProjects(btn.getAttribute("data-filter"));
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (modalBackdrop && modalBackdrop.classList.contains("open")) closeProjectModal();
      if (mobileNav && mobileNav.classList.contains("open")) toggleMobileNav(true);
    }
  });

  renderProjects("all");

  /* ----------------------------------------------------------------------
     Interactive Scope Checklist & Quote Form Validation
     ---------------------------------------------------------------------- */
  const scopeCheckboxes = document.querySelectorAll('input[name="scopes"]');
  const checklistEl = document.getElementById("quoteChecklist");
  const quoteForm = document.getElementById("quoteForm");
  const formFeedback = document.getElementById("formFeedback");

  function updateQuoteChecklist() {
    if (!checklistEl) return;
    const selected = Array.from(scopeCheckboxes)
      .filter(function (c) { return c.checked; })
      .map(function (c) { return c.value; });

    if (selected.length === 0) {
      checklistEl.innerHTML =
        "<li>حدد الخدمة المطلوبة في النموذج لنعرض لك البيانات التي تسرّع التسعير والدعم الفني.</li>" +
        "<li>موقع المولد أو اللوحة ووسيلة التواصل المفضلة.</li>";
      return;
    }

    checklistEl.innerHTML = selected
      .map(function (key) {
        return "<li>" + (CHECKLIST_BY_SCOPE[key] || "") + "</li>";
      })
      .join("");
  }

  scopeCheckboxes.forEach(function (cb) {
    cb.addEventListener("change", updateQuoteChecklist);
  });
  updateQuoteChecklist();

  const WHATSAPP_NUMBER = "201111649654";
  const COMPANY_EMAIL = "swt.es2000@gmail.com";
  const SCOPE_LABELS = {
    gen_install: "تركيب مولدات كهربائية",
    gen_maint: "صيانة مولدات / طوارئ",
    gen_overhaul: "عمرة ميكانيكية للمولد",
    spare_parts: "قطع غيار مولدات",
    lv_panels: "لوحات جهد منخفض",
    fire_wet: "مكافحة الحريق بالأنظمة المائية"
  };

  function copyTextFallback(text, btn) {
    function markCopied() {
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = "تم نسخ نص الطلب";
      setTimeout(function () { btn.textContent = orig; }, 2200);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        legacyCopy(text, markCopied);
      });
    } else {
      legacyCopy(text, markCopied);
    }
  }

  function legacyCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      if (done) done();
    } catch (_err) {
      /* ignore */
    }
    document.body.removeChild(ta);
  }

  if (quoteForm && formFeedback) {
    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const channel =
        e.submitter && e.submitter.getAttribute("data-channel")
          ? e.submitter.getAttribute("data-channel")
          : "whatsapp";

      const fullName = quoteForm.fullName.value.trim();
      const company = quoteForm.company.value.trim();
      const phone = quoteForm.phone.value.trim();
      const equipment = quoteForm.equipment.value.trim();
      const location = quoteForm.location.value.trim();
      const notes = quoteForm.notes.value.trim();
      const selectedScopes = Array.from(scopeCheckboxes)
        .filter(function (c) { return c.checked; })
        .map(function (c) { return SCOPE_LABELS[c.value] || c.value; });

      if (fullName.length < 3) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "يرجى إدخال الاسم الكامل بشكل صحيح (3 أحرف على الأقل).";
        quoteForm.fullName.focus();
        return;
      }

      if (phone.length < 8) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "يرجى إدخال رقم هاتف أو واتساب صحيح للتواصل.";
        quoteForm.phone.focus();
        return;
      }

      if (selectedScopes.length === 0) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "يرجى اختيار خدمة واحدة على الأقل ضمن نطاق الطلب.";
        return;
      }

      const refNum = "SEMW-" + Math.floor(10000 + Math.random() * 89999);
      const lines = [
        "طلب خدمة جديد — السويدية للأعمال الكهروميكانيكية (SEMW)",
        "رقم مرجعي: " + refNum,
        "--------------------",
        "الاسم: " + fullName
      ];
      if (company) lines.push("الشركة / المنشأة: " + company);
      lines.push("الهاتف / واتساب: " + phone);
      lines.push("الخدمات المطلوبة: " + selectedScopes.join("، "));
      if (equipment) lines.push("ماركة / قدرة المولد أو اللوحة: " + equipment);
      if (location) lines.push("المدينة / موقع العمل: " + location);
      if (notes) lines.push("تفاصيل الطلب: " + notes);

      const messageText = lines.join("\n");
      const waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(messageText);
      const emailSubject = "طلب خدمة (" + refNum + ") — " + fullName;
      const mailUrl =
        "mailto:" +
        COMPANY_EMAIL +
        "?subject=" +
        encodeURIComponent(emailSubject) +
        "&body=" +
        encodeURIComponent(messageText);

      const channelNotice =
        channel === "email"
          ? "تم تجهيز رسالة البريد الإلكتروني لإرسالها إلى " + COMPANY_EMAIL + "."
          : "تم تجهيز رسالة واتساب لإرسالها مباشرة إلى 01111649654.";

      formFeedback.className = "form-feedback success";
      formFeedback.innerHTML =
        '<strong>تم تجهيز طلبك بنجاح (رقم مرجعي: <span class="ltr-inline">' + refNum + "</span>)</strong><br>" +
        escapeHtml(channelNotice) +
        " يمكنك أيضاً إعادة الفتح أو نسخ نص الطلب من الأزرار أدناه:" +
        '<div class="feedback-actions">' +
        '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="feedback-action-btn" id="openWaDirectLink">فتح في واتساب (01111649654)</a>' +
        '<a href="' + mailUrl + '" class="feedback-action-btn" id="openMailDirectLink">فتح في البريد الإلكتروني</a>' +
        '<button type="button" class="feedback-action-btn" id="copyRequestBtn">نسخ نص الطلب</button>' +
        "</div>";

      const copyBtn = document.getElementById("copyRequestBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          copyTextFallback(messageText, copyBtn);
        });
      }

      if (channel === "email") {
        window.location.href = mailUrl;
      } else {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* ----------------------------------------------------------------------
     Hide Floating Action Button when Hero / Contact / Footer is in view
     ---------------------------------------------------------------------- */
  const waFab = document.querySelector(".wa-fab");
  const hideTargets = [
    document.querySelector(".hero"),
    document.getElementById("contact"),
    document.querySelector(".site-footer")
  ].filter(Boolean);
  if (waFab && hideTargets.length > 0 && "IntersectionObserver" in window) {
    const visibleSet = new Set();
    const fabIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visibleSet.add(entry.target);
          else visibleSet.delete(entry.target);
        });
        waFab.classList.toggle("wa-fab--hidden", visibleSet.size > 0);
      },
      { threshold: 0.08 }
    );
    hideTargets.forEach(function (t) { fabIo.observe(t); });
  }

  /* ----------------------------------------------------------------------
     Scroll Reveal Observer
     ---------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }
})();
