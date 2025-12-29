
import React, { useState } from 'react';
import { AppScreen, User, PropertyListing } from './types';
import { MOCK_PROPERTIES } from './constants';
import Onboarding from './screens/Onboarding';
import Auth from './screens/Auth';
import Home from './screens/Home';
import PropertyDetail from './screens/PropertyDetail';
import CreateListing from './screens/CreateListing';
import Profile from './screens/Profile';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.ONBOARDING);
  const [user, setUser] = useState<User | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  const [listings, setListings] = useState<PropertyListing[]>(MOCK_PROPERTIES);

  const navigate = (to: AppScreen, params?: any) => {
    if (params?.property) setSelectedProperty(params.property);
    setScreen(to);
    window.scrollTo(0, 0);
  };

  const handleCreate = (listing: PropertyListing) => {
    setListings([listing, ...listings]);
    setScreen(AppScreen.HOME);
  };

  const renderScreen = () => {
    switch (screen) {
      case AppScreen.ONBOARDING: return <Onboarding onFinish={() => setScreen(AppScreen.AUTH)} />;
      case AppScreen.AUTH: return <Auth onComplete={(u) => { setUser(u); setScreen(AppScreen.HOME); }} />;
      case AppScreen.HOME: return (
        <Home 
          listings={listings} 
          onSelect={(p) => navigate(AppScreen.DETAILS, { property: p })}
          onProfile={() => setScreen(AppScreen.PROFILE)}
          onCreate={() => setScreen(AppScreen.CREATE)}
        />
      );
      case AppScreen.DETAILS: return (
        <PropertyDetail 
          property={selectedProperty!} 
          onBack={() => setScreen(AppScreen.HOME)} 
        />
      );
      case AppScreen.CREATE: return (
        <CreateListing 
          user={user}
          onCancel={() => setScreen(AppScreen.HOME)} 
          onSave={handleCreate} 
        />
      );
      case AppScreen.PROFILE: return (
        <Profile 
          user={user} 
          onBack={() => setScreen(AppScreen.HOME)}
          onLogout={() => { setUser(null); setScreen(AppScreen.AUTH); }}
        />
      );
    }
  };

  return (
    <div className="min-h-screen max-w-[430px] mx-auto bg-white shadow-2xl relative overflow-hidden flex flex-col font-sans">
      {renderScreen()}
    </div>
  );
};

export default App;
