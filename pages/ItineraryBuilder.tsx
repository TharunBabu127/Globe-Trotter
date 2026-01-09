
import React, { useState } from 'react';
import { Trip, Stop, Activity, ActivityType } from '../types';
import { Plus, Trash2, Calendar as CalendarIcon, MapPin, ChevronDown, ChevronUp, Save, Search, Sparkles } from 'lucide-react';
import { COLORS } from '../constants';
import { travelAiService } from '../services/gemini';

interface ItineraryBuilderProps {
  trip: Trip;
  onUpdateTrip: (updatedTrip: Trip) => void;
  onSave: () => void;
}

const ItineraryBuilder: React.FC<ItineraryBuilderProps> = ({ trip, onUpdateTrip, onSave }) => {
  const [activeStopId, setActiveStopId] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const addStop = () => {
    const newStop: Stop = {
      id: Math.random().toString(36).substr(2, 9),
      city: '',
      country: '',
      arrivalDate: trip.startDate,
      departureDate: trip.startDate,
      activities: [],
      costIndex: 3
    };
    onUpdateTrip({ ...trip, stops: [...trip.stops, newStop] });
    setActiveStopId(newStop.id);
  };

  const removeStop = (id: string) => {
    onUpdateTrip({ ...trip, stops: trip.stops.filter(s => s.id !== id) });
  };

  const updateStop = (id: string, updates: Partial<Stop>) => {
    const newStops = trip.stops.map(s => s.id === id ? { ...s, ...updates } : s);
    onUpdateTrip({ ...trip, stops: newStops });
  };

  const addActivity = (stopId: string) => {
    const newActivity: Activity = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'New Activity',
      type: ActivityType.SIGHTSEEING,
      cost: 0,
      duration: '1h',
      description: ''
    };
    const newStops = trip.stops.map(s => {
      if (s.id === stopId) {
        return { ...s, activities: [...s.activities, newActivity] };
      }
      return s;
    });
    onUpdateTrip({ ...trip, stops: newStops });
  };

  const removeActivity = (stopId: string, activityId: string) => {
    const newStops = trip.stops.map(s => {
      if (s.id === stopId) {
        return { ...s, activities: s.activities.filter(a => a.id !== activityId) };
      }
      return s;
    });
    onUpdateTrip({ ...trip, stops: newStops });
  };

  const suggestActivities = async (stop: Stop) => {
    if (!stop.city) return;
    setIsAiLoading(true);
    try {
      const suggestions = await travelAiService.getActivitySuggestions(stop.city, 3);
      const newActivities = suggestions.map((s: any) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: s.name,
        type: (s.type as ActivityType) || ActivityType.SIGHTSEEING,
        cost: s.cost || 0,
        duration: s.duration || '2h',
        description: s.description || ''
      }));
      updateStop(stop.id, { activities: [...stop.activities, ...newActivities] });
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-poppins font-bold">Itinerary Builder</h2>
          <p className="text-slate-500">Plan your journey stop by stop.</p>
        </div>
        <button 
          onClick={onSave}
          className="flex items-center gap-2 px-6 py-2 rounded-xl text-white font-bold shadow-lg hover:shadow-xl transition-all"
          style={{ backgroundColor: COLORS.primary }}
        >
          <Save size={18} /> Save Plan
        </button>
      </div>

      <div className="space-y-6">
        {trip.stops.map((stop, index) => (
          <div key={stop.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div 
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50"
              onClick={() => setActiveStopId(activeStopId === stop.id ? null : stop.id)}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{stop.city || 'Enter City'}</h3>
                  <p className="text-xs text-slate-400">{stop.arrivalDate} — {stop.departureDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={(e) => { e.stopPropagation(); removeStop(stop.id); }}
                  className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
                {activeStopId === stop.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>

            {activeStopId === stop.id && (
              <div className="p-6 border-t border-slate-50 space-y-6 animate-fadeIn">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">City Name</label>
                    <input 
                      type="text" 
                      value={stop.city}
                      onChange={(e) => updateStop(stop.id, { city: e.target.value })}
                      placeholder="e.g. London"
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-purple-200 outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Country</label>
                    <input 
                      type="text" 
                      value={stop.country}
                      onChange={(e) => updateStop(stop.id, { country: e.target.value })}
                      placeholder="e.g. UK"
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-purple-200 outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Arrival</label>
                    <input 
                      type="date" 
                      value={stop.arrivalDate}
                      onChange={(e) => updateStop(stop.id, { arrivalDate: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-purple-200 outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Departure</label>
                    <input 
                      type="date" 
                      value={stop.departureDate}
                      onChange={(e) => updateStop(stop.id, { departureDate: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-purple-200 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold flex items-center gap-2">
                      <CalendarIcon size={16} /> Activities
                    </h4>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => suggestActivities(stop)}
                        disabled={!stop.city || isAiLoading}
                        className="flex items-center gap-1 text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1.5 rounded-lg hover:bg-purple-100 disabled:opacity-50 transition-colors"
                      >
                        <Sparkles size={14} /> {isAiLoading ? 'Thinking...' : 'AI Suggestions'}
                      </button>
                      <button 
                        onClick={() => addActivity(stop.id)}
                        className="flex items-center gap-1 text-xs font-bold text-white px-3 py-1.5 rounded-lg shadow-sm"
                        style={{ backgroundColor: COLORS.primary }}
                      >
                        <Plus size={14} /> Add Activity
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {stop.activities.map((activity) => (
                      <div key={activity.id} className="flex gap-3 items-start bg-slate-50/50 p-3 rounded-xl border border-slate-100 group">
                        <select 
                          className="text-xs font-bold bg-white border border-slate-200 rounded px-2 py-1 outline-none"
                          value={activity.type}
                          onChange={(e) => {
                            const newActivities = stop.activities.map(a => a.id === activity.id ? { ...a, type: e.target.value as ActivityType } : a);
                            updateStop(stop.id, { activities: newActivities });
                          }}
                        >
                          {Object.values(ActivityType).map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                        <input 
                          className="flex-1 bg-transparent border-b border-transparent focus:border-purple-300 font-medium px-2 outline-none"
                          value={activity.name}
                          onChange={(e) => {
                            const newActivities = stop.activities.map(a => a.id === activity.id ? { ...a, name: e.target.value } : a);
                            updateStop(stop.id, { activities: newActivities });
                          }}
                        />
                        <div className="flex items-center gap-1 bg-white rounded border border-slate-200 px-2 py-1">
                          <span className="text-xs text-slate-400">$</span>
                          <input 
                            type="number"
                            className="w-12 text-xs font-bold outline-none"
                            value={activity.cost}
                            onChange={(e) => {
                              const newActivities = stop.activities.map(a => a.id === activity.id ? { ...a, cost: Number(e.target.value) } : a);
                              updateStop(stop.id, { activities: newActivities });
                            }}
                          />
                        </div>
                         <button 
                          onClick={() => removeActivity(stop.id, activity.id)}
                          className="p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                    {stop.activities.length === 0 && (
                      <div className="text-center py-6 text-slate-400 text-sm italic">
                        No activities planned for this stop.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        <button 
          onClick={addStop}
          className="w-full py-6 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 font-bold hover:bg-slate-50 hover:border-slate-300 transition-all flex flex-col items-center gap-2"
        >
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <Plus size={24} />
          </div>
          Add Stop to Itinerary
        </button>
      </div>
    </div>
  );
};

export default ItineraryBuilder;
