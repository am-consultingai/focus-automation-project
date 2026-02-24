import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-slate-50 pt-10 pb-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="order-2 lg:order-1 text-right"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
            אוטומציה של תהליך <span className="text-blue-600">מסמך הנמקה</span> והפקת הצעת ערך
          </h1>
          
          <p className="text-lg text-slate-600 mb-8 leading-relaxed text-justify pl-4">
            <strong>הדיגיטציה:</strong> מעבר מאוטומציה של תהליך מסמך הנמקה והפקת הצעת ערך ללקוח — מניהול ידני של קבצים ותהליכים — למערכת מונחית אירועים, מאובטחת ומותאמת רגולטורית. <strong>am consulting</strong> מובילה את המימוש בשלבים (מ־Landing Zone ו־Compliance ועד Frontend, אורקסטרציה ואינטליגנציה), תוך שילוב סטק front-end מודרני עם AWS כדי להבטיח עמידה בחוק הגנת הפרטיות וברגולציית רשות הביטוח. כך <strong>פוקוס</strong> משיגה יעילות תפעולית, חוויית לקוח משופרת ושליטה בסיכון — עם ליווי מקצה לקצה מצד am consulting מהאסטרטגיה ועד היישום.
          </p>

          <div className="flex flex-col items-start gap-2 mb-8">
             <h3 className="text-2xl font-bold text-blue-700">כך נראית הצלחה</h3>
             <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
             >
                <ArrowDown className="w-8 h-8 text-blue-600" />
             </motion.div>
          </div>

          <div className="flex flex-wrap gap-4">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">AWS Israel Region</span>
            <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">Data Residency</span>
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">GenAI</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="order-1 lg:order-2 relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 aspect-video">
            <img 
              src="https://github.com/israelichamberit-cmd/images/blob/main/focus/meeting.png?raw=true" 
              alt="Team Meeting" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -z-10 top-10 -right-10 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-purple-200 rounded-full blur-3xl opacity-30"></div>
        </motion.div>

      </div>
    </section>
  );
}
