
import React, { useState, useEffect } from 'react';
import { PropertyListing, PropertyType, ListingType, User } from '../types';
import { generateDescription } from '../services/gemini';

interface Props {
  user: User | null;
  onCancel: () => void;
  onSave: (p: PropertyListing) => void;
}

const CreateListing: React.FC<Props> = ({ user, onCancel, onSave }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'Maison' as PropertyType,
    listingType: 'Location' as ListingType,
    price: '',
    neighborhood: '',
    bedrooms: '1',
    bathrooms: '1',
    area: '',
    description: '',
    contactPhone: user?.phone || '',
    contactWhatsapp: user?.phone || '',
  });

  // Mettre à jour les contacts si l'utilisateur change ou se connecte
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        contactPhone: prev.contactPhone || user.phone,
        contactWhatsapp: prev.contactWhatsapp || user.phone,
      }));
    }
  }, [user]);

  const handleAISuggest = async () => {
    if (!formData.neighborhood || !formData.price) {
      alert("Veuillez saisir au moins le quartier et le prix pour l'IA.");
      return;
    }
    setLoading(true);
    const text = await generateDescription(formData);
    if (text) setFormData({ ...formData, description: text });
    setLoading(false);
  };

  const isFormValid = formData.title && formData.price && formData.neighborhood && formData.contactPhone;

  const submit = () => {
    if (!isFormValid) {
      alert("Veuillez remplir tous les champs obligatoires (marqués d'un *)");
      return;
    }
    
    const newListing: PropertyListing = {
      id: Date.now().toString(),
      title: formData.title,
      type: formData.type,
      listingType: formData.listingType,
      price: parseInt(formData.price),
      currency: 'FCFA',
      location: 'Ouagadougou',
      neighborhood: formData.neighborhood,
      bedrooms: parseInt(formData.bedrooms),
      bathrooms: parseInt(formData.bathrooms),
      area: parseInt(formData.area) || 0,
      description: formData.description,
      images: ['https://picsum.photos/seed/' + Math.random() + '/800/600'],
      owner: {
        name: user ? `${user.firstName} ${user.lastName}` : "Propriétaire",
        phone: formData.contactPhone,
        whatsapp: formData.contactWhatsapp.replace(/\s+/g, '')
      },
      createdAt: new Date().toISOString()
    };
    onSave(newListing);
  };

  return (
    <div className="flex-1 bg-white flex flex-col h-screen animate-fade-in">
      {/* Header fixe */}
      <header className="px-6 pt-12 pb-4 flex justify-between items-center bg-white border-b border-gray-50 z-20">
        <button onClick={onCancel} className="text-slate-400 font-bold px-2 py-1">Annuler</button>
        <h2 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Publier un bien</h2>
        <button 
          onClick={submit} 
          disabled={!isFormValid}
          className={`font-black px-4 py-1 rounded-full transition-all ${isFormValid ? 'text-emerald-600' : 'text-gray-300'}`}
        >
          Publier
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar pb-12">
        {/* Section Photos */}
        <section className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Photos du bien (max 5)</label>
          <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
             <div className="min-w-[120px] h-[120px] rounded-[2rem] bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 active:scale-95 transition-all cursor-pointer">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                <span className="text-[9px] font-black mt-1">AJOUTER</span>
             </div>
             <div className="min-w-[120px] h-[120px] rounded-[2rem] bg-emerald-50 relative overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=300&q=80" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[9px] font-black text-emerald-700 bg-white/80 px-2 py-1 rounded-full">EXEMPLE</span>
                </div>
             </div>
          </div>
        </section>

        {/* Section Infos de base */}
        <section className="space-y-6">
           <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Titre de l'annonce *</label>
              <input 
                className="w-full bg-gray-50 rounded-2xl p-4 font-bold outline-none ring-emerald-500/20 focus:ring-4 transition-all placeholder:text-gray-300" 
                placeholder="Ex: Villa F4 avec piscine à Ouaga 2000"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
           </div>

           <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Type de bien</label>
                <select className="w-full bg-gray-50 rounded-2xl p-4 font-bold outline-none appearance-none cursor-pointer" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as PropertyType})}>
                  <option>Maison</option><option>Villa</option><option>Appartement</option><option>Terrain</option><option>Bureau</option><option>Boutique</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Type de contrat</label>
                <select className="w-full bg-gray-50 rounded-2xl p-4 font-bold outline-none appearance-none cursor-pointer" value={formData.listingType} onChange={e => setFormData({...formData, listingType: e.target.value as ListingType})}>
                  <option>Location</option><option>Vente</option>
                </select>
              </div>
           </div>
        </section>

        {/* Section Localisation & Prix */}
        <section className="bg-gray-50 p-6 rounded-[2.5rem] space-y-6">
           <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quartier / Zone *</label>
              <input 
                className="w-full bg-white rounded-xl p-4 font-bold outline-none shadow-sm" 
                placeholder="Ex: Patte d'Oie, Zone 1..."
                value={formData.neighborhood}
                onChange={e => setFormData({...formData, neighborhood: e.target.value})}
              />
           </div>

           <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Prix (FCFA) *</label>
              <div className="relative">
                <input 
                  type="number"
                  className="w-full bg-emerald-600 text-white rounded-xl p-4 text-2xl font-black outline-none placeholder:text-emerald-400/50 shadow-lg shadow-emerald-200" 
                  placeholder="0"
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: e.target.value})}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 font-black">FCFA</span>
              </div>
           </div>
        </section>

        {/* Section Caractéristiques techniques */}
        <section className="grid grid-cols-3 gap-4">
           <div className="space-y-2">
              <label className="text-center block text-[8px] font-black text-slate-400 uppercase">Chambres</label>
              <input type="number" className="w-full bg-gray-50 rounded-2xl p-4 text-center font-bold outline-none" value={formData.bedrooms} onChange={e => setFormData({...formData, bedrooms: e.target.value})} />
           </div>
           <div className="space-y-2">
              <label className="text-center block text-[8px] font-black text-slate-400 uppercase">Douches</label>
              <input type="number" className="w-full bg-gray-50 rounded-2xl p-4 text-center font-bold outline-none" value={formData.bathrooms} onChange={e => setFormData({...formData, bathrooms: e.target.value})} />
           </div>
           <div className="space-y-2">
              <label className="text-center block text-[8px] font-black text-slate-400 uppercase">Surface m²</label>
              <input type="number" className="w-full bg-gray-50 rounded-2xl p-4 text-center font-bold outline-none" placeholder="Ex: 300" value={formData.area} onChange={e => setFormData({...formData, area: e.target.value})} />
           </div>
        </section>

        {/* Section Contact - AMELIORE ICI */}
        <section className="space-y-6">
           <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
              <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest">Informations de contact</h3>
           </div>
           
           <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Numéro d'appel *</label>
                <div className="flex gap-2">
                  <div className="bg-gray-100 px-4 flex items-center rounded-2xl font-black text-slate-400">+226</div>
                  <input 
                    type="tel"
                    className="flex-1 bg-gray-50 rounded-2xl p-4 font-bold outline-none ring-emerald-500/20 focus:ring-4 transition-all" 
                    placeholder="70 00 00 00"
                    value={formData.contactPhone}
                    onChange={e => setFormData({...formData, contactPhone: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Numéro WhatsApp</label>
                <div className="flex gap-2">
                  <div className="bg-emerald-50 px-4 flex items-center rounded-2xl font-black text-emerald-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </div>
                  <input 
                    type="tel"
                    className="flex-1 bg-gray-50 rounded-2xl p-4 font-bold outline-none" 
                    placeholder="Même que l'appel ?"
                    value={formData.contactWhatsapp}
                    onChange={e => setFormData({...formData, contactWhatsapp: e.target.value})}
                  />
                </div>
              </div>
           </div>
        </section>

        {/* Section Description & IA */}
        <section className="space-y-4">
           <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description de l'annonce</label>
              <button 
               onClick={handleAISuggest}
               disabled={loading}
               className="bg-emerald-600 text-white px-4 py-2 rounded-full text-[10px] font-black flex items-center gap-2 shadow-lg shadow-emerald-200 active:scale-95 transition-all"
              >
                {loading ? (
                   <svg className="animate-spin h-3 w-3 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : "Aide magique ✨"}
              </button>
           </div>
           <textarea 
             rows={5}
             className="w-full bg-gray-50 rounded-2xl p-4 font-medium outline-none resize-none ring-emerald-500/20 focus:ring-4 transition-all" 
             placeholder="Donnez des détails sur le bien (état général, commodités, distance du goudron...)"
             value={formData.description}
             onChange={e => setFormData({...formData, description: e.target.value})}
           />
        </section>

        {/* Note informative */}
        <div className="p-4 bg-blue-50 rounded-2xl flex gap-3 border border-blue-100">
           <svg className="w-5 h-5 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
           <p className="text-[10px] font-bold text-blue-600 leading-tight">
             Faso Proprio est gratuit. Votre annonce sera visible immédiatement après publication.
           </p>
        </div>

        {/* Bouton de validation final */}
        <button 
          onClick={submit}
          disabled={!isFormValid}
          className={`w-full py-5 rounded-[2rem] font-black text-lg shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
            isFormValid ? 'bg-slate-900 text-white' : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
          }`}
        >
          {isFormValid ? (
            <>
              Confirmer et Publier
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
            </>
          ) : "Compléter les champs *"}
        </button>
      </div>
    </div>
  );
};

export default CreateListing;
