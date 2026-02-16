
import React from 'react';
import { UserProfile } from '../types';
import { MENU_ITEMS } from '../constants';

interface DashboardProps {
  t: any;
  userProfile: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ t, userProfile }) => {
  const favorites = MENU_ITEMS.filter(i => userProfile.favorites.includes(i.id));
  const recent = MENU_ITEMS.filter(i => userProfile.recentOrders.includes(i.id));

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="bg-white p-6 rounded-3xl shadow-lg border border-orange-50">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
            <i className="fas fa-heart text-xl"></i>
          </div>
          <h3 className="text-xl font-bold text-gray-800">{t.favorites}</h3>
        </div>
        <div className="space-y-4">
          {favorites.map(item => (
            <div key={item.id} className="flex items-center gap-4 p-2 hover:bg-cream rounded-2xl transition-colors cursor-pointer group">
              <img src={item.image} className="w-12 h-12 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-800 truncate">{item.name}</p>
                <p className="text-warm-orange text-sm font-semibold">₹{item.price}</p>
              </div>
              <i className="fas fa-chevron-right text-gray-300 group-hover:text-warm-orange group-hover:translate-x-1 transition-all"></i>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-lg border border-orange-50">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
            <i className="fas fa-history text-xl"></i>
          </div>
          <h3 className="text-xl font-bold text-gray-800">{t.recentlyOrdered}</h3>
        </div>
        <div className="space-y-4">
          {recent.map(item => (
            <div key={item.id} className="flex items-center gap-4 p-2 hover:bg-cream rounded-2xl transition-colors cursor-pointer group">
              <img src={item.image} className="w-12 h-12 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-800 truncate">{item.name}</p>
                <p className="text-gray-400 text-xs">Last ordered 2 days ago</p>
              </div>
              <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase">Re-order</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
