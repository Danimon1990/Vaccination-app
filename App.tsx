import React, { useState } from 'react';
import { ViewState } from './types';
import { CORE_VACCINES_LIST } from './constants';
import { VaccineDetailView } from './components/VaccineDetailView';
import { TimelineView } from './components/TimelineView';
import { GenericContentView } from './components/GenericContentView';
import { ChatAssistant } from './components/ChatAssistant';
import { Baby, ShieldCheck, AlertTriangle, CalendarDays, ChevronLeft, MessageCircle } from './components/Icons';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [selectedVaccine, setSelectedVaccine] = useState<string | null>(null);

  const handleVaccineClick = (vaccine: string) => {
    setSelectedVaccine(vaccine);
    setView(ViewState.VACCINE_DETAIL);
  };

  const goHome = () => {
    setView(ViewState.HOME);
    setSelectedVaccine(null);
  };

  const renderContent = () => {
    switch (view) {
      case ViewState.VACCINE_LIST:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
             <div className="md:col-span-2 mb-6">
                <h2 className="text-3xl font-bold text-slate-800">Core Childhood Vaccines</h2>
                <p className="text-slate-500">Select a vaccine to view detailed CDC information.</p>
             </div>
            {CORE_VACCINES_LIST.map((v) => (
              <button
                key={v}
                onClick={() => handleVaccineClick(v)}
                className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all text-left group"
              >
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-lg text-slate-800 group-hover:text-blue-700">{v}</span>
                    <ShieldCheck className="text-slate-300 group-hover:text-blue-500 w-6 h-6" />
                </div>
              </button>
            ))}
          </div>
        );
      case ViewState.VACCINE_DETAIL:
        return selectedVaccine ? (
          <VaccineDetailView vaccineName={selectedVaccine} onBack={() => setView(ViewState.VACCINE_LIST)} />
        ) : null;
      case ViewState.SCHEDULE:
        return <TimelineView />;
      case ViewState.LAWS:
        return <GenericContentView title="US Vaccine Laws & Requirements" topic="current US vaccine laws and requirements for school entry by state, and types of exemptions (medical, religious, philosophical)" />;
      case ViewState.RISKS:
        return <GenericContentView title="Risks of Not Vaccinating" topic="the specific health risks of not vaccinating children, herd immunity, and potential complications of vaccine-preventable diseases" />;
      case ViewState.CHAT:
        return (
            <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Ask the Vaccine Assistant</h2>
                <ChatAssistant />
            </div>
        );
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <MenuCard
              title="US Vaccine Laws"
              description="Requirements for school entry & exemptions."
              icon={<ShieldCheck className="w-8 h-8" />}
              colorClass="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border-indigo-200"
              onClick={() => setView(ViewState.LAWS)}
            />
            <MenuCard
              title="7 Core Vaccines"
              description="Detailed info on DTaP, MMR, Polio & more."
              icon={<Baby className="w-8 h-8" />}
              colorClass="bg-teal-50 text-teal-600 hover:bg-teal-100 border-teal-200"
              onClick={() => setView(ViewState.VACCINE_LIST)}
            />
            <MenuCard
              title="Schedule Timeline"
              description="CDC recommended timeline from birth."
              icon={<CalendarDays className="w-8 h-8" />}
              colorClass="bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-200"
              onClick={() => setView(ViewState.SCHEDULE)}
            />
            <MenuCard
              title="Risks of Not Vaccinating"
              description="Understand the dangers of skipping doses."
              icon={<AlertTriangle className="w-8 h-8" />}
              colorClass="bg-amber-50 text-amber-600 hover:bg-amber-100 border-amber-200"
              onClick={() => setView(ViewState.RISKS)}
            />
            <MenuCard
                title="Ask Assistant"
                description="Have a specific question? Ask AI."
                icon={<MessageCircle className="w-8 h-8" />}
                colorClass="bg-violet-50 text-violet-600 hover:bg-violet-100 border-violet-200 md:col-span-2"
                onClick={() => setView(ViewState.CHAT)}
            />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={goHome}>
            <div className="bg-blue-600 p-2 rounded-lg">
                <Baby className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">VaxGuide</span>
          </div>
          {view !== ViewState.HOME && (
            <button 
                onClick={() => view === ViewState.VACCINE_DETAIL ? setView(ViewState.VACCINE_LIST) : goHome()}
                className="text-sm font-medium text-slate-500 hover:text-blue-600 flex items-center gap-1"
            >
                <ChevronLeft className="w-4 h-4" />
                Back
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="text-center text-slate-400 text-sm py-8 border-t border-slate-200 mt-8">
        <p>Information is based on US CDC guidelines. Always consult a pediatrician.</p>
      </footer>
    </div>
  );
};

interface MenuCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  colorClass: string;
  onClick: () => void;
}

const MenuCard: React.FC<MenuCardProps> = ({ title, description, icon, colorClass, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-start p-8 rounded-2xl border transition-all duration-200 hover:shadow-lg hover:-translate-y-1 ${colorClass.replace('bg-', 'bg-opacity-40 ')}`}
  >
    <div className={`p-4 rounded-xl mb-4 ${colorClass.split(' ')[0]} ${colorClass.split(' ')[1]}`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2 text-slate-800">{title}</h3>
    <p className="text-slate-600 text-left leading-relaxed">{description}</p>
  </button>
);

export default App;
