import React from 'react';

const RecentBookings = () => {
  const bookings = [
    { id: 'BK-9021', service: 'Study Room B', category: 'Academic', date: 'Oct 24, 2023', status: 'Confirmed', statusColor: 'bg-green-50 text-green-600' },
    { id: 'BK-8842', service: 'Laundry Machine 04', category: 'Laundry', date: 'Oct 23, 2023', status: 'Completed', statusColor: 'bg-blue-50 text-blue-600' },
    { id: 'BK-8810', service: 'Meal Subscription', category: 'Dining', date: 'Oct 20, 2023', status: 'Active', statusColor: 'bg-indigo-50 text-indigo-600' },
    { id: 'BK-7756', service: 'Bus Pass Monthly', category: 'Transport', date: 'Oct 15, 2023', status: 'Expired', statusColor: 'bg-slate-100 text-slate-500' },
    { id: 'BK-7740', service: 'Counseling Session', category: 'Medical', date: 'Oct 12, 2023', status: 'Cancelled', statusColor: 'bg-red-50 text-red-600' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
        <h3 className="font-bold text-slate-800">Recent Bookings</h3>
        <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Booking ID</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Service</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {bookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-slate-700">{booking.id}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{booking.service}</td>
                <td className="px-6 py-4">
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
                    {booking.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{booking.date}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${booking.statusColor}`}>
                    {booking.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-blue-600 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentBookings;
