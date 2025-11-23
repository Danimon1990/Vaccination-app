import React, { useEffect, useState } from 'react';
import { fetchGeneralInfo } from '../services/geminiService';

interface Props {
  topic: string;
  title: string;
}

export const GenericContentView: React.FC<Props> = ({ topic, title }) => {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchGeneralInfo(topic)
      .then(setContent)
      .finally(() => setLoading(false));
  }, [topic]);

  if (loading) {
    return (
        <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-400">Researching topic...</p>
        </div>
    );
  }

  // Simple markdown-like rendering for basic headers and lists
  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-slate-800 mt-8 mb-4 pb-2 border-b border-slate-200">{line.replace('## ', '')}</h2>;
      if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold text-slate-900 mb-6">{line.replace('# ', '')}</h1>;
      if (line.startsWith('* ') || line.startsWith('- ')) return <li key={i} className="ml-4 mb-2 text-slate-700">{line.replace(/^[\*\-]\s/, '')}</li>;
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} className="mb-4 text-slate-700 leading-relaxed text-lg">{line}</p>;
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-slate-200">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-8">{title}</h1>
      <div className="prose prose-blue max-w-none">
        {renderContent(content)}
      </div>
    </div>
  );
};
