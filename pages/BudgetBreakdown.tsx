
import React from 'react';
import { Trip, ActivityType } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { COLORS } from '../constants';
import { AlertTriangle, DollarSign, Wallet, CreditCard } from 'lucide-react';

interface BudgetBreakdownProps {
  trip: Trip;
}

const BudgetBreakdown: React.FC<BudgetBreakdownProps> = ({ trip }) => {
  // Calculate category totals
  const categoryData = Object.values(ActivityType).map(type => {
    const total = trip.stops.reduce((stopAcc, stop) => {
      return stopAcc + stop.activities
        .filter(a => a.type === type)
        .reduce((actAcc, act) => actAcc + act.cost, 0);
    }, 0);
    return { name: type, value: total };
  }).filter(d => d.value > 0);

  const cityData = trip.stops.map(stop => ({
    name: stop.city,
    budget: stop.activities.reduce((acc, a) => acc + a.cost, 0)
  }));

  const totalPlanned = categoryData.reduce((acc, d) => acc + d.value, 0);
  const CHART_COLORS = ['#714B67', '#FFB800', '#10b981', '#3b82f6', '#f43f5e', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-2xl font-poppins font-bold">Trip Budget & Cost Breakdown</h2>
        <p className="text-slate-500">Track your spending across all stops and categories.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Summary Stats */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
                <Wallet size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total Planned</p>
                <p className="text-3xl font-bold">${totalPlanned.toLocaleString()}</p>
              </div>
            </div>
            <div className="space-y-3 pt-4 border-t border-slate-50">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Trip Target Budget</span>
                <span className="font-bold">${trip.totalBudget.toLocaleString()}</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all ${totalPlanned > trip.totalBudget ? 'bg-red-500' : 'bg-emerald-500'}`}
                  style={{ width: `${Math.min((totalPlanned / trip.totalBudget) * 100, 100)}%` }}
                ></div>
              </div>
              {totalPlanned > trip.totalBudget && (
                <div className="flex items-center gap-2 text-xs font-bold text-red-500 bg-red-50 p-2 rounded-lg">
                  <AlertTriangle size={14} />
                  <span>You are ${(totalPlanned - trip.totalBudget).toLocaleString()} over budget!</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <h3 className="font-bold mb-4 flex items-center gap-2">
                <CreditCard size={18} className="text-slate-400" />
                Category Share
             </h3>
             <div className="space-y-3">
                {categoryData.map((item, idx) => (
                   <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full" style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}></div>
                         <span className="text-sm text-slate-600">{item.name}</span>
                      </div>
                      <span className="text-sm font-bold">${item.value.toLocaleString()}</span>
                   </div>
                ))}
             </div>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <h3 className="font-bold mb-6 text-center">Cost by Category</h3>
             <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                         {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                         ))}
                      </Pie>
                      <Tooltip />
                   </PieChart>
                </ResponsiveContainer>
             </div>
           </div>

           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold mb-6 text-center">Cost by Stop</h3>
              <div className="h-64">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={cityData}>
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                       <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                       <Tooltip cursor={{ fill: '#f8fafc' }} />
                       <Bar dataKey="budget" radius={[4, 4, 0, 0]}>
                          {cityData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={CHART_COLORS[0]} opacity={1 - (index * 0.15)} />
                          ))}
                       </Bar>
                    </BarChart>
                 </ResponsiveContainer>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetBreakdown;
