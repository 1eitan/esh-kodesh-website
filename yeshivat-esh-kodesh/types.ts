export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SederDetail {
  time: string;
  activity: string;
}

export interface Seder {
  title: string;
  subtitle: string;
  details: SederDetail[];
}

export interface Testimonial {
  id: number;
  content: string;
  author: string;
  role: string;
}

export type SederKey = 'morning' | 'afternoon' | 'evening';

export enum Role {
  USER = 'user',
  MODEL = 'model'
}

export interface Message {
  role: Role;
  content: string;
  timestamp: Date;
}

export const SEDER_DATA: Record<SederKey, Seder> = {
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

export const FAQ_DATA: FAQItem[] = [
  { id: 'faq1', question: 'האם הישיבה היא ישיבת פנימייה?', answer: 'כן, הישיבה פועלת במתכונת פנימייה מלאה, המאפשרת לתלמידים לחוות חיי קהילה תורניים שלמים. הפנימייה מספקת סביבה חמה, תומכת ומפוקחת לכל אורך ימות השבוע.' },
  { id: 'faq2', question: 'איזו תעודת בגרות ניתן להשלים בישיבה?', answer: 'התלמידים ניגשים לבחינות בגרות מלאות ואיכותיות, כולל 4-5 יחידות במקצועות הליבה (מתמטיקה ואנגלית), ולמעוניינים גם מגמת פיזיקה או מדעי המחשב. התוכנית מותאמת באופן אישי לכל תלמיד.' },
  { id: 'faq3', question: 'איך מתבצע תהליך הקבלה לישיבה?', answer: 'תהליך הקבלה כולל ראיון אישי עם ראש הישיבה, מבחן קבלה תורני וכללי, וקבלת המלצות. אנו מחפשים תלמידים בעלי רצון להתמדה ויראת שמים. ההרשמה לכיתה ט\' בעיצומה!' },
  { id: 'faq4', question: 'מהם שכר הלימוד ועלויות הפנימייה?', answer: 'שכר הלימוד והפנימייה מסובסדים. לפרטים מדויקים אודות עלויות והסדרי תשלום, יש ליצור קשר ישירות עם מנהל הישיבה בטלפון 052-5665496.' },
  { id: 'faq5', question: 'היכן הישיבה ממוקמת ומה לגבי תחבורה?', answer:'הישיבה ממוקמת בשכונה מרכזית בבאר שבע (רחוב התלמוד 2). יש גישה נוחה לתחבורה ציבורית (תחנת רכבת מרכז/אוטובוסים).' },
  { id: 'faq6', question: 'האם מותר להשתמש בסמארטפון או מכשיר אינטרנט בישיבה?', answer: 'כחלק מחזון הישיבה לשמירה על קדושת הזמן ומיקוד מלא בלימוד, השימוש במכשירי סמארטפון או מכשירים עם גישה לאינטרנט אסור לחלוטין. התלמידים מורשים להחזיק טלפון כשר (מכשיר נוקיה פשוט) . זהו יסוד משמעותי בסדר היום הרוחני שלנו.' }
];