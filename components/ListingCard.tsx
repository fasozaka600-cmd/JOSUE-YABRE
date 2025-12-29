
import React from 'react';
import { PropertyListing } from '../types';

interface Props {
  property: PropertyListing;
  onClick: () => void;
}

const ListingCard: React.FC<Props> = ({ property, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-[2.5rem] overflow-hidden card-shadow border border-gray-100 active:scale-[0.98] transition-all cursor-pointer"
    >
      <div className="relative h-72">
        <img src={property.images[0]} className="w-full h-full object-cover" alt={property.title} />
        
        {/* Badges Overlay */}
        <div className="absolute top-5 left-5 right-5 flex justify-between items-center">
          <div className="glass px-4 py-2 rounded-full shadow-sm">
            <span className="text-[10px] font-black uppercase text-emerald-600 tracking-widest">{property.listingType}</span>
          </div>
          <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-800 shadow-sm active:scale-90 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-5 left-5">
           <div className="bg-slate-900/90 backdrop-blur-md px-5 py-3 rounded-[1.5rem] text-white">
              <span className="text-xl font-black">{property.price.toLocaleString()}</span>
              <span className="text-[10px] font-bold ml-1 opacity-70">FCFA</span>
           </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-slate-900 leading-tight truncate w-48">{property.title}</h3>
            <p className="text-sm font-medium text-slate-400 mt-1 flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
              {property.neighborhood}
            </p>
          </div>
          <div className="flex gap-3">
             <div className="flex flex-col items-center">
                <span className="text-sm font-black text-slate-800">{property.bedrooms}</span>
                <span className="text-[8px] font-bold uppercase text-slate-400">CHAMBRES</span>
             </div>
             <div className="w-px h-6 bg-gray-100 my-auto"></div>
             <div className="flex flex-col items-center">
                <span className="text-sm font-black text-slate-800">{property.area}</span>
                <span className="text-[8px] font-bold uppercase text-slate-400">m²</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
