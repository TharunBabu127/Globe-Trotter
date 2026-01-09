
import React, { useState } from 'react';
import { Search, MapPin, TrendingUp, DollarSign, ArrowRight } from 'lucide-react';
import { COLORS, POPULAR_DESTINATIONS } from '../constants';
import { Trip } from '../types';

interface DashboardProps {
  trips: Trip[];
  onSelectTrip: (trip: Trip) => void;
  onPlanTrip: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ trips, onSelectTrip, onPlanTrip }) => {
  const recentTrips = trips.slice(0, 3);
  const totalBudget = trips.reduce((acc, t) => acc + t.totalBudget, 0);

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-slate-800">Welcome back, Explorer!</h1>
          <p className="text-slate-500 mt-1">Ready for your next adventure? Here's your travel overview.</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="p-2 rounded-full bg-emerald-100 text-emerald-600">
              <DollarSign size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold">Planned Budget</p>
              <p className="text-xl font-bold">${totalBudget.toLocaleString()}</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="p-2 rounded-full bg-blue-100 text-blue-600">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold">Total Stops</p>
              <p className="text-xl font-bold">{trips.reduce((acc, t) => acc + t.stops.length, 0)}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Actions & Recent Trips */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="text-slate-400" size={20} />
              Recent Itineraries
            </h2>
            <button className="text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all" style={{ color: COLORS.primary }}>
              View All <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentTrips.length > 0 ? (
              recentTrips.map((trip) => (
                <div 
                  key={trip.id} 
                  onClick={() => onSelectTrip(trip)}
                  className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
                >
                  <img src={trip.coverImage} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt={trip.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
                    <h3 className="text-white font-bold text-lg">{trip.name}</h3>
                    <div className="flex items-center justify-between text-white/80 text-xs">
                      <span>{trip.startDate} - {trip.endDate}</span>
                      <span className="bg-white/20 backdrop-blur-md px-2 py-1 rounded-full">{trip.stops.length} Stops</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 bg-slate-100 border-2 border-dashed border-slate-200 rounded-2xl h-48 flex flex-col items-center justify-center text-slate-400">
                <p>No trips yet. Let's get planning!</p>
                <button 
                  onClick={onPlanTrip}
                  className="mt-4 px-4 py-2 rounded-lg text-sm font-bold bg-white text-slate-600 shadow-sm"
                >
                  Create Your First Trip
                </button>
              </div>
            )}
          </div>
        </div>

        {/* AI Recommendations Side Panel */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Popular for You</h2>
          <div className="space-y-4">
            {POPULAR_DESTINATIONS.map((dest, idx) => (
              <div key={idx} className="bg-white p-3 rounded-xl shadow-sm border border-slate-50 flex gap-4 items-center group cursor-pointer hover:border-purple-200 transition-colors">
                <img src={dest.image} className="w-16 h-16 rounded-lg object-cover" alt={dest.name} />
                <div className="flex-1">
                  <h4 className="font-bold text-sm group-hover:text-purple-700 transition-colors">{dest.name}</h4>
                  <p className="text-xs text-slate-400">{dest.country}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-xs font-bold text-emerald-600">{dest.cost}</span>
                    <span className="text-[10px] text-slate-300">• Cost Index</span>
                  </div>
                </div>
                <button className="p-2 rounded-full hover:bg-slate-50 text-slate-300 group-hover:text-purple-400">
                  <PlusCircle size={20} />
                </button>
              </div>
            ))}
          </div>
          <div className="bg-purple-900 rounded-2xl p-6 text-white overflow-hidden relative shadow-lg">
             <div className="relative z-10">
                <h3 className="font-bold text-lg leading-tight">AI Travel Assistant</h3>
                <p className="text-xs text-purple-200 mt-2 mb-4">Not sure where to go? Let Gemini help you find the perfect match based on your interests.</p>
                <button className="bg-white text-purple-900 px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-purple-50 transition-colors">
                  Try it out
                </button>
             </div>
             <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper Icon for button
const PlusCircle = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
);

export default Dashboard;
