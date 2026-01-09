
import React, { useState, useEffect } from 'react';
import { MOCK_TRIPS } from './constants';
import { Trip, User } from './types';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ItineraryBuilder from './pages/ItineraryBuilder';
import BudgetBreakdown from './pages/BudgetBreakdown';
import Profile from './pages/Profile';
import { Plane, Compass, Map, User as UserIcon } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [trips, setTrips] = useState<Trip[]>(MOCK_TRIPS);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [user, setUser] = useState<User>({
    name: 'Alex Rivera',
    email: 'alex.rivera@explorer.com',
    language: 'English',
    photo: 'https://picsum.photos/id/64/100/100'
  });

  const selectedTrip = trips.find(t => t.id === selectedTripId);

  const handleUpdateTrip = (updatedTrip: Trip) => {
    setTrips(prev => prev.map(t => t.id === updatedTrip.id ? updatedTrip : t));
  };

  const createNewTrip = () => {
    const newTrip: Trip = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'Untitled Adventure',
      description: 'New journey starts here...',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      coverImage: 'https://picsum.photos/id/48/800/400',
      stops: [],
      isPublic: false,
      totalBudget: 1000
    };
    setTrips([newTrip, ...trips]);
    setSelectedTripId(newTrip.id);
    setActiveTab('builder');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard 
          trips={trips} 
          onSelectTrip={(t) => { setSelectedTripId(t.id); setActiveTab('builder'); }} 
          onPlanTrip={createNewTrip}
        />;
      
      case 'builder':
        return selectedTrip ? (
          <div className="space-y-8">
            <div className="flex gap-4 border-b border-slate-200">
               <button 
                className={`pb-4 px-2 font-bold transition-colors ${selectedTripId ? 'border-b-2 border-purple-600 text-purple-600' : 'text-slate-400'}`}
                onClick={() => setActiveTab('builder')}
              >
                Itinerary Builder
              </button>
              <button 
                className={`pb-4 px-2 font-bold text-slate-400 hover:text-slate-600 transition-colors`}
                onClick={() => setActiveTab('budget')}
              >
                Budget Breakdown
              </button>
            </div>
            <ItineraryBuilder 
              trip={selectedTrip} 
              onUpdateTrip={handleUpdateTrip} 
              onSave={() => setActiveTab('dashboard')}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <p>Select a trip from your dashboard to start building.</p>
            <button onClick={() => setActiveTab('dashboard')} className="mt-4 text-purple-600 font-bold">Go to Dashboard</button>
          </div>
        );

      case 'budget':
        return selectedTrip ? (
          <div className="space-y-8">
             <div className="flex gap-4 border-b border-slate-200">
               <button 
                className={`pb-4 px-2 font-bold text-slate-400 hover:text-slate-600 transition-colors`}
                onClick={() => setActiveTab('builder')}
              >
                Itinerary Builder
              </button>
              <button 
                className={`pb-4 px-2 font-bold border-b-2 border-purple-600 text-purple-600 transition-colors`}
                onClick={() => setActiveTab('budget')}
              >
                Budget Breakdown
              </button>
            </div>
            <BudgetBreakdown trip={selectedTrip} />
          </div>
        ) : <Dashboard trips={trips} onSelectTrip={(t) => { setSelectedTripId(t.id); setActiveTab('builder'); }} onPlanTrip={createNewTrip} />;

      case 'trips':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-poppins font-bold">My Trips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.map(trip => (
                <div 
                  key={trip.id} 
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-slate-100"
                  onClick={() => { setSelectedTripId(trip.id); setActiveTab('builder'); }}
                >
                  <img src={trip.coverImage} className="w-full h-40 object-cover" alt={trip.name} />
                  <div className="p-4">
                    <h3 className="font-bold text-lg">{trip.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">{trip.startDate} - {trip.endDate}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">{trip.stops.length} Stops</span>
                      <span className="text-xs font-bold text-emerald-600">${trip.totalBudget} Budget</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'profile':
        return <Profile user={user} onUpdateUser={setUser} />;

      case 'create':
        // The sidebar button calls this tab, we just trigger the logic and redirect
        useEffect(() => { createNewTrip(); }, []);
        return <div>Creating your trip...</div>;

      default:
        return <Dashboard trips={trips} onSelectTrip={(t) => { setSelectedTripId(t.id); setActiveTab('builder'); }} onPlanTrip={createNewTrip} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} user={user}>
      {renderContent()}
    </Layout>
  );
};

export default App;
