import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Check, Copy, Phone, ExternalLink, Users, BookOpen, Home, Smartphone, ArrowDown, ArrowUp, Send, Quote, UserCircle, MapPin, PlayCircle } from 'lucide-react';

// --- Type Definitions & Data (Inlined for stability) ---

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface SederDetail {
  time: string;
  activity: string;
}

interface Seder {
  title: string;
  subtitle: string;
  details: SederDetail[];
}

interface Testimonial {
  id: number;
  content: string;
  author: string;
  role: string;
}

type SederKey = 'morning' | 'afternoon' | 'evening';

const SEDER_DATA: Record<SederKey, Seder> = {
  morning: {
      title: "סדר בוקר: גמרא בעיון מעמיק", 
      subtitle: "לימוד גמרא בעיון מעמיק והכנה לחיי מעשה",
      details: [
          { time: "7:30", activity: "תפילת שחרית" },
          { time: "9:00 - 10:30", activity: "סדר עיון: גמרא" }, 
          { time: "11:00", activity: "שיעור כללי" }
      ]
  },
  afternoon: {
      title:  "סדר צהריים: לימודי תיכון והשלמת בגרות",
      subtitle: "לימודי בקיאות והכנה מקצועית לבגרויות",
      details: [
          { time: "12:30", activity: "תפילת מנחה" },
          { time: "13:40 - 15:00", activity: "לימוד בקיאות והלכה" }, 
          { time: "15:20 - 18:30", activity: "לימודי תיכון מורחבים והכנה מלאה לבחינות הבגרות" }
      ]
  },
  evening: {
      title: "סדר ערב: הלכה ודיבוק חברים", 
      subtitle: "הלכה ולימוד מתוך שמחה ודיבוק חברים",
      details: [
          { time: "20:00", activity: "תפילת ערבית" },
          { time: "20:30 - 22:00", activity: "סדר הלכה ולימוד מוסר" },
          { time: "22:00", activity: "לימוד חבורות" }
      ]
  }
};

const FAQ_DATA: FAQItem[] = [
  { id: 'faq1', question: 'האם הישיבה היא ישיבת פנימייה?', answer: 'כן, הישיבה פועלת במתכונת פנימייה מלאה, המאפשרת לתלמידים לחוות חיי קהילה תורניים שלמים. הפנימייה מספקת סביבה חמה, תומכת ומפוקחת לכל אורך ימות השבוע.' },
  { id: 'faq2', question: 'איזו תעודת בגרות ניתן להשלים בישיבה?', answer: 'התלמידים ניגשים לבחינות בגרות מלאות ואיכותיות, כולל 4-5 יחידות במקצועות הליבה (מתמטיקה ואנגלית), ולמעוניינים גם מגמת פיזיקה או מדעי המחשב. התוכנית מותאמת באופן אישי לכל תלמיד.' },
  { id: 'faq3', question: 'איך מתבצע תהליך הקבלה לישיבה?', answer: 'תהליך הקבלה כולל ראיון אישי עם ראש הישיבה, מבחן קבלה תורני וכללי, וקבלת המלצות. אנו מחפשים תלמידים בעלי רצון להתמדה ויראת שמים. ההרשמה לכיתה ט\' בעיצומה!' },
  { id: 'faq4', question: 'מהם שכר הלימוד ועלויות הפנימייה?', answer: 'שכר הלימוד והפנימייה מסובסדים. לפרטים מדויקים אודות עלויות והסדרי תשלום, יש ליצור קשר ישירות עם מנהל הישיבה בטלפון 052-5665496.' },
  { id: 'faq5', question: 'היכן הישיבה ממוקמת ומה לגבי תחבורה?', answer:'הישיבה ממוקמת בשכונה מרכזית בבאר שבע (רחוב התלמוד 2). יש גישה נוחה לתחבורה ציבורית (תחנת רכבת מרכז/אוטובוסים).' },
  { id: 'faq6', question: 'האם מותר להשתמש בסמארטפון או מכשיר אינטרנט בישיבה?', answer: 'כחלק מחזון הישיבה לשמירה על קדושת הזמן ומיקוד מלא בלימוד, השימוש במכשירי סמארטפון או מכשירים עם גישה לאינטרנט אסור לחלוטין. התלמידים מורשים להחזיק טלפון כשר (מכשיר נוקיה פשוט) . זהו יסוד משמעותי בסדר היום הרוחני שלנו.' }
];

// --- Components ---

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const CountUp = ({ end, suffix = "", duration = 2000 }: { end: number, suffix?: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeValue = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeValue * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const ImageWithFallback = ({ src, alt, className, fallbackText }: { src: string, alt: string, className?: string, fallbackText?: string }) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`flex items-center justify-center bg-slate-100 text-slate-400 text-xs p-2 text-center font-medium ${className}`}>
        {fallbackText || alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
};

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSeder, setActiveSeder] = useState<SederKey>('morning');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [modalImage, setModalImage] = useState<{src: string, alt: string} | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Throttle the scroll event listener to improve performance
  useEffect(() => {
    let timeoutId: number | null = null;

    const handleScroll = () => {
      if (timeoutId) return;

      timeoutId = window.setTimeout(() => {
        const isScrolled = window.scrollY > 20;
        setScrolled(isScrolled);
        setShowScrollTop(window.scrollY > 500);
        
        const sections = ['home', 'features', 'about', 'rabbis', 'sedarim', 'testimonials', 'faq', 'gallery', 'video-tour', 'donate', 'contact'];
        let current = '';
        
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            // Checking intersection with a slightly larger range
            if (rect.top <= 200 && rect.bottom >= 150) {
              current = section;
            }
          }
        }
        if (current) setActiveSection(current);
        
        timeoutId = null;
      }, 100); // 100ms throttle
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleCopy = async () => {
    const textToCopy = '160164';
    
    // Fallback function for when Clipboard API fails or is unavailable
    const fallbackCopyText = (text: string) => {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      
      // Ensure element is not visible but part of DOM
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      textArea.style.top = "0";
      document.body.appendChild(textArea);
      
      textArea.focus();
      textArea.select();

      try {
        const successful = document.execCommand('copy');
        if (successful) {
           setCopied(true);
           setTimeout(() => setCopied(false), 2000);
        } else {
           console.error('Fallback: Copy command failed');
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
      }
      
      document.body.removeChild(textArea);
    };

    // Try standard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.warn('Clipboard API failed, trying fallback', err);
            fallbackCopyText(textToCopy);
        }
    } else {
        fallbackCopyText(textToCopy);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stats = [
    { value: 80, suffix: "+", label: "תלמידים", icon: Users },
    { value: "3-5", suffix: "", label: "יחידות בגרות", icon: BookOpen },
    { value: 100, suffix: "%", label: "פנימייה מלאה", icon: Home },
    { value: 0, suffix: "", label: "סמארטפונים", icon: Smartphone },
  ];

  const testimonials: Testimonial[] = [
    { id: 1, content: "הצוות משקיע בכל תלמיד כאילו הוא בן יחיד. הרגשנו את השינוי בילד כבר בחודש הראשון.", author: "משפחת כהן", role: "הורים לתלמיד בכיתה י'" },
    { id: 2, content: "השילוב של הלימודים עם החברה והטיולים בנה אותי. סיימתי עם בגרות מלאה ועם מטען ערכי לחיים.", author: "דניאל", role: "בוגר מחזור א'" },
    { id: 3, content: "מקום שהוא פשוט בית. החברים כאן הם לכל החיים והאווירה מיוחדת.", author: "יוסי", role: "תלמיד כיתה י\"ב" }
  ];

  return (
    <div className="font-sans text-slate-900 bg-slate-50 min-h-screen pb-0 relative selection:bg-yellow-200 selection:text-blue-900" dir="rtl">
      
      <a href="#main-content" className="sr-only focus:not-sr-only fixed top-0 left-1/2 -translate-x-1/2 bg-yellow-400 text-blue-900 p-3 font-bold z-[1000] rounded-b-lg transition duration-300">
        דלג לתוכן הראשי
      </a>

      <button 
        onClick={() => handleNavClick('contact')}
        className="fixed bottom-6 left-6 z-50 bg-[#1e3a8a] text-white px-6 py-3.5 rounded-full font-bold shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-3 hover:bg-[#1e40af] border-2 border-yellow-400 group cursor-pointer"
        aria-label="צור קשר להרשמה"
      >
        <Phone size={20} className="animate-pulse" />
        <span className="hidden md:inline text-lg">הרשמה</span>
      </button>

      <button 
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 bg-white text-blue-900 p-3.5 rounded-full shadow-xl border border-slate-200 transition-all duration-300 hover:scale-110 hover:bg-slate-50 group ${showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
        aria-label="חזור לראש הדף"
      >
        <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
      </button>

      {modalImage && (
        <div 
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/95 p-4 animate-in fade-in duration-300 backdrop-blur-md"
          onClick={() => setModalImage(null)}
        >
          <button 
            className="absolute top-6 left-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all"
            onClick={() => setModalImage(null)}
          >
            <X size={32} />
          </button>
          <img 
            src={modalImage.src} 
            alt={modalImage.alt} 
            className="max-w-[95vw] max-h-[90vh] rounded-lg shadow-2xl object-contain animate-in zoom-in-95 duration-300 ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()} 
          />
          <p className="absolute bottom-6 text-white text-lg font-medium tracking-wide bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">{modalImage.alt}</p>
        </div>
      )}

      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-white shadow-sm py-4 border-b border-gray-100'}`}>
        {!scrolled && (
          <div className="bg-gradient-to-r from-red-600 to-red-700 text-white text-center py-2 font-medium text-sm md:text-base absolute top-full left-0 right-0 shadow-md">
            <span className="font-bold">ההרשמה לשנת הלימודים הבאה בעיצומה!</span> 
            <button onClick={() => handleNavClick('contact')} className="underline hover:text-yellow-200 transition-colors mx-2 cursor-pointer font-bold">
              שריינו מקום לבחינות
            </button>
            <span>←</span>
          </div>
        )}
        
        <div className="container mx-auto px-4 flex justify-between items-center">
          <button onClick={() => handleNavClick('home')} className="flex items-center space-x-2 space-x-reverse group outline-none">
            <ImageWithFallback 
              src="./images/logo.png" 
              alt="לוגו ישיבת אש קודש" 
              className="h-10 w-auto object-contain rounded-lg shadow-sm group-hover:rotate-6 transition-transform duration-300"
              fallbackText="אש קודש"
            />
            <span className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight mr-3 group-hover:text-blue-900 transition-colors">
              אש <span className="text-yellow-500">קודש</span>
            </span>
          </button>
          
          <nav className="hidden xl:flex space-x-2 space-x-reverse text-base font-medium items-center">
             {[
               { id: 'features', label: 'ייחודיות' },
               { id: 'about', label: 'אודות' },
               { id: 'rabbis', label: 'הצוות' },
               { id: 'sedarim', label: 'סדר יום' },
               { id: 'testimonials', label: 'המלצות' },
               { id: 'gallery', label: 'גלריה' },
               { id: 'faq', label: 'שאלות' },
             ].map((link) => (
               <button 
                 key={link.id}
                 onClick={() => handleNavClick(link.id)}
                 className={`relative py-2 px-3 rounded-lg transition-all duration-200 hover:bg-slate-50 hover:text-blue-900 ${activeSection === link.id ? 'text-blue-900 font-bold bg-blue-50' : 'text-slate-600'}`}
               >
                 {link.label}
               </button>
             ))}
             <div className="h-6 w-px bg-gray-200 mx-2"></div>
             <button 
               onClick={() => handleNavClick('contact')}
               className="text-blue-900 hover:text-blue-700 font-bold px-3 transition-colors"
             >
               צור קשר
             </button>
             <button 
               onClick={() => handleNavClick('donate')}
               className="bg-yellow-400 text-blue-900 py-2 px-6 rounded-full font-bold hover:bg-yellow-500 hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-2"
             >
               תרומה <Users size={16} />
             </button>
          </nav>
          
          <button 
            className="xl:hidden p-2 text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 xl:hidden" onClick={() => setMobileMenuOpen(false)}>
            <div 
              className="absolute top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                 <div className="flex items-center gap-3">
                   <ImageWithFallback src="./images/logo.png" alt="logo" className="h-10 w-auto" />
                   <span className="font-black text-xl text-blue-900">אש קודש</span>
                 </div>
                 <button 
                   onClick={() => setMobileMenuOpen(false)}
                   className="p-2 text-slate-500 hover:bg-red-50 hover:text-red-500 rounded-full transition-colors"
                 >
                   <X size={24} />
                 </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                {[
                 { id: 'features', label: 'הייחודיות שלנו', icon: '✨' },
                 { id: 'about', label: 'על הישיבה', icon: '📖' },
                 { id: 'rabbis', label: 'ראש הישיבה', icon: '👨‍🏫' },
                 { id: 'sedarim', label: 'סדרים וזמנים', icon: '🕒' },
                 { id: 'testimonials', label: 'המלצות', icon: '💬' },
                 { id: 'faq', label: 'שאלות נפוצות', icon: '❓' },
                 { id: 'gallery', label: 'גלריה', icon: '🖼️' },
                 { id: 'contact', label: 'צור קשר', icon: '📞' },
                ].map(link => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full p-4 rounded-xl font-bold text-right transition-all flex items-center gap-4 ${
                      activeSection === link.id 
                        ? 'bg-blue-50 text-blue-900 shadow-sm border border-blue-100' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="text-xl">{link.icon}</span>
                    {link.label}
                    {activeSection === link.id && <Check size={16} className="mr-auto text-blue-600" />}
                  </button>
                ))}
              </div>
              
              <div className="p-6 border-t border-slate-100 bg-slate-50">
                 <button
                    onClick={() => handleNavClick('donate')}
                    className="w-full py-4 rounded-xl font-black text-center bg-yellow-400 text-blue-900 hover:bg-yellow-500 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    <Users size={20} />
                    תרומה לישיבה
                  </button>
                  <p className="text-center text-xs text-slate-400 mt-4">© ישיבת אש קודש</p>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">
        
        <section id="home" className="hero-bg min-h-[90vh] flex items-center justify-center relative shadow-2xl overflow-hidden pb-20">
          
          <div className="container mx-auto px-4 py-20 text-center text-white z-10 relative">
            <Reveal>
              <div className="inline-block border border-yellow-400/30 bg-blue-950/40 backdrop-blur-md px-6 py-2 rounded-full text-yellow-300 font-semibold mb-8 text-sm md:text-base tracking-wider uppercase shadow-lg">
                ישיבה לצעירים בבאר שבע
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-tight tracking-tight drop-shadow-2xl">
                ישיבת <span className="text-gradient">אש קודש</span>
              </h1>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mb-12 drop-shadow-lg max-w-4xl mx-auto text-blue-100 leading-normal">
                "וְאֵשׁ דָּת לָמוֹ" <br className="md:hidden" /> 
                <div className="mt-4 flex flex-wrap justify-center gap-4 text-base md:text-xl font-normal opacity-90">
                   <span className="bg-white/10 px-4 py-1 rounded-full border border-white/20">תורה בעיון</span>
                   <span className="bg-white/10 px-4 py-1 rounded-full border border-white/20">בגרות מצטיינת</span>
                   <span className="bg-white/10 px-4 py-1 rounded-full border border-white/20">פנימייה מלאה</span>
                </div>
              </h2>
              
              <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
                <button 
                  onClick={() => handleNavClick('contact')}
                  className="w-full sm:w-auto bg-yellow-400 text-blue-900 py-4 px-10 text-xl rounded-full font-bold hover:scale-105 transition-all shadow-[0_0_25px_rgba(250,204,21,0.5)] hover:bg-yellow-300 flex items-center justify-center gap-2"
                >
                  לתיאום פגישה <ArrowDown size={20} className="animate-bounce" />
                </button>
                <button 
                  onClick={() => handleNavClick('video-tour')}
                  className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/30 text-white py-4 px-10 text-xl rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-3 group"
                >
                   <PlayCircle size={24} className="group-hover:scale-110 transition-transform" /> סיור וידאו
                </button>
              </div>
            </Reveal>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent z-10"></div>
        </section>

        <section className="relative z-20 -mt-24 mx-4">
           <div className="container mx-auto max-w-6xl">
             <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8">
               {stats.map((stat, index) => (
                 <div key={index} className="text-center group p-4 rounded-2xl hover:bg-slate-50 transition-colors duration-300">
                    <div className="w-16 h-16 mx-auto bg-blue-50 rounded-2xl flex items-center justify-center text-blue-900 mb-4 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                      <stat.icon size={32} />
                    </div>
                    <div className="text-3xl md:text-5xl font-black text-slate-800 mb-2 font-mono tracking-tighter">
                      {typeof stat.value === 'number' ? <CountUp end={stat.value} suffix={stat.suffix} /> : stat.value + stat.suffix}
                    </div>
                    <div className="text-slate-500 font-bold uppercase tracking-wide text-sm">{stat.label}</div>
                 </div>
               ))}
             </div>
           </div>
        </section>

        <section id="features" className="py-24 md:py-32 bg-slate-50 scroll-mt-20">
          <div className="container mx-auto px-4 max-w-7xl">
            <Reveal>
              <div className="text-center mb-20">
                <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">הערכים שלנו</span>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">
                  למה דווקא <span className="text-blue-600 relative inline-block">
                    אש קודש?
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-yellow-400 opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" /></svg>
                  </span>
                </h2>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">שילוב נדיר של עולם תורני עמוק עם מצוינות לימודית וחברתית, בסביבה עוטפת ומצמיחה.</p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  id: 1, 
                  title: 'לימוד תורני בעוצמה', 
                  desc: 'דגש על גמרא בעיון, בקיאות יסודית, וסדרי חסידות עמוקים ("פנימיות התורה").',
                  icon: "📖",
                  bg: "from-blue-50 to-white" 
                },
                { 
                  id: 2, 
                  title: 'תעודת בגרות מלאה', 
                  desc: 'תוכנית לימודים מותאמת אישית עם מסלולי 3, 4 ו-5 יחידות במקצועות הליבה ומגמות טכנולוגיות.',
                  icon: "🎓",
                  bg: "from-yellow-50 to-white" 
                },
                { 
                  id: 3, 
                  title: 'פנימייה וחברה', 
                  desc: 'חוגים, חדר כושר, חדר מוזיקה ופעילויות חברתיות רבות המטפחות דיבוק חברים.',
                  icon: "🤝",
                  bg: "from-green-50 to-white" 
                },
                { 
                  id: 4, 
                  title: 'מנותקים ומחוברים', 
                  desc: 'אפס סמארטפונים. רק טלפונים כשרים. שומרים על קדושת הזמן והמוח.',
                  special: true,
                  icon: "📵",
                  bg: "from-red-50 to-white"
                }
              ].map((feature, i) => (
                <Reveal key={feature.id} delay={i * 100}>
                  <div className={`h-full bg-gradient-to-br ${feature.bg} p-8 rounded-3xl hover-card-lift border border-slate-100 flex flex-col items-start`}>
                    <div className="text-5xl mb-6 p-3 bg-white rounded-2xl shadow-sm">{feature.icon}</div>
                    <h3 className={`text-2xl font-bold mb-4 ${feature.special ? 'text-red-700' : 'text-slate-800'}`}>{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-lg">
                      {feature.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-24 bg-white relative overflow-hidden scroll-mt-20">
          <div className="container mx-auto px-4 max-w-6xl relative z-10">
            <Reveal>
              <div className="flex flex-col lg:flex-row items-center gap-16">
                 <div className="w-full lg:w-1/2">
                    <div className="inline-flex items-center gap-2 text-yellow-600 font-bold bg-yellow-50 px-3 py-1 rounded-full text-sm mb-6">
                       <Check size={14} /> מאז תשע"ח
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
                      מקום לגדול בו <br />
                      <span className="text-blue-600">באמונה ובשמחה</span>
                    </h2>
                    <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                       <p>
                          ישיבת א"ש קודש נוסדה בשנת התשע"ח (2017) על ידי הרב אברהם ואזאנא. מטרתנו: לגדל דור של בני תורה המחוברים לעם ישראל, חיים את התורה בשמחה, ומצטיינים בכל מעשיהם.
                       </p>
                       <ul className="space-y-4 mt-6">
                         {[
                           "יחס אישי לכל תלמיד",
                           "אווירה משפחתית חמה",
                           "צוות חינוכי מסור ומקצועי",
                           "שילוב של לימוד מעמיק עם חוויות"
                         ].map((item, idx) => (
                           <li key={idx} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                             <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                               <Check size={16} strokeWidth={3} />
                             </div>
                             <span className="font-bold text-slate-700">{item}</span>
                           </li>
                         ))}
                       </ul>
                    </div>
                 </div>
                 
                 <div id="video-tour" className="w-full lg:w-1/2 scroll-mt-28">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500 border-[8px] border-white bg-slate-100">
                       <video 
                          controls 
                          className="w-full h-auto object-cover aspect-video" 
                          poster="https://placehold.co/800x600/1F3A60/FFFFFF?text=%D7%97%D7%95%D7%95%D7%99%D7%99%D7%AA+%D7%94%D7%99%D7%A9%D7%99%D7%91%D7%94"
                        >
                          <source src="./videos/video2.mp4" type="video/mp4" />
                          הדפדפן שלך לא תומך בווידאו.
                        </video>
                       <div className="absolute top-4 right-4 z-20">
                          <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse flex items-center gap-1">
                             <div className="w-2 h-2 bg-white rounded-full"></div> LIVE
                          </span>
                       </div>
                    </div>
                    <div className="text-center mt-6">
                       <button onClick={() => handleNavClick('gallery')} className="text-blue-600 font-bold hover:text-blue-800 flex items-center justify-center gap-2 group mx-auto">
                         לצפייה בגלריית התמונות 
                         <span className="group-hover:translate-x-1 transition-transform rtl:rotate-180">→</span>
                       </button>
                    </div>
                 </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="rabbis" className="py-24 bg-slate-50 scroll-mt-20">
           <div className="container mx-auto px-4 max-w-5xl text-center">
             <Reveal>
               <h2 className="text-4xl font-black text-slate-900 mb-16">הנהגת הישיבה</h2>
               <div className="bg-white p-8 md:p-16 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col md:flex-row gap-12 items-center text-right relative overflow-hidden">
                 
                 <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-50 rounded-bl-full -mr-10 -mt-10 z-0"></div>

                 <div className="shrink-0 relative z-10 group">
                    <div className="absolute inset-0 bg-yellow-400 rounded-full blur-2xl opacity-20 scale-110 group-hover:scale-125 transition-transform duration-500"></div>
                    <ImageWithFallback 
                        src="./images/rav_vazana.jpg" 
                        alt="הרב אברהם ואזאנא" 
                        className="w-56 h-56 rounded-full object-cover border-8 border-white shadow-2xl relative z-10"
                        fallbackText="הרב"
                    />
                 </div>
                 <div className="relative z-10">
                   <h3 className="text-4xl font-black text-slate-900 mb-2">הרב אברהם ואזאנא</h3>
                   <div className="inline-block bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6 shadow-md">ראש הישיבה</div>
                   <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                     בוגר ישיבת "כרם ביבנה", רב קהילת נווה יוסף חיים, ומייסד מוסדות "ארץ הצבי". תלמיד מובהק בקבלה של הרב לוי סעדיה נחמני זצ"ל.
                   </p>
                   <blockquote className="bg-slate-50 p-6 rounded-2xl border-r-4 border-yellow-400 italic text-slate-700 text-lg font-medium relative">
                     <Quote className="absolute top-4 left-4 text-slate-200" size={24} />
                     "החינוך הוא לא רק הקניית ידע, אלא בניית האישיות וחיבור הנשמה לשורשה."
                   </blockquote>
                 </div>
               </div>
             </Reveal>
           </div>
        </section>

        <section id="sedarim" className="py-24 md:py-32 bg-slate-900 text-white overflow-hidden relative scroll-mt-20">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          
          <div className="container mx-auto px-4 max-w-5xl relative z-10">
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black mb-4">סדר היום שלנו</h2>
                <p className="text-xl text-slate-300">שילוב מדוייק של קודש וחול</p>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mb-12">
                {(['morning', 'afternoon', 'evening'] as SederKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveSeder(key)}
                    className={`py-4 px-10 rounded-full font-bold text-lg transition-all duration-300 border-2 ${
                      activeSeder === key 
                        ? 'bg-yellow-400 border-yellow-400 text-blue-900 shadow-[0_0_20px_rgba(250,204,21,0.4)] scale-105' 
                        : 'bg-transparent border-slate-700 text-slate-300 hover:border-white hover:text-white'
                    }`}
                  >
                    {key === 'morning' ? '☀️ סדר בוקר' : key === 'afternoon' ? '🌤️ סדר צהריים' : '🌙 סדר ערב'}
                  </button>
                ))}
              </div>

              <div className="bg-white text-slate-800 rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden min-h-[400px]">
                 
                 <div key={activeSeder} className="animate-in fade-in slide-in-from-bottom-8 duration-500">
                   <div className="mb-10 text-center">
                      <h3 className="text-3xl font-black text-blue-900 mb-2">
                        {SEDER_DATA[activeSeder].title}
                      </h3>
                      <p className="text-xl text-slate-500 font-medium">
                        {SEDER_DATA[activeSeder].subtitle}
                      </p>
                   </div>
                   
                   <div className="max-w-2xl mx-auto space-y-0">
                     {SEDER_DATA[activeSeder].details.map((item, index) => (
                       <div key={index} className="flex relative pb-10 last:pb-0 group">
                         <div className="absolute top-0 right-[7.5rem] md:right-[9rem] bottom-0 w-px bg-slate-200 group-last:bottom-auto group-last:h-4"></div>
                         
                         <div className="w-[7.5rem] md:w-[9rem] shrink-0 text-left pl-6 md:pl-8 flex flex-col items-end">
                            <span className="font-mono font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg text-lg border border-blue-100 shadow-sm">{item.time}</span>
                         </div>
                         
                         <div className="absolute top-4 right-[7.5rem] md:right-[9rem] w-3 h-3 rounded-full bg-yellow-400 border-2 border-white shadow-md translate-x-1/2 z-10 group-hover:scale-125 transition-transform"></div>
                         
                         <div className="flex-grow pr-8 md:pr-10 pt-1">
                           <span className="text-xl font-bold text-slate-800 block group-hover:text-blue-800 transition-colors">{item.activity}</span>
                         </div>
                       </div>
                     ))}
                   </div>
                 </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="testimonials" className="py-24 bg-slate-50 scroll-mt-20">
          <div className="container mx-auto px-4 max-w-7xl">
            <Reveal>
              <h2 className="text-4xl font-black text-center mb-16 text-slate-900">מדברים מהשטח</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((t, i) => (
                  <div key={t.id} className="bg-white p-10 rounded-[2rem] shadow-lg border border-slate-100 relative hover-card-lift">
                     <div className="absolute -top-6 right-8 bg-blue-600 text-white p-3 rounded-2xl shadow-lg">
                        <Quote size={24} fill="currentColor" />
                     </div>
                     <p className="text-lg text-slate-700 leading-relaxed mb-8 mt-4 relative z-10 font-medium">
                       "{t.content}"
                     </p>
                     <div className="flex items-center gap-4 mt-auto pt-6 border-t border-slate-50">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                          <UserCircle size={32} />
                        </div>
                        <div>
                           <div className="font-bold text-slate-900 text-lg">{t.author}</div>
                           <div className="text-sm text-blue-600 font-medium">{t.role}</div>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="gallery" className="py-24 bg-white scroll-mt-20">
           <div className="container mx-auto px-4 max-w-7xl">
             <Reveal>
               <div className="flex justify-between items-end mb-12">
                 <h2 className="text-4xl font-black text-slate-900">הווי ישיבתי</h2>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[1, 2, 3, 4, 5, 6].map((num) => (
                   <div 
                     key={num} 
                     className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer bg-slate-100 aspect-[4/3] hover-card-lift transition-all duration-300"
                     onClick={() => setModalImage({ src: `./images/${num}.jpg`, alt: `תמונה ${num}` })}
                   >
                     <ImageWithFallback 
                       src={`./images/${num}.jpg`}
                       alt={`תמונה ${num}`}
                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                       fallbackText={`גלריה ${num}`}
                     />
                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                        <span className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full font-bold tracking-wider flex items-center gap-2 border border-white/30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <ExternalLink size={16} /> הגדל
                        </span>
                     </div>
                   </div>
                 ))}
               </div>
             </Reveal>
           </div>
        </section>

        <section id="faq" className="py-24 bg-slate-50 scroll-mt-20">
          <div className="container mx-auto px-4 max-w-4xl">
            <Reveal>
              <h2 className="text-4xl font-black text-center mb-16 text-slate-900">שאלות נפוצות</h2>
              <div className="space-y-4">
                {FAQ_DATA.map((item) => (
                  <div key={item.id} className={`group rounded-2xl transition-all duration-300 border ${expandedFAQ === item.id ? 'bg-white border-blue-200 shadow-lg ring-1 ring-blue-100' : 'bg-white border-transparent hover:border-slate-200'}`}>
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === item.id ? null : item.id)}
                      className="w-full text-right p-6 flex justify-between items-center font-bold text-lg text-slate-800"
                    >
                      <span className="group-hover:text-blue-700 transition-colors">{item.question}</span>
                      <div className={`p-2 rounded-full bg-slate-50 text-slate-400 transition-all duration-300 ${expandedFAQ === item.id ? 'rotate-180 bg-blue-50 text-blue-600' : ''}`}>
                         <ChevronDown size={20} />
                      </div>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedFAQ === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="px-6 pb-8 text-slate-600 leading-relaxed text-lg border-t border-gray-50 pt-4">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="donate" className="py-24 bg-white relative overflow-hidden scroll-mt-20">
           <div className="absolute right-0 top-0 w-1/3 h-full bg-yellow-50/50 skew-x-12 origin-top-right z-0"></div>
           
           <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
              <Reveal>
                <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-600 to-blue-800 p-4 rounded-2xl shadow-xl text-yellow-400">
                     <Users size={40} />
                  </div>
                  
                  <h2 className="text-4xl font-black text-slate-900 mb-6 mt-8">שותפים לדרך</h2>
                  <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                    תרומתכם מאפשרת לנו להמשיך לגדל דור של תלמידי חכמים ומנהיגים. <br/>היו שותפים באש קודש!
                  </p>
                  
                  <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 text-right shadow-inner">
                     <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
                       <div className="bg-blue-100 p-2 rounded-lg text-blue-700"><Users size={20} /></div>
                       <h3 className="font-bold text-slate-700 text-lg">פרטי העברה בנקאית</h3>
                     </div>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 text-lg mb-8">
                        <div>
                           <div className="text-sm text-slate-500 mb-1">בנק</div>
                           <div className="font-bold text-slate-900">יהב (4)</div>
                        </div>
                        <div>
                           <div className="text-sm text-slate-500 mb-1">סניף</div>
                           <div className="font-bold text-slate-900">117</div>
                        </div>
                        <div className="sm:col-span-2">
                           <div className="text-sm text-slate-500 mb-1">מספר חשבון</div>
                           <div className="font-mono text-3xl font-black text-blue-900 flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm w-fit">
                              160164
                              <button 
                                onClick={handleCopy}
                                className={`text-sm px-3 py-1.5 rounded-lg transition-all flex items-center gap-2 font-sans font-bold ${copied ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                              >
                                {copied ? <><Check size={16} /> הועתק</> : <><Copy size={16} /> העתק</>}
                              </button>
                           </div>
                        </div>
                     </div>
                     <div className="text-center bg-blue-50 p-4 rounded-xl">
                        <a href="mailto:eitan.benisty123@gmail.com" className="text-blue-700 font-bold hover:underline flex items-center justify-center gap-2">
                          <Send size={18} />
                          לשליחת אישור העברה לחצו כאן
                        </a>
                     </div>
                  </div>
                </div>
              </Reveal>
           </div>
        </section>

        <section id="contact" className="py-24 bg-slate-900 text-white relative scroll-mt-20 border-t border-slate-800">
          <div className="container mx-auto px-4 max-w-6xl">
            <Reveal>
              <div className="grid md:grid-cols-2 gap-16 items-start">
                 <div>
                    <span className="text-yellow-400 font-bold tracking-wider uppercase text-sm mb-4 block">יצירת קשר</span>
                    <h2 className="text-5xl font-black mb-8">בואו לבקר אותנו</h2>
                    <p className="text-slate-400 text-xl mb-12 leading-relaxed">
                      אנחנו מזמינים אתכם להתרשם מהאווירה המיוחדת, לפגוש את הצוות והתלמידים ולהיות חלק מהמשפחה.
                    </p>
                    
                    <div className="space-y-8 mb-8">
                      <div className="flex items-start gap-6 group">
                         <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-blue-600 transition-colors"><MapPin size={28} className="text-yellow-400 group-hover:text-white" /></div>
                         <div>
                            <h4 className="font-bold text-xl mb-2">הכתובת שלנו</h4>
                            <p className="text-slate-400 text-lg">רחוב התלמוד 2, באר שבע</p>
                         </div>
                      </div>
                      
                      <div className="flex items-start gap-6 group">
                         <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-blue-600 transition-colors"><Phone size={28} className="text-yellow-400 group-hover:text-white" /></div>
                         <div>
                            <h4 className="font-bold text-xl mb-2">טלפונים לרישום</h4>
                            <div className="space-y-2 text-slate-400 text-lg">
                              <p>הרב רחמים: <a href="tel:0525665496" className="hover:text-white transition-colors border-b border-slate-700 hover:border-yellow-400 pb-0.5">052-5665496</a></p>
                              <p>הרב אברהם: <a href="tel:0527833690" className="hover:text-white transition-colors border-b border-slate-700 hover:border-yellow-400 pb-0.5">052-7833690</a></p>
                            </div>
                         </div>
                      </div>
                    </div>
                 </div>
                 
                 <div className="h-[450px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-slate-800 grayscale hover:grayscale-0 transition-all duration-700 transform hover:rotate-1">
                    <iframe 
                      title="מפת הגעה לישיבה"
                      src="https://maps.google.com/maps?q=%D7%94%D7%AA%D7%9C%D7%9E%D7%95%D7%93%202,%20%D7%91%D7%90%D7%A8%20%D7%A9%D7%91%D7%A2&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                      width="100%" 
                      height="100%" 
                      style={{border:0}} 
                      allowFullScreen 
                      loading="lazy"
                    ></iframe>
                 </div>
              </div>
            </Reveal>
          </div>
        </section>

      </main>

      <footer className="bg-slate-950 text-slate-400 py-12 text-center border-t border-slate-900">
        <div className="container mx-auto px-4">
           <div className="flex items-center justify-center gap-2 mb-8 opacity-50 grayscale hover:grayscale-0 transition-all">
              <ImageWithFallback src="./images/logo.png" alt="logo" className="h-8 w-auto" />
              <span className="font-bold text-xl text-white">אש קודש</span>
           </div>
           <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm font-medium">
             <button onClick={() => handleNavClick('home')} className="hover:text-yellow-400 transition-colors">ראשי</button>
             <button onClick={() => handleNavClick('features')} className="hover:text-yellow-400 transition-colors">ייחודיות</button>
             <button onClick={() => handleNavClick('contact')} className="hover:text-yellow-400 transition-colors">צור קשר</button>
             <button onClick={() => handleNavClick('donate')} className="hover:text-yellow-400 transition-colors">תרומות</button>
           </div>
           <p className="text-xs text-slate-600">© {new Date().getFullYear()} ישיבת אש קודש. כל הזכויות שמורות.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;