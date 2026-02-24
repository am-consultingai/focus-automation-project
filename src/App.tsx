import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionCard from './components/SectionCard';
import DetailModal from './components/DetailModal';
import { SECTIONS, Section } from './data';

export default function App() {
  const [selectedSection, setSelectedSection] = useState<Section | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 font-sans" dir="rtl">
      <Header />
      
      <main>
        <Hero />
        
        <section className="max-w-4xl mx-auto px-4 md:px-8 py-16">
          <div className="relative border-r-2 border-slate-200 pr-8 md:pr-12 space-y-12 pb-12">
            {SECTIONS.map((section, index) => (
              <SectionCard
                key={section.id}
                title={section.title}
                description={section.shortDescription}
                summary={section.summary}
                icon={section.icon}
                index={index}
                onClick={() => setSelectedSection(section)}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} AM Consulting. All rights reserved.
          </p>
        </div>
      </footer>

      {selectedSection && (
        <DetailModal 
          section={selectedSection} 
          onClose={() => setSelectedSection(null)} 
        />
      )}
    </div>
  );
}
