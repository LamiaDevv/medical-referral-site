import { type ReactNode, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter, Link } from 'wouter';
import {
  ArrowLeft,
  ArrowUpLeft,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock3,
  FileText,
  HeartPulse,
  Menu,
  PhoneCall,
  Search,
  ShieldCheck,
  Stethoscope,
  UserRound,
  X,
} from 'lucide-react';

const queryClient = new QueryClient();

const slides = [
  {
    image: '/hero-consultation.jpg',
    eyebrow: 'رعاية تبدأ بالاستماع',
    title: 'شريكك الطبي\nالأكثر موثوقية',
    description: 'نوفر لك أفضل خيارات الرعاية الصحية',
  },
  {
    image: '/hero-care-team.jpg',
    eyebrow: 'فريقك أقرب مما تتوقع',
    title: 'العناية المناسبة\nفي الوقت المناسب',
    description: 'نربطك بخبرات طبية موثوقة تلائم احتياجاتك',
  },
  {
    image: '/hero-family-care.jpg',
    eyebrow: 'لأن صحتك تهمنا',
    title: 'اطمئن، أنت\nفي أيدٍ أمينة',
    description: 'من أول سؤال حتى أفضل قرار علاجي',
  },
];

const articles = [
  {
    title: 'كيف تحصل على إحالة طبية تناسب حالتك؟',
    category: 'دليل المريض',
    image: '/hero-family-care.jpg',
    date: '١٢ مايو ٢٠٢٤',
    content: [
      {
        heading: 'ابدأ بما تعرفه عن احتياجك',
        body: 'لا يلزم أن تعرف اسم التخصص المناسب قبل أن تبدأ. اكتب باختصار ما الذي تريد مناقشته، وما الأسئلة التي تتمنى أن تجد لها إجابة. وصف احتياجك بوضوح يساعد فريق الرعاية على فهم الخطوة التي تبحث عنها.',
      },
      {
        heading: 'جهّز المعلومات التي قد تفيدك',
        body: 'إذا كان ذلك مناسباً، اجمع قائمة الأدوية الحالية والتقارير أو نتائج الفحوصات ذات الصلة. يمكنك أيضاً تدوين تاريخ بداية الأعراض وما يزيدها أو يخففها. شارك المعلومات الصحية عبر قناة مناسبة وآمنة فقط، واكتفِ بما يلزم لطلب المساعدة.',
      },
      {
        heading: 'ناقش الخطوة التالية مع مختص',
        body: 'يمكن لفريق الإحالة مساعدتك في استكشاف التخصصات المتاحة، لكن تحديد التشخيص أو العلاج يكون بالتعاون مع مقدم رعاية صحية مؤهل. إذا كانت الحالة طارئة، تواصل مع خدمات الطوارئ المحلية فوراً ولا تنتظر الرد على طلب إحالة.',
      },
    ],
  },
  {
    title: 'دور التكنولوجيا في تحسين خدمات الإحالة الطبية',
    category: 'صحة رقمية',
    image: '/hero-care-team.jpg',
    date: '٠٨ مايو ٢٠٢٤',
    content: [
      {
        heading: 'تنظيم أوضح للمعلومات',
        body: 'تساعد الأدوات الرقمية على ترتيب الطلبات والمواعيد والمعلومات التي يحتاجها المريض قبل التواصل مع مقدم الرعاية. عندما تكون المعلومات منظمة، يصبح من الأسهل طرح الأسئلة ومتابعة ما تم الاتفاق عليه.',
      },
      {
        heading: 'الخصوصية جزء من الرعاية',
        body: 'المعلومات الصحية خاصة. قبل إرسال تقرير أو تفاصيل شخصية، تحقق من الجهة التي ستستقبلها ومن طريقة حفظها واستخدامها. لا تشارك إلا ما يلزم، واستخدم القنوات الآمنة المعتمدة لدى مقدم الخدمة.',
      },
      {
        heading: 'التقنية تساند ولا تستبدل المختص',
        body: 'يمكن للأدوات الرقمية أن تسهّل الوصول إلى المعلومات وتنظيم التواصل، لكنها لا تشخّص الحالة ولا تحل محل التقييم الطبي. ناقش الخيارات والقرارات الصحية مع طبيب أو مختص مرخّص.',
      },
    ],
  },
  {
    title: 'كيف تختار التخصص الطبي المناسب لحالتك؟',
    category: 'نصيحة طبية',
    image: '/hero-consultation.jpg',
    date: '٠٢ مايو ٢٠٢٤',
    content: [
      {
        heading: 'صف ما يقلقك بلغتك',
        body: 'ابدأ بذكر ما تشعر به أو ما ترغب في الاطمئنان عليه، ومتى بدأ ذلك. لا تحتاج إلى وضع تشخيص لنفسك؛ التفاصيل التي تلاحظها تساعد المختص على طرح الأسئلة المناسبة.',
      },
      {
        heading: 'استفد من رأي مقدم الرعاية',
        body: 'قد تتداخل التخصصات في بعض الحالات، لذلك يمكن لمقدم الرعاية مراجعة تاريخك الصحي وأعراضك ومساعدتك في تحديد الجهة الأنسب. إذا كنت محتاراً، اسأل عن سبب اختيار التخصص وما إذا كانت هناك خطوة أولى أخرى.',
      },
      {
        heading: 'لا تؤخر التعامل مع الطوارئ',
        body: 'هذا الدليل معلومات عامة ولا يحدد التخصص أو العلاج لحالة بعينها. عند وجود أعراض شديدة أو خطر مباشر، اتصل بخدمات الطوارئ المحلية أو توجّه إلى أقرب قسم طوارئ.',
      },
    ],
  },
];

const specialties = ['القلب والشرايين', 'طب الأطفال', 'الجلدية', 'العيون', 'العظام', 'النساء والولادة'];

function BrandMark() {
  return (
    <Link href="/" className="brand" data-testid="link-brand">
      <span className="brand-symbol" aria-hidden="true">
        <span className="brand-cross" />
        <span className="brand-beat" />
      </span>
      <span>
        <strong>إحالة</strong>
        <small>معك لصحة أفضل</small>
      </span>
    </Link>
  );
}

function Header({ onSearch }: { onSearch: () => void }) {
  const [open, setOpen] = useState(false);
  const links = [
    ['الرئيسية', 'home'],
    ['عنا', 'about'],
    ['الخدمات', 'services'],
    ['دليل المريض', 'patient-guide'],
    ['الأطباء', 'doctors'],
    ['الأقسام', 'specialties'],
    ['المدونة', 'articles'],
    ['الأسئلة الشائعة', 'faq'],
    ['اتصل بنا', 'contact'],
  ];

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header className="site-header" data-testid="header-main">
      <div className="nav-shell">
        <button className="mobile-menu" type="button" onClick={() => setOpen(!open)} aria-label="فتح القائمة" aria-expanded={open} aria-controls="main-navigation" data-testid="button-mobile-menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <BrandMark />
        <nav id="main-navigation" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="التنقل الرئيسي">
          {links.map(([label, id]) => (
            <button key={id} type="button" onClick={() => navigate(id)} data-testid={`link-nav-${id}`}>
              {label}
            </button>
          ))}
        </nav>
        <button className="header-search" type="button" onClick={onSearch} aria-label="البحث" data-testid="button-open-search">
          <Search size={18} />
          <span>ابحث هنا</span>
        </button>
      </div>
    </header>
  );
}

function SearchDrawer({ open, onClose, onArticle }: { open: boolean; onClose: () => void; onArticle: (index: number) => void }) {
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim();
  const matchingSpecialties = specialties.filter((item) => !normalizedQuery || item.includes(normalizedQuery));
  const matchingArticles = articles.map((article, index) => ({ article, index })).filter(({ article }) => !normalizedQuery || article.title.includes(normalizedQuery) || article.category.includes(normalizedQuery));
  const matchingDoctor = !normalizedQuery || 'د. ريم العتيبي استشارية طب الأسرة والباطنة'.includes(normalizedQuery);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);
  return (
    <div className={open ? 'search-backdrop is-visible' : 'search-backdrop'} aria-hidden={!open} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="search-drawer" role="dialog" aria-modal="true" aria-label="البحث في إحالة" aria-hidden={!open}>
        <button className="drawer-close" onClick={onClose} type="button" aria-label="إغلاق البحث" data-testid="button-close-search"><X /></button>
        <span className="section-kicker">البحث في إحالة</span>
        <h2>ما الذي تبحث عنه؟</h2>
        <div className="search-input-wrap">
          <Search size={20} />
          <input autoFocus={open} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن طبيب، تخصص أو مقال" data-testid="input-search" aria-label="ابحث في التخصصات والمقالات" />
        </div>
        <div className="search-results">
          {matchingSpecialties.length > 0 && <div className="search-result-group"><span className="search-result-label">التخصصات</span>{matchingSpecialties.map((item) => (
            <button key={item} type="button" onClick={() => { onClose(); document.getElementById('specialties')?.scrollIntoView({ behavior: 'smooth' }); }} data-testid={`button-search-suggestion-${item}`}>
              <span>{item}</span><ChevronLeft size={16} />
            </button>
          ))}</div>}
          {matchingDoctor && <div className="search-result-group"><span className="search-result-label">الأطباء</span><button type="button" onClick={() => { onClose(); document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' }); }} data-testid="button-search-doctor"><span>د. ريم العتيبي · طب الأسرة والباطنة</span><ChevronLeft size={16} /></button></div>}
          {matchingArticles.length > 0 && <div className="search-result-group"><span className="search-result-label">مقالات للقراءة</span>{matchingArticles.map(({ article, index }) => (
            <button key={article.title} type="button" onClick={() => { onClose(); onArticle(index); }} data-testid={`button-search-article-${index}`}>
              <span>{article.title}</span><ChevronLeft size={16} />
            </button>
          ))}</div>}
          {matchingSpecialties.length === 0 && matchingArticles.length === 0 && !matchingDoctor && <p className="search-empty" role="status">لم نعثر على نتائج مطابقة. جرّب كلمة أخرى أو تواصل معنا للمساعدة.</p>}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const [active, setActive] = useState(0);
  const current = slides[active];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home" data-testid="section-hero">
      <div className="hero-media" style={{ backgroundImage: `url(${current.image})` }} key={current.image} />
      <div className="hero-wash" />
      <div className="hero-grid" />
      <div className="container hero-content">
        <div className="hero-copy" key={active}>
          <span className="hero-eyebrow"><span className="pulse-dot" /> {current.eyebrow}</span>
          <h1>{current.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
          <p>{current.description}</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-start-referral">
              ابدأ رحلتك الصحية <ArrowLeft size={17} />
            </button>
            <button className="button button-ghost" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-learn-more">
              اعرف المزيد
            </button>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="hero-note"><ShieldCheck size={17} /> <span>اختيارات طبية موثوقة، بالقرب منك</span></div>
          <div className="hero-controls" aria-label="التحكم في الشرائح">
            <span className="slide-count">٠{active + 1} <i>/ ٠٣</i></span>
            <div className="slide-dots">
              {slides.map((slide, index) => <button className={index === active ? 'active' : ''} key={slide.image} onClick={() => setActive(index)} aria-label={`الشريحة ${index + 1}`} data-testid={`button-slide-${index + 1}`} />)}
            </div>
            <button className="round-control" onClick={() => setActive((active + slides.length - 1) % slides.length)} aria-label="الشريحة السابقة" data-testid="button-slide-previous"><ChevronRight size={17} /></button>
            <button className="round-control" onClick={() => setActive((active + 1) % slides.length)} aria-label="الشريحة التالية" data-testid="button-slide-next"><ChevronLeft size={17} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="trust-strip" data-testid="section-trust">
      <div className="container trust-items">
        <div className="trust-item"><ShieldCheck /><div><strong>أطباء موثوقون</strong><span>نختارهم بعناية</span></div></div>
        <div className="trust-item"><Clock3 /><div><strong>استجابة سريعة</strong><span>لأن وقتك مهم</span></div></div>
        <div className="trust-item"><HeartPulse /><div><strong>رعاية إنسانية</strong><span>تسمعك وتفهمك</span></div></div>
        <div className="trust-stat"><strong>+١٥</strong><span>سنة من الخبرة</span></div>
      </div>
    </section>
  );
}

function ReferenceQuote() {
  return (
    <section className="reference-quote" aria-label="رسالة إحالة">
      <div className="container reference-quote-inner reveal">
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>
          عندما تكون شاباً وصحياً، لا يخطر ببالك أبداً أنه في لحظة واحدة يمكن أن تغير حياتك بالكامل.
        </blockquote>
        <cite>— أنطوني نوغو</cite>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section about-section" id="about" data-testid="section-about">
      <div className="container about-layout">
        <div className="about-statement reveal">
          <span className="section-kicker">لماذا إحالة؟</span>
          <h2>عندما تكون صحتك<br /><em>أولويتنا.</em></h2>
          <span className="vertical-line" />
          <p>نعرف أن العثور على الرعاية المناسبة قد يكون مرهقاً. لذلك نختصر لك الطريق، ونوصلك بخبراء يفهمون احتياجك ويمنحونك وقتهم واهتمامهم.</p>
        </div>
        <div className="about-cards">
          <div className="about-card about-card-large reveal"><span className="card-number">٠١</span><Stethoscope /><h3>خبرة تصل إليك</h3><p>شبكة من الأطباء والمراكز الطبية التي تجمع بين الكفاءة والقرب.</p></div>
          <div className="about-card about-card-small reveal"><span className="card-number">٠٢</span><UserRound /><h3>أنت في المركز</h3><p>نستمع أولاً، ثم نرشح ما يناسبك حقاً.</p></div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    { icon: <Stethoscope />, title: 'تشخيص سريع', text: 'يوجهك النظام إلى التخصص الطبي المناسب بناءً على حالتك الصحية.' },
    { icon: <CalendarDays />, title: 'حجز المواعيد', text: 'احجز موعدك مع الطبيب المختص بكل سهولة عبر نظام متكامل لتنظيم المواعيد الطبية.' },
    { icon: <ShieldCheck />, title: 'الإحالة الطارئة', text: 'في الحالات الطارئة، نوفر لك خيار الاتصال المباشر بالإسعاف لضمان وصولك إلى المستشفى في أسرع وقت.' },
  ];
  return (
    <section className="section services-section" id="services" data-testid="section-services">
      <div className="container">
        <div className="section-heading reveal"><div><span className="section-kicker">كيف نساعدك</span><h2>طريق أوضح<br /><em>لرعاية أفضل</em></h2></div><p>خدمات مصممة حول احتياجك، لتصل إلى القرار الطبي الصحيح بثقة وهدوء.</p></div>
        <div className="service-list">
          {services.map((service, index) => <div className="service-row reveal" key={service.title}><span className="service-index">٠{index + 1}</span><span className="service-icon">{service.icon}</span><div><h3>{service.title}</h3><p>{service.text}</p></div><ArrowLeft className="service-arrow" /></div>)}
        </div>
      </div>
    </section>
  );
}

function SpecialtiesSection() {
  return (
    <section className="specialties-section" id="specialties" data-testid="section-specialties">
      <div className="container specialties-layout">
        <div className="specialties-copy reveal"><span className="section-kicker">دليل التخصصات</span><h2>اسأل،<br /><em>سنوصلك.</em></h2><p>من الاستشارة الأولى إلى المتابعة، نضع بين يديك أطباء متخصصين في مختلف المجالات.</p><button className="button button-light" onClick={() => document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-browse-doctors">تصفح الأطباء <ArrowLeft size={17} /></button></div>
        <div className="specialty-cloud reveal">{specialties.map((specialty, index) => <button key={specialty} type="button" className={index === 1 ? 'specialty-pill featured' : 'specialty-pill'} onClick={() => document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' })} data-testid={`button-specialty-${index}`}>{specialty}<ArrowUpLeft size={16} /></button>)}</div>
      </div>
    </section>
  );
}

function DoctorsSection() {
  return (
    <section className="section doctors-section" id="doctors" data-testid="section-doctors">
      <div className="container">
        <div className="section-heading doctors-heading reveal"><div><span className="section-kicker">شبكة إحالة</span><h2>لوحة الأطباء <em>لدينا</em></h2></div><button className="text-link" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-join-network">انضم إلى شبكتنا <ArrowLeft size={16} /></button></div>
        <div className="doctor-feature reveal"><div className="doctor-image"><img src="/doctor-profile.jpg" alt="طبيبة من شبكة إحالة" /><span className="verified"><Check size={14} /> موثّق</span></div><div className="doctor-details"><span className="section-kicker">اختيار هذا الأسبوع</span><h3>د. ريم العتيبي</h3><p className="doctor-role">استشارية طب الأسرة والباطنة</p><p>تؤمن أن أفضل علاج يبدأ بمحادثة صادقة. خبرة تمتد لأكثر من ١٢ عاماً في رعاية العائلة بمختلف مراحلها.</p><div className="doctor-meta"><span>الرياض</span><span>متاحة هذا الأسبوع</span></div><button className="button button-dark" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-request-appointment">اطلب إحالة <ArrowLeft size={17} /></button></div></div>
      </div>
    </section>
  );
}

function ArticlesSection({ activeArticle, onArticleChange }: { activeArticle: number | null; onArticleChange: (index: number | null) => void }) {
  useEffect(() => {
    if (activeArticle === null) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onArticleChange(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, onArticleChange]);
  return (
    <section className="section articles-section" id="articles" data-testid="section-articles">
      <div className="container"><div className="section-heading reveal"><div><span className="section-kicker">من مدونتنا</span><h2>أحدث <em>المنشورات</em></h2></div><button className="text-link" onClick={() => document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-all-articles">كل المقالات <ArrowLeft size={16} /></button></div><div className="article-grid">{articles.map((article, index) => <article className={`article-card reveal article-${index + 1}`} key={article.title}><div className="article-image"><img src={article.image} alt="" /><span>{article.category}</span></div><div className="article-body"><span className="article-date">{article.date}</span><h3>{article.title}</h3><button className="article-link" type="button" onClick={() => onArticleChange(index)} data-testid={`button-read-article-${index}`}>اقرأ المقال <ArrowLeft size={15} /></button></div></article>)}</div></div>
      {activeArticle !== null && <div className="article-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onArticleChange(null); }}><section className="article-modal" role="dialog" aria-modal="true" aria-labelledby="article-modal-title"><button type="button" className="drawer-close" onClick={() => onArticleChange(null)} aria-label="إغلاق المقال"><X /></button><span className="section-kicker">{articles[activeArticle].category}</span><h2 id="article-modal-title">{articles[activeArticle].title}</h2><span className="article-date">{articles[activeArticle].date}</span><div className="article-copy">{articles[activeArticle].content.map((section) => <div key={section.heading}><h3>{section.heading}</h3><p>{section.body}</p></div>)}</div><div className="article-note"><ShieldCheck size={19} /><span>المعلومات العامة لا تغني عن استشارة مختص صحي، وتختلف الخطوة المناسبة من شخص لآخر.</span></div><button className="button button-dark" onClick={() => { onArticleChange(null); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>تواصل مع فريقنا <ArrowLeft size={17} /></button></section></div>}
    </section>
  );
}

function PatientStepsSection() {
  const steps = [
    { icon: <ClipboardList />, number: '٠١', title: 'شارك احتياجك', text: 'أخبرنا بما تبحث عنه وأي تفاصيل تراها مهمة لطلب الإحالة.' },
    { icon: <Stethoscope />, number: '٠٢', title: 'ناقش التخصص', text: 'نساعدك على استكشاف التخصصات المتاحة ومناقشة ما يلائم احتياجك.' },
    { icon: <CalendarDays />, number: '٠٣', title: 'رتّب خطوتك التالية', text: 'بعد تحديد وجهتك، يمكنك التواصل معنا للاستفسار عن المواعيد والإجراءات.' },
  ];
  return <section className="section patient-steps-section" id="patient-guide" data-testid="section-patient-guide"><div className="container"><div className="section-heading reveal"><div><span className="section-kicker">دليل المريض</span><h2>خطوات بسيطة،<br /><em>بداية أوضح.</em></h2></div><p>حضّر ما تحتاجه على مهل. لا يلزم أن تكون لديك كل الإجابات قبل أن تبدأ.</p></div><div className="patient-steps">{steps.map((step) => <article className="patient-step reveal" key={step.number}><div className="patient-step-top"><span>{step.number}</span>{step.icon}</div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div><aside className="patient-prep reveal"><div className="prep-icon"><FileText size={22} /></div><div><strong>قبل التواصل معنا</strong><p>قد يفيدك تجهيز ملخص قصير عن سبب طلبك، والأسئلة التي تود طرحها، وأي معلومات صحية ترغب في مشاركتها. شارك فقط ما ترتاح لمشاركته.</p></div><button className="text-link" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>اسأل فريقنا <ArrowLeft size={16} /></button></aside></div></section>;
}

function PatientFaqSection() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const questions = [
    ['كيف أبدأ طلب الإحالة؟', 'يمكنك التواصل معنا عبر النموذج في أسفل الصفحة وشرح ما تحتاج إليه. سيتواصل معك الفريق لمناقشة الخطوة التالية.'],
    ['هل أحتاج إلى معرفة التخصص مسبقاً؟', 'ليس بالضرورة. اشرح لنا سبب بحثك، ويمكننا مساعدتك في استكشاف التخصصات ذات الصلة.'],
    ['ما المعلومات التي أجهزها؟', 'جهّز ملخصاً لما ترغب في مناقشته وأي أسئلة لديك. لا ترسل معلومات حساسة إلا عبر قناة مناسبة وآمنة.'],
    ['ماذا أفعل إذا كانت الحالة طارئة؟', 'إذا كنت تواجه حالة طارئة، فاتصل بخدمات الطوارئ المحلية فوراً أو توجّه إلى أقرب قسم طوارئ. لا تنتظر الرد على نموذج التواصل.'],
  ];
  return <section className="section faq-section" id="faq" data-testid="section-faq"><div className="container faq-layout"><div className="faq-intro reveal"><span className="section-kicker">إجابات تهمك</span><h2>قبل أن<br /><em>تبدأ.</em></h2><p>إجابات واضحة لأسئلة قد تخطر ببالك أثناء البحث عن الرعاية المناسبة.</p><a className="faq-contact-link" href="mailto:hello@ehala.health"><PhoneCall size={17} /> ما زال لديك سؤال؟</a></div><div className="faq-list">{questions.map(([question, answer], index) => <div className={`faq-item reveal ${openQuestion === index ? 'is-open' : ''}`} key={question}><button type="button" aria-expanded={openQuestion === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenQuestion(openQuestion === index ? null : index)} data-testid={`button-faq-${index}`}><span>{question}</span><ChevronDown size={18} /></button><div id={`faq-answer-${index}`} className="faq-answer" hidden={openQuestion !== index}><p>{answer}</p></div></div>)}</div></div></section>;
}

function ContactSection() {
  const [sent, setSent] = useState(false);
  return (
    <section className="contact-section" id="contact" data-testid="section-contact">
      <div className="container contact-layout"><div className="contact-copy reveal"><span className="section-kicker">نحن هنا من أجلك</span><h2>لديك سؤال؟<br /><em>تحدث معنا.</em></h2><p>إذا كان لديك استفسار عن الإحالات الطبية أو حجز المواعيد، فريقنا جاهز للرد عليك وتقديم الدعم اللازم.</p><div className="contact-details"><span>السبت — الخميس، ٩ ص — ٥ م</span><span>hello@ehala.health</span></div></div><form className="contact-form reveal" onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label>اسمك<input required placeholder="اكتب اسمك هنا" data-testid="input-contact-name" /></label><label>بريدك الإلكتروني<input required type="email" placeholder="name@example.com" data-testid="input-contact-email" /></label><label>رسالتك<textarea required placeholder="كيف يمكننا مساعدتك؟" data-testid="input-contact-message" /></label><button className="button button-primary" type="submit" data-testid="button-send-message">{sent ? <>تم إرسال رسالتك <Check size={17} /></> : <>أرسل رسالتك <ArrowLeft size={17} /></>}</button></form></div>
    </section>
  );
}

function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div><BrandMark /><p>معك لصحة أفضل، في كل خطوة.</p></div><div><strong>روابط سريعة</strong><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>خدماتنا</button><button onClick={() => document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' })}>الأطباء</button><button onClick={() => document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' })}>المدونة</button></div><div><strong>تواصل معنا</strong><span>hello@ehala.health</span><span>الرياض، المملكة العربية السعودية</span></div></div><div className="container footer-bottom"><span>© ٢٠٢٤ إحالة. جميع الحقوق محفوظة.</span><span>صُنع بعناية لصحتك</span></div></footer>;
}

function Home() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [requestedArticle, setRequestedArticle] = useState<number | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return <div dir="rtl" className="site"><Header onSearch={() => setSearchOpen(true)} /><SearchDrawer open={searchOpen} onClose={() => setSearchOpen(false)} onArticle={(index) => { setRequestedArticle(index); document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' }); }} /><main><Hero /><TrustStrip /><ReferenceQuote /><AboutSection /><ServicesSection /><PatientStepsSection /><SpecialtiesSection /><DoctorsSection /><ArticlesSection activeArticle={requestedArticle} onArticleChange={setRequestedArticle} /><PatientFaqSection /><ContactSection /></main><Footer /></div>;
}

function Router() {
  return <RoutedErrorBoundary><Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch></RoutedErrorBoundary>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;