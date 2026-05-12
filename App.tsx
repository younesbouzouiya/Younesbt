import { useState, useEffect, useRef } from "react";

interface Story {
  id: number;
  title: string;
  author: string;
  icon: string;
  color: string;
  summary: string;
  artistic: string[];
  themes: string[];
}

const stories: Story[] = [
  {
    id: 1,
    title: "حكاية الباب",
    author: "عز الدين المدني",
    icon: "🚪",
    color: "from-amber-500 to-orange-600",
    summary:
      "تدور أحداث الأقصوصة حول سجين يقضي سنوات طويلة وهو يحاول فتح باب زنزانته بدفعه، دون أن ينجح في ذلك. وبعد معاناة طويلة، يكتشف أن الباب يُفتح بالسحب لا بالدفع، فيدرك أنه أضاع عمره بسبب خطأ بسيط في طريقة التفكير.",
    artistic: [
      "بناء سردي بسيط يركّز على حدث واحد يتطوّر نحو نهاية مفارقة",
      "اقتصار الشخصيات على شخصية السجين، مما يجعل الاهتمام موجّهًا نحو حالته النفسية والفكرية",
      "توظيف المكان (الزنزانة) كرمز للقيد والعجز",
      "الرمز في الباب الذي يتجاوز معناه الحرفي ليشير إلى العوائق الذهنية",
    ],
    themes: [
      "الحرية والسعي إليها",
      "أهمية التفكير السليم في مواجهة المشكلات",
      "التمسك بطريقة واحدة في التفكير قد يؤدي إلى الفشل",
      "صراع الإنسان مع ذاته",
    ],
  },
  {
    id: 2,
    title: "الكراسي المقلوبة",
    author: "رضوان الكوني",
    icon: "🪑",
    color: "from-emerald-500 to-teal-600",
    summary:
      "تنطلق الأقصوصة من مشهد مقهى بكراسٍ مقلوبة يوحي بالفراغ، ثم تنتقل إلى مشهد أطفال يلعبون لعبة الكراسي، حيث يتنافسون على الجلوس، ومن يجلس يصبح السيد. غير أن هذا الوضع لا يدوم، إذ ينتهي بسقوط الكرسي وسقوط السيد.",
    artistic: [
      "بنية تقوم على الانتقال من مشهد ساكن إلى مشهد حركي",
      "الشخصيات جماعية ترمز إلى المجتمع",
      "الرمز في الكرسي الذي يدل على السلطة والنفوذ",
      "توظيف المقابلة بين الثبات الظاهري والانهيار المفاجئ",
    ],
    themes: [
      "الصراع حول السلطة والسعي إلى السيطرة",
      "ظاهرة التملّق والانتهازية",
      "السلطة التي تقوم على الصراع أو الحظ تكون مؤقتة",
      "نقد غير مباشر للواقع الاجتماعي والسياسي",
    ],
  },
  {
    id: 3,
    title: "الأرض المستحيلة",
    author: "إيميلي نصر الله",
    icon: "🌍",
    color: "from-violet-500 to-purple-600",
    summary:
      "تسترجع الساردة قصة حب قديمة لم تكتمل بسبب الظروف الاجتماعية، حيث حالت التقاليد دون استمرار العلاقة. ورغم مرور الزمن، تبقى الذكريات حيّة، ويظلّ الحب حاضرًا في وجدانها كحلم لا يمكن تحقيقه.",
    artistic: [
      "أسلوب الاسترجاع حيث يعود السرد إلى الماضي لاستحضار التجربة",
      "استعمال ضمير المتكلم مما يمنح النص طابعًا ذاتيًا",
      "تداخل الزمن بين الماضي والحاضر",
      "الصبغة العاطفية والتصويرية في اللغة",
    ],
    themes: [
      "الحب المستحيل",
      "تأثير المجتمع في مصير الأفراد",
      "الحنين إلى الماضي وقوة الذاكرة",
      "الصراع بين الرغبة الشخصية والقيود الاجتماعية",
    ],
  },
  {
    id: 4,
    title: "نبّوت الخفير",
    author: "محمود تيمور",
    icon: "🪵",
    color: "from-rose-500 to-red-600",
    summary:
      "تتمحور الأقصوصة حول خفير وعصاه (النبّوت)، التي تتحول إلى رمز لسلطته ونفوذه، حيث تمنحه القدرة على فرض السيطرة على الآخرين.",
    artistic: [
      "التركيز على الشيء بوصفه عنصرًا أساسيًا في السرد",
      "الاعتماد على الوصف لإبراز الدلالة الرمزية",
      "الشخصيات محدودة والأحداث قليلة",
      "الإيجاز مع التركيز على المعنى",
    ],
    themes: [
      "السلطة والنفوذ",
      "كيف يمكن لشيء بسيط أن يكتسب قيمة رمزية كبيرة",
      "علاقة الإنسان بالأشياء",
      "السلطة قد تقوم على المظاهر أكثر من الجوهر",
    ],
  },
];

function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center overflow-hidden transition-all duration-1000 ${visible ? "opacity-100" : "opacity-0"}`}
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-400 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-500 rounded-full blur-[120px] animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-emerald-400 rounded-full blur-[120px] animate-pulse delay-500" />
        </div>
        {/* Floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-bounce"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div
          className={`transition-all duration-1000 delay-300 ${visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="text-7xl mb-8 animate-bounce" style={{ animationDuration: "3s" }}>
            📚
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            محور{" "}
            <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
              الأقصوصة
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-4 font-light">
            دراسة أدبية في فن القصة القصيرة
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-violet-500 mx-auto rounded-full mb-8" />
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            تُعدّ الأقصوصة جنسًا أدبيًا حديثًا يقوم على الإيجاز والكثافة، إذ يقدّم أحداثًا
            محدودة وشخصيات قليلة، لكنه يعبّر عن قضايا إنسانية واجتماعية عميقة بأسلوب رمزي
            ودلالي.
          </p>
        </div>

        <div
          className={`mt-12 transition-all duration-1000 delay-700 ${visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <a
            href="#stories"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300 hover:scale-105"
          >
            <span>استكشف الأقصوصات</span>
            <svg className="w-5 h-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

function StoryCard({ story, index }: { story: Story; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div
        className={`group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-black/20 hover:-translate-y-2`}
      >
        {/* Card Header */}
        <div className={`bg-gradient-to-r ${story.color} p-8 relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute top-4 left-4 text-6xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-110 transform">
            {story.icon}
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-3">
              <span className="text-4xl">{story.icon}</span>
              <div>
                <span className="text-white/60 text-sm font-medium">أقصوصة {story.id}</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">{story.title}</h3>
              </div>
            </div>
            <p className="text-white/80 text-lg">{story.author}</p>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-8">
          {/* Summary */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <span className="text-amber-400 text-sm">📝</span>
              </div>
              <h4 className="text-lg font-bold text-white">ملخص الأقصوصة</h4>
            </div>
            <p className="text-slate-300 leading-relaxed text-base pr-2">{story.summary}</p>
          </div>

          {/* Expandable sections */}
          <div className="space-y-4">
            {/* Artistic Aspects */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between group/btn"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/30 to-cyan-500/30 flex items-center justify-center">
                    <span className="text-xl">🎨</span>
                  </div>
                  <h4 className="text-lg font-bold text-white">الجوانب الفنية</h4>
                </div>
                <svg
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ${isExpanded ? "max-h-96 mt-4 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <ul className="space-y-3">
                  {story.artistic.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 shrink-0" />
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Themes */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between group/btn"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500/30 to-pink-500/30 flex items-center justify-center">
                    <span className="text-xl">💡</span>
                  </div>
                  <h4 className="text-lg font-bold text-white">المضامين</h4>
                </div>
                <svg
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ${isExpanded ? "max-h-96 mt-4 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <ul className="space-y-3">
                  {story.themes.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 shrink-0" />
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConclusionSection() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`relative py-24 px-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-rose-500/10 backdrop-blur-xl border border-white/10 rounded-3xl p-12 text-center">
          <div className="absolute top-6 left-6 text-5xl opacity-30">🔥</div>
          <div className="absolute bottom-6 right-6 text-5xl opacity-30">✨</div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">خاتمة</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-rose-500 mx-auto rounded-full mb-8" />

          <p className="text-xl text-slate-300 leading-loose mb-8 max-w-3xl mx-auto">
            تكشف هذه الأقصوصات عن خصائص هذا الفن الأدبي، حيث تقوم على الإيجاز والكثافة
            والاعتماد على الرمز للتعبير عن قضايا إنسانية واجتماعية. كما تتميّز بنهايات
            مفارقة تدعو القارئ إلى التفكير، مما يجعل الأقصوصة نصًا بسيطًا في شكله، عميقًا
            في دلالته.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { icon: "📝", label: "الإيجاز", desc: "نص مكثّف وموجز" },
              { icon: "🎯", label: "الكثافة", desc: "معانٍ عميقة في كلمات قليلة" },
              { icon: "🔑", label: "الرمزية", desc: "دلالات متعددة المستويات" },
              { icon: "🎭", label: "المفارقة", desc: "نهايات غير متوقعة" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/5 rounded-2xl p-5 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="text-white font-bold mb-1">{item.label}</h4>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-slate-900/90 backdrop-blur-xl shadow-lg shadow-black/20 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📚</span>
          <span className="text-white font-bold text-lg">محور الأقصوصة</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#intro" className="text-slate-300 hover:text-white transition-colors duration-300 text-sm font-medium">
            التمهيد
          </a>
          <a href="#stories" className="text-slate-300 hover:text-white transition-colors duration-300 text-sm font-medium">
            الأقصوصات
          </a>
          <a href="#conclusion" className="text-slate-300 hover:text-white transition-colors duration-300 text-sm font-medium">
            الخاتمة
          </a>
        </div>
      </div>
    </nav>
  );
}

export function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans" dir="rtl" lang="ar">
      {/* Google Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap"
        rel="stylesheet"
      />

      <Navbar />

      <HeroSection />

      {/* Introduction Section */}
      <section id="intro" className="py-24 px-6 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-6 py-2 mb-8">
            <span className="text-amber-400 text-sm font-semibold">🔰 تمهيد</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-relaxed">
            ما هي{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              الأقصوصة
            </span>
            ؟
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-orange-400 mx-auto rounded-full mb-8" />
          <p className="text-xl text-slate-300 leading-loose max-w-3xl mx-auto">
            تُعدّ الأقصوصة جنسًا أدبيًا حديثًا يقوم على الإيجاز والكثافة، إذ يقدّم أحداثًا
            محدودة وشخصيات قليلة، لكنه يعبّر عن قضايا إنسانية واجتماعية عميقة بأسلوب رمزي
            ودلالي. وتعتمد الأقصوصة غالبًا على المفارقة والنهاية غير المتوقعة لإثارة تفكير
            القارئ.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {[
              {
                icon: "✨",
                title: "الإيجاز",
                desc: "أحداث محدودة وشخصيات قليلة",
                gradient: "from-amber-500/20 to-orange-500/20",
                border: "border-amber-500/20",
              },
              {
                icon: "🎭",
                title: "الرمزية",
                desc: "أسلوب رمزي ودلالي عميق",
                gradient: "from-violet-500/20 to-purple-500/20",
                border: "border-violet-500/20",
              },
              {
                icon: "🔄",
                title: "المفارقة",
                desc: "نهايات غير متوقعة تثير التفكير",
                gradient: "from-emerald-500/20 to-teal-500/20",
                border: "border-emerald-500/20",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`bg-gradient-to-br ${feature.gradient} border ${feature.border} rounded-2xl p-8 hover:-translate-y-2 transition-all duration-300`}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Section */}
      <section id="stories" className="py-24 px-6 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-6 py-2 mb-6">
              <span className="text-violet-400 text-sm font-semibold">📘 الأقصوصات</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              دراسة{" "}
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                الأقصوصات
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              أربع أقصوصات متميزة تُجسّد خصائص هذا الفن الأدبي بأساليب مختلفة ورؤى متنوعة
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {stories.map((story, index) => (
              <StoryCard key={story.id} story={story} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Conclusion Section */}
      <div id="conclusion">
        <ConclusionSection />
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-white/5 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-4xl mb-4">📚</div>
          <h3 className="text-xl font-bold text-white mb-2">محور الأقصوصة</h3>
          <p className="text-slate-500 mb-6">دراسة أدبية في فن القصة القصيرة</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-violet-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 text-sm">
            نص بسيط في شكله، عميق في دلالته
          </p>
        </div>
      </footer>
    </div>
  );
}
