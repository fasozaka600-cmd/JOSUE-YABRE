
import React, { useState } from 'react';
import { User } from '../types';

const Auth: React.FC<{onComplete: (u: User) => void}> = ({ onComplete }) => {
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '' });

  const isFormValid = form.firstName && form.lastName && form.phone;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onComplete(form);
    }
  };

  return (
    <div className="flex-1 bg-white p-10 flex flex-col animate-fade-in overflow-y-auto no-scrollbar">
      <div className="mt-16 mb-12">
        <div className="w-16 h-2 bg-emerald-500 rounded-full mb-6"></div>
        <h2 className="text-4xl font-black text-slate-900 leading-tight">Créez votre profil Faso Proprio</h2>
        <p className="text-slate-400 mt-4 font-medium">C'est gratuit, rapide et sans commission.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 flex-1">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Prénom</label>
            <input 
              className="w-full bg-gray-50 rounded-2xl p-5 font-bold outline-none ring-emerald-500/20 focus:ring-4 transition-all" 
              placeholder="Ex: Abdoulaye"
              value={form.firstName}
              onChange={e => setForm({...form, firstName: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Nom de famille</label>
            <input 
              className="w-full bg-gray-50 rounded-2xl p-5 font-bold outline-none ring-emerald-500/20 focus:ring-4 transition-all" 
              placeholder="Ex: Traoré"
              value={form.lastName}
              onChange={e => setForm({...form, lastName: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Numéro de téléphone</label>
            <div className="flex gap-2">
               <div className="bg-gray-100 p-5 rounded-2xl font-black text-slate-400 flex items-center">+226</div>
               <input 
                type="tel"
                className="flex-1 bg-gray-50 rounded-2xl p-5 font-bold outline-none ring-emerald-500/20 focus:ring-4 transition-all" 
                placeholder="70 00 00 00"
                value={form.phone}
                onChange={e => setForm({...form, phone: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button 
            type="submit"
            disabled={!isFormValid}
            className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-lg shadow-xl disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none transition-all active:scale-95"
          >
            Rejoindre Faso Proprio
          </button>
          <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-6">
            Zéro commission • Zéro vérification
          </p>
        </div>
      </form>
    </div>
  );
};

export default Auth;
