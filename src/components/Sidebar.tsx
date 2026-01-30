import React from 'react';
import { 
  LayoutDashboard, 
  Home, 
  Utensils, 
  WashingMachine, 
  BookOpen, 
  GraduationCap, 
  Stethoscope, 
  Calendar, 
  Bus, 
  CreditCard 
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Home, label: 'Accommodation' },
    { icon: Utensils, label: 'Meals' },
    { icon: WashingMachine, label: 'Laundry' },
    { icon: BookOpen, label: 'Books' },
    { icon: GraduationCap, label: 'Academic Support' },
    { icon: Stethoscope, label: 'Medical' },
    { icon: Calendar, label: 'Events' },
    { icon: Bus, label: 'Transport' },
    { icon: CreditCard, label: 'Payments' },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-600 tracking-tight">EduFacility</h1>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors duration-200 ${
              item.active 
                ? 'bg-blue-50 text-blue-600' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-blue-600 rounded-2xl p-4 text-white">
          <p className="text-sm font-medium opacity-90">Support Center</p>
          <p className="text-xs mt-1 opacity-75">Need help with your facility? Contact us 24/7.</p>
          <button className="mt-3 bg-white text-blue-600 text-xs font-semibold px-4 py-2 rounded-lg w-full">
            Get Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
