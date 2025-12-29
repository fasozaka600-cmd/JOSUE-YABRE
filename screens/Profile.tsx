
import React from 'react';
import { User } from '../types';

interface Props {
  user: User | null;
  onBack: () => void;
  onLogout: () => void;
}

const Profile: React.FC<Props> = ({ user, onBack, onLogout }) => {
  return (
    <div className="flex-1 bg-gray-50 flex flex-col h-screen animate-fade-in">
      <header className="px-6 pt-12 pb-6 bg-white flex items-center gap-4">
        <button onClick={onBack} className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center active:scale-90 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Mon Profil</h2>
      </header>

      <div className="p-10 flex flex-col items-center">
        <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl mb-6">
          <img src="https://picsum.photos/seed/zaka/200/200" className="w-full h-full object-cover" alt="" />
        </div>
        <h3 className="text-3xl font-black text-slate-900">{user?.firstName} {user?.lastName}</h3>
        <p className="text-emerald-600 font-bold text-lg mb-10">+226 {user?.phone}</p>

        <div className="w-full space-y-4">
           {[
             { label: 'Mes Annonces', icon: '🏠', count: 0 },
             { label: 'Favoris', icon: '❤️', count: 0 },
             { label: 'Paramètres', icon: '⚙️' }
           ].map((item, i) => (
             <button key={i} className="w-full bg-white p-6 rounded-[2rem] flex items-center justify-between shadow-sm active:scale-[0.98] transition-all">
                <div className="flex items-center gap-4">
                   <span className="text-2xl">{item.icon}</span>
                   <span className="font-black text-slate-700">{item.label}</span>
                </div>
                {item.count !== undefined && (
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-black text-slate-400">{item.count}</span>
                )}
             </button>
           ))}
        </div>

        <button 
          onClick={onLogout}
          className="mt-20 text-red-500 font-black px-10 py-4 rounded-2xl bg-red-50 active:scale-95 transition-all"
        >
          Déconnexion
        </button>
      </div>
    </div>
  );
};

export default Profile;
