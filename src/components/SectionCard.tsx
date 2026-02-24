import { motion } from 'motion/react';
import { LucideIcon, ArrowLeft } from 'lucide-react';
import React from 'react';

interface SectionCardProps {
  title: string;
  description: string;
  summary: string;
  icon: LucideIcon;
  onClick: () => void;
  index: number;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, description, summary, icon: Icon, onClick, index }) => {
  return (
    <div className="relative flex items-start gap-8">
      {/* Timeline visual indication */}
      <div className="absolute top-0 bottom-0 right-[-41px] md:right-[-57px] flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm z-10 mt-8"></div>
        {/* Line is handled by parent container or we can do it here, but parent is cleaner for continuous line */}
      </div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ x: -5, transition: { duration: 0.2 } }}
        onClick={onClick}
        className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-xl border border-slate-100 cursor-pointer transition-all duration-300 flex flex-col relative overflow-hidden w-full"
      >
        <div className="absolute top-0 right-0 w-1 h-full bg-blue-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
        
        <div className="flex items-start gap-4 mb-4">
          <div className="p-3 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors shrink-0">
            <Icon className="w-6 h-6 text-slate-700 group-hover:text-blue-600 transition-colors" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
              {title}
            </h3>
            <p className="text-slate-500 text-sm font-medium">
              {description}
            </p>
          </div>
        </div>
        
        <p className="text-slate-600 leading-relaxed mb-6 pl-4 border-r-2 border-slate-100 pr-4">
          {summary}
        </p>
        
        <div className="flex items-center text-blue-600 font-medium text-sm mt-auto group-hover:translate-x-[-4px] transition-transform">
          <span>קרא עוד</span>
          <ArrowLeft className="w-4 h-4 mr-2" />
        </div>
      </motion.div>
    </div>
  );
};

export default SectionCard;
