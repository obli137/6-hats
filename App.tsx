
import React, { useState, useEffect, useCallback } from 'react';
// Added ShieldAlert to the imports from lucide-react
import { Mic, Send, Trash2, Share2, ArrowRight, Loader2, History as HistoryIcon, HelpCircle, ShieldAlert } from 'lucide-react';
import Layout from './components/Layout';
import HatCard from './components/HatCard';
import { AppView, AnalysisResponse, AnalysisHistory } from './types';
import { generateSixHatsAnalysis } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [problem, setProblem] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AnalysisResponse[]>([]);
  const [history, setHistory] = useState<AnalysisHistory[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Persistence
  useEffect(() => {
    const savedHistory = localStorage.getItem('6hats_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveToHistory = useCallback((newResults: AnalysisResponse[], problemText: string) => {
    const newEntry: AnalysisHistory = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      problem: problemText,
      results: newResults
    };
    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('6hats_history', JSON.stringify(updatedHistory));
  }, [history]);

  const handleAnalyze = async () => {
    if (!problem.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await generateSixHatsAnalysis(problem);
      setResults(data);
      saveToHistory(data, problem);
      setView('results');
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado');
    } finally {
      setLoading(false);
    }
  };

  const deleteHistoryItem = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    localStorage.setItem('6hats_history', JSON.stringify(updated));
  };

  const handleShare = () => {
    const text = results.map(r => `${r.hat.toUpperCase()}: ${r.content}`).join('\n\n');
    if (navigator.share) {
      navigator.share({
        title: 'Mi análisis de 6 Sombreros',
        text: `Problema: ${problem}\n\n${text}`,
      }).catch(console.error);
    } else {
      alert('Contenido copiado al portapapeles (Simulado)');
      navigator.clipboard.writeText(text);
    }
  };

  // Basic Web Speech API Implementation for "Voice Support"
  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Tu navegador no soporta reconocimiento de voz.');
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setProblem(prev => prev ? `${prev} ${transcript}` : transcript);
    };

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <div className="flex flex-col gap-8 py-4 animate-in fade-in duration-500">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl mx-auto flex items-center justify-center shadow-inner">
                <HelpCircle size={40} />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Toma mejores decisiones</h2>
              <p className="text-slate-500 text-sm px-6">
                Utiliza el método de los 6 Sombreros de Edward de Bono para analizar cualquier problema desde todas las perspectivas posibles.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 px-2">
              {[
                { label: 'Blanco', color: 'bg-slate-100 text-slate-600' },
                { label: 'Rojo', color: 'bg-red-500 text-white' },
                { label: 'Negro', color: 'bg-zinc-900 text-white' },
                { label: 'Amarillo', color: 'bg-amber-400 text-amber-950' },
                { label: 'Verde', color: 'bg-emerald-500 text-white' },
                { label: 'Azul', color: 'bg-blue-600 text-white' },
              ].map((h) => (
                <div key={h.label} className={`${h.color} p-3 rounded-2xl text-xs font-bold text-center shadow-sm`}>
                  {h.label}
                </div>
              ))}
            </div>

            <button 
              onClick={() => setView('input')}
              className="mt-4 mx-4 bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg active:scale-95"
            >
              Empezar Análisis <ArrowRight size={20} />
            </button>
          </div>
        );

      case 'input':
        return (
          <div className="flex flex-col gap-6 py-4 animate-in slide-in-from-bottom duration-300">
            <div>
              <h2 className="text-xl font-bold text-slate-800">¿Qué te preocupa?</h2>
              <p className="text-sm text-slate-500">Describe tu situación o dilema para analizarlo.</p>
            </div>

            <div className="relative">
              <textarea
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Ej: ¿Debería mudarme a otra ciudad para un nuevo trabajo?"
                className="w-full h-48 p-5 bg-slate-50 border-2 border-slate-200 rounded-3xl focus:border-blue-400 focus:outline-none transition-all text-slate-800 resize-none shadow-inner"
              />
              <button 
                onClick={toggleListening}
                className={`absolute bottom-4 right-4 p-3 rounded-full transition-all shadow-md ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
              >
                <Mic size={20} />
              </button>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs flex gap-2 items-center">
                <ShieldAlert size={16} /> {error}
              </div>
            )}

            <button 
              onClick={handleAnalyze}
              disabled={loading || !problem.trim()}
              className="bg-zinc-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-black transition-colors shadow-lg active:scale-95"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" /> Analizando con IA...
                </>
              ) : (
                <>
                  Analizar con 6 Sombreros <Send size={20} />
                </>
              )}
            </button>
          </div>
        );

      case 'results':
        return (
          <div className="flex flex-col gap-4 py-4 animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-2 px-2">
              <h2 className="text-xl font-bold text-slate-800">Resultados</h2>
              <button 
                onClick={handleShare}
                className="p-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors"
              >
                <Share2 size={18} />
              </button>
            </div>
            
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl mb-2 italic text-sm text-blue-700">
              "{problem}"
            </div>

            {results.map((res, index) => (
              <div key={res.hat} className="animate-in slide-in-from-bottom duration-500" style={{ animationDelay: `${index * 150}ms` }}>
                <HatCard analysis={res} />
              </div>
            ))}

            <button 
              onClick={() => {
                setProblem('');
                setResults([]);
                setView('input');
              }}
              className="mt-6 border-2 border-slate-200 text-slate-500 font-bold py-4 rounded-2xl hover:bg-slate-50 transition-colors mb-12"
            >
              Nuevo Análisis
            </button>
          </div>
        );

      case 'history':
        return (
          <div className="flex flex-col gap-6 py-4 animate-in slide-in-from-left duration-300">
            <h2 className="text-xl font-bold text-slate-800">Historial</h2>
            
            {history.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-4">
                <HistoryIcon size={48} opacity={0.3} />
                <p className="text-sm">No tienes análisis guardados.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((item) => (
                  <div key={item.id} className="bg-white border p-4 rounded-2xl shadow-sm flex justify-between items-start group">
                    <div 
                      className="flex-1 cursor-pointer"
                      onClick={() => {
                        setProblem(item.problem);
                        setResults(item.results);
                        setView('results');
                      }}
                    >
                      <p className="text-[10px] text-slate-400 font-medium mb-1">
                        {new Date(item.timestamp).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </p>
                      <p className="text-sm font-semibold text-slate-800 line-clamp-2">{item.problem}</p>
                    </div>
                    <button 
                      onClick={() => deleteHistoryItem(item.id)}
                      className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout activeView={view} onViewChange={setView}>
      {renderView()}
    </Layout>
  );
};

export default App;
