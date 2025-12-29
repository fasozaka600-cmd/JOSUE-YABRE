
import React from 'react';

const Onboarding: React.FC<{onFinish: () => void}> = ({ onFinish }) => {
  return (
    <div className="h-screen bg-emerald-600 flex flex-col relative overflow-hidden">
      {/* Abstract Design Elements */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -left-20 w-64 h-64 bg-emerald-500 rounded-full blur-3xl"></div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center z-10">
        <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-[2rem] flex items-center justify-center mb-10 shadow-2xl border border-white/20">
           <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
        </div>
        <h1 className="text-5xl font-black text-white mb-6 tracking-tighter leading-none">Faso Proprio</h1>
        <p className="text-emerald-50 text-xl font-medium leading-relaxed">
          Trouvez votre prochain foyer sans <span className="font-black underline decoration-white/40">aucune commission</span>.
        </p>
      </div>

      <div className="p-10 z-10">
        <button 
          onClick={onFinish}
          className="w-full bg-white text-emerald-700 py-6 rounded-[2rem] font-black text-lg shadow-2xl active:scale-95 transition-all"
        >
          Commencer
        </button>
        <p className="text-center text-emerald-100 text-[10px] mt-6 font-bold uppercase tracking-widest opacity-60">100% BURKINABÈ • 100% GRATUIT</p>
      </div>
    </div>
  );
};

export default Onboarding;
