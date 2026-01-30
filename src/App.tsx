import React from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import ServiceCard from './components/ServiceCard';
import RecentBookings from './components/RecentBookings';
import { 
  CreditCard, 
  Calendar, 
  Clock, 
  Utensils, 
  Home, 
  Bus, 
  BookOpen, 
  Activity 
} from 'lucide-react';

const App = () => {
  const avatarUrl = "https://images.unsplash.com/photo-1729824186570-4d4aede00043?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzdHVkZW50JTIwYXZhdGFyJTIwcHJvZmlsZXxlbnwxfHx8fDE3Njk3NTU4MTF8MA&ixlib=rb-4.1.0&q=80&w=1080";

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <Navbar avatarUrl={avatarUrl} />
        
        <main className="p-8 space-y-8 max-w-[1440px] mx-auto w-full">
          {/* Welcome Section */}
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 text-white">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl font-bold mb-2">Welcome back, Ganesh! 👋</h2>
              <p className="text-blue-100 opacity-90 text-lg leading-relaxed">
                You have 3 upcoming events today and your laundry is ready for pickup. 
                Don't forget to check your meal schedule for the weekend!
              </p>
              <div className="mt-6 flex space-x-3">
                <button className="bg-white text-blue-600 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors">
                  Check Schedule
                </button>
                <button className="bg-blue-500/30 text-white border border-blue-400/50 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-500/40 transition-colors">
                  Service Request
                </button>
              </div>
            </div>
            {/* Abstract Decorative Shapes */}
            <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute bottom-[-20%] right-[10%] w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              icon={CreditCard} 
              label="Wallet Balance" 
              value="$420.50" 
              trend="+12%" 
            />
            <StatCard 
              icon={Calendar} 
              label="Active Bookings" 
              value="8" 
              trend="2 New" 
              trendColor="bg-blue-50 text-blue-600"
            />
            <StatCard 
              icon={Clock} 
              label="Hours Studied" 
              value="128h" 
              trend="+5.4%" 
            />
            <StatCard 
              icon={Activity} 
              label="Activity Score" 
              value="94/100" 
              trend="Peak" 
              trendColor="bg-purple-50 text-purple-600"
            />
          </div>

          {/* Quick Services Grid */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800">Explore Services</h3>
              <button className="text-sm font-semibold text-blue-600">See All Services</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <ServiceCard 
                icon={Home} 
                title="Accommodation" 
                description="Manage your room, request maintenance, or view your lease details."
                colorClass="bg-blue-500"
              />
              <ServiceCard 
                icon={Utensils} 
                title="Meals & Dining" 
                description="Check daily menus, book meal slots, and manage your diet plan."
                colorClass="bg-orange-500"
              />
              <ServiceCard 
                icon={BookOpen} 
                title="Learning Resources" 
                description="Access textbooks, digital libraries, and academic support tools."
                colorClass="bg-green-500"
              />
              <ServiceCard 
                icon={Bus} 
                title="Transport" 
                description="Track shuttle buses, book taxi services, and view route maps."
                colorClass="bg-indigo-500"
              />
            </div>
          </div>

          {/* Bookings Table */}
          <RecentBookings />
        </main>
      </div>
    </div>
  );
};

export default App;
