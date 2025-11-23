import React, { useEffect, useState } from 'react';
import { fetchVaccineDetails } from '../services/geminiService';
import { VaccineDetail } from '../types';
import { ShieldCheck, AlertTriangle, CalendarDays, Baby } from './Icons';
import { FALLBACK_VACCINE_DATA } from '../constants';

interface Props {
  vaccineName: string;
  onBack: () => void;
}

const DetailRow = ({ label, value, icon }: { label: string, value: React.ReactNode, icon: React.ReactNode }) => (
  <div className="mb-6 border-b border-slate-100 pb-6 last:border-0">
    <div className="flex items-center gap-2 text-teal-700 font-semibold mb-2">
      {icon}
      <h3 className="uppercase tracking-wide text-sm">{label}</h3>
    </div>
    <div className="text-slate-700 leading-relaxed pl-8">
      {value}
    </div>
  </div>
);

export const VaccineDetailView: React.FC<Props> = ({ vaccineName, onBack }) => {
  const [data, setData] = useState<VaccineDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchVaccineDetails(vaccineName)
      .then(res => {
        if (mounted) {
          setData(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) {
          setError(true);
          setLoading(false);
        }
      });
    
    return () => { mounted = false; };
  }, [vaccineName]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 animate-pulse">
        <div className="w-16 h-16 bg-teal-100 rounded-full mb-4 flex items-center justify-center">
            <ShieldCheck className="w-8 h-8 text-teal-500" />
        </div>
        <p className="text-teal-600 font-medium">Consulting medical database...</p>
      </div>
    );
  }

  // If error, we might show fallback for demo purposes or just an error message
  const displayData = error ? FALLBACK_VACCINE_DATA : data!;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-teal-600 text-white p-8">
          <h1 className="text-3xl font-bold mb-2">{displayData.name}</h1>
          <p className="text-teal-100 opacity-90 text-lg">{displayData.prevents}</p>
        </div>
        
        <div className="p-8">
            {error && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-amber-800 text-sm">
                    Network error. Showing example data for demonstration.
                </div>
            )}
          <DetailRow 
            icon={<ShieldCheck className="w-5 h-5" />}
            label="Effectiveness"
            value={<span className="font-medium text-teal-800 bg-teal-50 px-3 py-1 rounded-full">{displayData.effectiveness}</span>}
          />

          <DetailRow 
            icon={<CalendarDays className="w-5 h-5" />}
            label="Schedule"
            value={displayData.schedule}
          />

          <DetailRow 
            icon={<Baby className="w-5 h-5" />}
            label="Exposure Risk"
            value={displayData.exposure}
          />

          <DetailRow 
            icon={<AlertTriangle className="w-5 h-5" />}
            label="Components / Ingredients"
            value={displayData.ingredients}
          />

          <DetailRow 
            icon={<AlertTriangle className="w-5 h-5" />}
            label="Common Side Effects"
            value={
              <ul className="list-disc list-inside space-y-1">
                {displayData.sideEffects.map((effect, idx) => (
                  <li key={idx}>{effect}</li>
                ))}
              </ul>
            }
          />
        </div>
      </div>
    </div>
  );
};
