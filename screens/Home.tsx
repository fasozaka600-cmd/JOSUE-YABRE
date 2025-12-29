
import React, { useState } from 'react';
import { PropertyListing } from '../types';
import ListingCard from '../components/ListingCard';

interface Props {
  listings: PropertyListing[];
  onSelect: (p: PropertyListing) => void;
  onProfile: () => void;
  onCreate: () => void;
}

const Home: React.FC<Props> = ({ listings, onSelect, onProfile, onCreate }) => {
  const [activeTab, setActiveTab] = useState('Tous');
  const [search, setSearch] = useState('');
  
  const tabs = ['Tous', 'Maison', 'Villa', 'Appartement', 'Terrain'];
  
  const filtered = listings.filter(l => 
    (activeTab === 'Tous' || l.type === activeTab) &&
    (l.title.toLowerCase().includes(search.toLowerCase()) || l.neighborhood.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden bg-white">
      {/* Header Premium */}
      <header className="px-6 pt-12 pb-4 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Faso Proprio</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <p className="text-emerald-600 text-[10px] font-bold uppercase tracking-wider">Plateforme 100% Gratuite</p>
            </div>
          </div>
          <button onClick={onProfile} className="w-12 h-12 rounded-2xl bg-gray-100 overflow-hidden border-2 border-white shadow-sm active:scale-90 transition-transform">
            <img src="https://picsum.photos/seed/zaka/100/100" alt="Avatar" />
          </button>
        </div>

        {/* Barre de Recherche */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <input 
            type="text" 
            placeholder="Rechercher un quartier, une zone..."
            className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 ring-emerald-500/20 text-sm font-medium transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Filtres Horizontaux */}
        <div className="flex overflow-x-auto gap-3 no-scrollbar py-2">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === tab ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-gray-100 text-slate-500 hover:bg-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* Flux d'annonces */}
      <div className="flex-1 overflow-y-auto px-6 pb-28 pt-2 space-y-6 no-scrollbar">
        {filtered.length > 0 ? (
          filtered.map(l => (
            <div key={l.id} className="animate-fade-in">
              <ListingCard property={l} onClick={() => onSelect(l)} />
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center text-slate-400">
            <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            <p className="font-bold">Aucun bien ne correspond à votre recherche</p>
          </div>
        )}
      </div>

      {/* CTA Publication Flottant */}
      <div className="absolute bottom-8 left-0 right-0 px-8">
        <button 
          onClick={onCreate}
          className="w-full glass bg-slate-900/90 text-white rounded-[2rem] py-5 font-bold shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg">
             <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
          </div>
          Publier Gratuitement
        </button>
      </div>
    </div>
  );
};

export default Home;
