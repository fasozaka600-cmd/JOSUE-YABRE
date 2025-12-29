
import React from 'react';
import { PropertyListing } from '../types';

interface Props {
  property: PropertyListing;
  onBack: () => void;
}

const PropertyDetail: React.FC<Props> = ({ property, onBack }) => {
  return (
    <div className="flex-1 bg-white flex flex-col h-screen overflow-hidden animate-fade-in relative">
      {/* Header Float */}
      <div className="absolute top-12 left-6 right-6 z-20 flex justify-between">
        <button onClick={onBack} className="w-12 h-12 glass rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all">
          <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <button className="w-12 h-12 glass rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all">
          <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
        </button>
      </div>

      {/* Hero */}
      <div className="h-[50vh] relative group overflow-hidden">
        <img src={property.images[0]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
      </div>

      {/* Info Panel */}
      <div className="flex-1 bg-white rounded-t-[3rem] -mt-12 relative z-10 px-8 pt-10 pb-32 overflow-y-auto no-scrollbar">
        <div className="flex justify-between items-start mb-6">
          <div className="space-y-1">
             <div className="inline-block bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-2">
                {property.type} • {property.listingType}
             </div>
             <h1 className="text-3xl font-black text-slate-900 leading-[1.1]">{property.title}</h1>
             <p className="text-slate-400 font-bold flex items-center gap-1.5">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
               {property.neighborhood}, {property.location}
             </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
           {[
             { label: 'CHAMBRES', val: property.bedrooms, icon: '🏠' },
             { label: 'DOUCHES', val: property.bathrooms, icon: '🚿' },
             { label: 'SURFACE M²', val: property.area, icon: '📐' }
           ].map((s, idx) => (
             <div key={idx} className="bg-gray-50 p-4 rounded-3xl flex flex-col items-center justify-center border border-gray-100">
                <span className="text-lg mb-1">{s.icon}</span>
                <span className="text-lg font-black text-slate-900">{s.val}</span>
                <span className="text-[8px] font-black text-slate-400 tracking-tighter">{s.label}</span>
             </div>
           ))}
        </div>

        {/* Owner Card */}
        <div className="flex items-center gap-4 p-5 bg-emerald-50 rounded-[2rem] border border-emerald-100 mb-8">
          <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white shadow-sm border border-emerald-200">
            <img src={`https://picsum.photos/seed/${property.owner.name}/100/100`} alt="" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900">{property.owner.name}</h4>
            <p className="text-[10px] font-black text-emerald-600 uppercase">Propriétaire Vérifié</p>
          </div>
        </div>

        <div className="space-y-4 mb-10">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Description</h3>
          <p className="text-slate-600 leading-relaxed font-medium">
            {property.description}
          </p>
        </div>
      </div>

      {/* Actions Sticky Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-6 pt-4 pb-8 glass border-t border-gray-100 flex items-center gap-4 z-30">
        <div className="flex-1">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">LOYER / PRIX</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-slate-900">{property.price.toLocaleString()}</span>
            <span className="text-xs font-bold text-emerald-600">FCFA</span>
          </div>
        </div>
        <div className="flex gap-3">
           <a href={`tel:${property.owner.phone}`} className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all">
             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
           </a>
           <a href={`https://wa.me/${property.owner.whatsapp}`} className="bg-emerald-600 text-white px-8 h-14 rounded-2xl font-black shadow-lg shadow-emerald-200 flex items-center gap-2 active:scale-95 transition-all">
             WhatsApp
           </a>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
