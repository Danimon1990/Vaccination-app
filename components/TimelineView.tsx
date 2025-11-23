import React, { useEffect, useState } from 'react';
import { fetchVaccineSchedule } from '../services/geminiService';
import { TimelineItem } from '../types';
import { CalendarDays } from './Icons';

export const TimelineView: React.FC = () => {
  const [schedule, setSchedule] = useState<TimelineItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVaccineSchedule()
      .then(setSchedule)
      .catch(err => {
          console.error(err);
          // Static fallback if API fails
          setSchedule([
              { age: "Birth", vaccines: ["HepB"], description: "First dose of Hepatitis B" },
              { age: "2 Months", vaccines: ["DTaP", "RV", "Hib", "IPV", "PCV13", "HepB"], description: "First round of primary series" },
              { age: "4 Months", vaccines: ["DTaP", "RV", "Hib", "IPV", "PCV13"], description: "Second dose of primary series" },
              { age: "6 Months", vaccines: ["DTaP", "IPV", "PCV13", "HepB", "Influenza"], description: "Third dose series + Annual Flu Shot starts" },
              { age: "12-15 Months", vaccines: ["MMR", "Varicella", "HepA", "Hib", "PCV13"], description: "First live virus vaccines" }
          ]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-800">Recommended Schedule</h2>
        <p className="text-slate-500 mt-2">Standard US CDC Immunization Schedule (Birth - 6 Years)</p>
      </div>

      <div className="relative border-l-4 border-blue-200 ml-6 space-y-12">
        {schedule.map((item, index) => (
          <div key={index} className="relative pl-8 group">
            {/* Dot */}
            <div className="absolute -left-[13px] top-1 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-sm group-hover:scale-110 transition-transform"></div>
            
            {/* Content Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 border-b border-slate-100 pb-2">
                <h3 className="text-xl font-bold text-blue-900">{item.age}</h3>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1 mt-1 sm:mt-0">
                    <CalendarDays className="w-3 h-3" />
                    Checkup
                </span>
              </div>
              
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {item.vaccines.map((vax) => (
                    <span key={vax} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-semibold rounded-lg border border-blue-100">
                      {vax}
                    </span>
                  ))}
                </div>
              </div>
              
              <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
