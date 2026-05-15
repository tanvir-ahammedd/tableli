import React from 'react';
import { 
  Users, 
  CalendarCheck2, 
  TrendingUp, 
  Star,
  Clock,
  MapPin,
  ArrowRight,
  MoreHorizontal,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';

const ChefOverview = () => {
  const stats = [
    { label: "New Requests", value: "3", icon: Clock, color: "bg-blue-50 text-blue-600" },
    { label: "Active Bookings", value: "8", icon: CalendarCheck2, color: "bg-green-50 text-green-600" },
    { label: "Total Earnings", value: "$4,250", icon: TrendingUp, color: "bg-orange-50 text-orange-600" },
    { label: "Overall Rating", value: "4.9", icon: Star, color: "bg-yellow-50 text-yellow-600" },
  ];

  const pendingRequests = [
    {
      id: 1,
      clientName: "Eleanor Shellstrop",
      event: "Birthday Dinner (8 Guests)",
      date: "June 02, 2026",
      location: "Beverly Hills, CA",
      amount: "$850",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
    },
    {
      id: 2,
      clientName: "Tahani Al-Jamil",
      event: "Anniversary Brunch (4 Guests)",
      date: "June 05, 2026",
      location: "Bel Air, CA",
      amount: "$420",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
    }
  ];

  return (
    <div className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-serif text-primary-900 italic">Chef's Console</h1>
        <p className="text-gray-500 font-medium">Welcome back, Chef Julian. You have 3 new requests waiting for your approval.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6 border-transparent bg-white shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col gap-4">
              <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center`}>
                <stat.icon size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-gray-400 tracking-widest uppercase">{stat.label}</span>
                <span className="text-2xl font-bold text-primary-900">{stat.value}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Section: Requests */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-primary-900 font-serif italic">Pending Requests</h3>
            <Button variant="ghost" className="text-accent text-xs font-bold flex items-center gap-2">
              View All <ArrowRight size={14} />
            </Button>
          </div>

          <div className="flex flex-col gap-4">
            {pendingRequests.map((req) => (
              <Card key={req.id} className="p-0 overflow-hidden border-gray-100 bg-white shadow-sm hover:shadow-md transition-all">
                <div className="p-6 flex items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <img src={req.image} alt={req.clientName} className="w-16 h-16 rounded-2xl object-cover border-2 border-gray-50" />
                    <div className="flex flex-col gap-1">
                      <h4 className="text-sm font-bold text-primary-900">{req.clientName}</h4>
                      <p className="text-xs text-gray-500 font-medium">{req.event}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                          <CalendarCheck2 size={12} /> {req.date}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                          <MapPin size={12} /> {req.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <span className="text-lg font-bold text-primary-900">{req.amount}</span>
                    <div className="flex items-center gap-2">
                      <button className="p-2 bg-green-50 text-green-600 hover:bg-green-100 rounded-xl transition-colors" title="Accept">
                        <CheckCircle2 size={18} />
                      </button>
                      <button className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl transition-colors" title="Decline">
                        <XCircle size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar: Performance / Activity */}
        <div className="flex flex-col gap-8">
          <Card className="p-8 border-transparent bg-primary-900 text-white rounded-[32px] shadow-xl relative overflow-hidden">
            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-accent text-[10px] font-black uppercase tracking-widest">Payout Status</span>
                <h4 className="text-2xl font-serif italic">Upcoming Payout</h4>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white">$1,840.00</span>
                <span className="text-white/60 text-xs font-medium">Scheduled for May 28, 2026</span>
              </div>
              <Button className="bg-accent hover:bg-accent/90 text-primary-900 rounded-full py-4 text-[10px] font-black tracking-widest uppercase">View Payout Details</Button>
            </div>
            {/* Abstract glow */}
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
          </Card>

          <Card className="p-8 border-gray-100 bg-white rounded-[32px] flex flex-col gap-6">
            <h4 className="text-sm font-bold text-primary-900 uppercase tracking-widest">Recent Reviews</h4>
            <div className="flex flex-col gap-5">
              {[1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={10} className="fill-accent text-accent" />
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">2 days ago</span>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed italic">"Chef Julian created an unforgettable dining experience. The duck breast was cooked to perfection!"</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ChefOverview;
