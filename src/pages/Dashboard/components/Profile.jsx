import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  CreditCard,
  Bell,
  Lock,
  ChevronRight,
  Camera
} from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';

const Profile = () => {
  return (
    <div className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-serif text-primary-900 italic">Account Profile</h1>
        <p className="text-gray-500 font-medium">Manage your personal information and preferences.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Col: Basic Info */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <Card className="p-8 border-transparent bg-white shadow-sm rounded-[32px]">
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-accent/20">
                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" alt="Profile" className="w-full h-full object-cover" />
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary-900 text-white flex items-center justify-center border-4 border-white hover:bg-black transition-colors shadow-lg">
                    <Camera size={14} />
                  </button>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-bold text-primary-900">Tanvir Ahmed</h3>
                  <p className="text-xs text-gray-400 font-medium">Elite Member since May 2024</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className="bg-accent/10 text-accent border-none font-black text-[8px] tracking-widest px-3">VERIFIED HOST</Badge>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                  <Input defaultValue="Tanvir Ahmed" className="h-14 bg-gray-50/50 border-transparent rounded-2xl px-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                  <Input defaultValue="tanvir@example.com" disabled className="h-14 bg-gray-50/50 border-transparent rounded-2xl px-6 opacity-70" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <Input defaultValue="+880 1234 567890" className="h-14 bg-gray-50/50 border-transparent rounded-2xl px-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Location</label>
                  <Input defaultValue="Los Angeles, CA" className="h-14 bg-gray-50/50 border-transparent rounded-2xl px-6" />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-50 flex justify-end">
                <Button className="bg-primary-900 text-white hover:bg-black rounded-full px-10 py-4 text-[10px] font-black tracking-widest uppercase shadow-xl">
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>

          {/* Security & Preferences */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 border-transparent bg-white shadow-sm rounded-[24px] hover:border-accent/20 transition-all cursor-pointer group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-primary-900 group-hover:bg-accent/10 transition-colors">
                    <Lock size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-primary-900">Security</span>
                    <span className="text-[10px] text-gray-400 font-medium">Update password & 2FA</span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-gray-300 group-hover:text-accent group-hover:translate-x-1 transition-all" />
              </div>
            </Card>

            <Card className="p-6 border-transparent bg-white shadow-sm rounded-[24px] hover:border-accent/20 transition-all cursor-pointer group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-primary-900 group-hover:bg-accent/10 transition-colors">
                    <Bell size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-primary-900">Notifications</span>
                    <span className="text-[10px] text-gray-400 font-medium">Manage alerts & emails</span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-gray-300 group-hover:text-accent group-hover:translate-x-1 transition-all" />
              </div>
            </Card>
          </div>
        </div>

        {/* Right Col: Sidebar cards */}
        <div className="flex flex-col gap-6">
          <Card className="p-8 border-transparent bg-primary-900 rounded-[32px] text-white">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-serif italic">Stored Payment</h4>
                <CreditCard size={20} className="text-accent" />
              </div>
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 brightness-200" />
                  <span className="text-[10px] font-black tracking-widest text-white/40">PRIMARY</span>
                </div>
                <span className="text-sm font-medium tracking-[0.2em]">•••• •••• •••• 4242</span>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-white/60 uppercase">Tanvir Ahmed</span>
                  <span className="text-[10px] font-bold text-white/60 uppercase">12/28</span>
                </div>
              </div>
              <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 rounded-full text-[9px] font-black tracking-widest uppercase">Manage Methods</Button>
            </div>
          </Card>

          <Card className="p-8 border-transparent bg-white shadow-sm rounded-[32px] flex flex-col gap-4">
            <h4 className="text-lg font-bold text-primary-900 mb-2">Concierge Support</h4>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">Need assistance with a booking or a custom request? Our elite concierge is available 24/7.</p>
            <Button className="w-full bg-gray-50 hover:bg-gray-100 text-primary-900 border-none rounded-full text-[9px] font-black tracking-widest uppercase py-4 shadow-sm">Contact Concierge</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Internal Badge component if not imported
const Badge = ({ children, className }) => (
  <span className={cn("px-2 py-1 rounded text-[10px] font-bold", className)}>
    {children}
  </span>
);

export default Profile;
