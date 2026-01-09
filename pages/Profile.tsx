
import React from 'react';
import { User, Settings, Shield, Bell, Trash2, Camera } from 'lucide-react';
import { COLORS } from '../constants';

interface ProfileProps {
  user: any;
  onUpdateUser: (user: any) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-2xl font-poppins font-bold">Account Settings</h2>
        <p className="text-slate-500">Manage your profile, preferences, and security.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <div className="md:col-span-1 space-y-1">
          <button className="w-full text-left px-4 py-2 rounded-lg bg-slate-100 font-bold text-slate-800 flex items-center gap-2">
            <User size={18} /> Public Profile
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-slate-500 hover:bg-slate-50 flex items-center gap-2">
            <Settings size={18} /> Preferences
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-slate-500 hover:bg-slate-50 flex items-center gap-2">
            <Shield size={18} /> Security
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-slate-500 hover:bg-slate-50 flex items-center gap-2">
            <Bell size={18} /> Notifications
          </button>
        </div>

        {/* Form Area */}
        <div className="md:col-span-3 space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
               <div className="relative group">
                  <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden ring-4 ring-slate-50">
                     <img src={user.photo} className="w-full h-full object-cover" alt="Profile" />
                  </div>
                  <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md border border-slate-100 text-slate-600 hover:text-purple-600 transition-colors">
                     <Camera size={16} />
                  </button>
               </div>
               <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold">{user.name}</h3>
                  <p className="text-slate-400 text-sm">Update your photo and personal details.</p>
                  <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
                     <span className="px-3 py-1 bg-purple-50 text-purple-600 text-xs font-bold rounded-full border border-purple-100">PRO Plan</span>
                     <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full border border-emerald-100">Verified Explorer</span>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
                  <input 
                    type="text" 
                    value={user.name}
                    onChange={(e) => onUpdateUser({ ...user, name: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-purple-200 outline-none"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase">Email Address</label>
                  <input 
                    type="email" 
                    value={user.email}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-purple-200 outline-none"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase">Language Preference</label>
                  <select 
                    value={user.language}
                    onChange={(e) => onUpdateUser({ ...user, language: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-purple-200 outline-none"
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
               </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-50 flex justify-end gap-3">
               <button className="px-6 py-2 rounded-lg font-bold text-slate-500 hover:bg-slate-50 transition-colors">Cancel</button>
               <button 
                className="px-6 py-2 rounded-lg text-white font-bold shadow-md hover:opacity-90 transition-opacity"
                style={{ backgroundColor: COLORS.primary }}
               >
                 Save Changes
               </button>
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex items-center justify-between">
             <div>
                <h4 className="font-bold text-red-700">Danger Zone</h4>
                <p className="text-sm text-red-600 opacity-80">Deleting your account is permanent and cannot be undone.</p>
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-white text-red-600 rounded-lg font-bold shadow-sm hover:bg-red-600 hover:text-white transition-all">
                <Trash2 size={18} /> Delete Account
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
