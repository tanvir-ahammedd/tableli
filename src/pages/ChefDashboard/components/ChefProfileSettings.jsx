import React, { useState } from 'react';
import { Camera, MapPin, ChefHat, Utensils, Star, ShieldCheck, AtSign, Globe, Plus, Trash2 } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Badge } from '../../../components/ui/Badge';

const ChefProfileSettings = () => {
  const [cuisines, setCuisines] = useState(['French', 'Mediterranean', 'Japanese Fusion']);
  const [newCuisine, setNewCuisine] = useState('');

  const handleAddCuisine = () => {
    if (newCuisine && !cuisines.includes(newCuisine)) {
      setCuisines([...cuisines, newCuisine]);
      setNewCuisine('');
    }
  };

  return (
    <div className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col gap-1">
        <h1 className="text-4xl font-serif text-primary-900 italic">Chef Profile</h1>
        <p className="text-gray-500 font-medium">Manage your professional bio, specialties, and portfolio.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <Card className="p-8 md:p-12 border-gray-100 bg-white rounded-[40px] shadow-sm">
            <div className="flex flex-col gap-10">
              {/* Profile Image & Cover */}
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-primary-900 font-serif italic">Professional Identity</h3>
                  <Badge variant="outline" className="border-gray-100 text-gray-400 text-[8px] uppercase tracking-widest font-black">Verified Chef</Badge>
                </div>
                
                <div className="flex items-center gap-8">
                  <div className="relative group">
                    <img 
                      src="https://images.unsplash.com/photo-1577219491135-ce39a73e4f83?auto=format&fit=crop&q=80&w=200" 
                      className="w-32 h-32 rounded-3xl object-cover ring-4 ring-gray-50"
                    />
                    <button className="absolute inset-0 bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <Camera size={24} />
                    </button>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h4 className="text-lg font-bold text-primary-900">Chef Julian Vasseur</h4>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed">High-quality profile images increase booking rates by up to 40%.</p>
                    <div className="flex gap-2">
                      <Button variant="outline" className="rounded-full px-6 text-[10px] font-black uppercase tracking-widest border-gray-100 h-10">Change Photo</Button>
                      <Button variant="ghost" className="rounded-full px-6 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 h-10">Remove</Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Professional Headline</label>
                  <Input defaultValue="Michelin-trained French Fusion Chef" className="h-14 bg-gray-50 border-transparent rounded-2xl px-6 font-bold" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Years of Experience</label>
                  <Input defaultValue="12" type="number" className="h-14 bg-gray-50 border-transparent rounded-2xl px-6 font-bold" />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">About & Culinary Philosophy</label>
                  <textarea 
                    className="min-h-[150px] w-full bg-gray-50 border-transparent rounded-2xl p-6 font-medium text-sm text-gray-700 focus:ring-2 focus:ring-accent outline-none"
                    defaultValue="With over a decade of experience in Michelin-starred kitchens across Paris and Tokyo, I bring a unique blend of classical French technique and contemporary Japanese precision to every private dining experience."
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 md:p-12 border-gray-100 bg-white rounded-[40px] shadow-sm">
            <div className="flex flex-col gap-8">
              <h3 className="text-xl font-bold text-primary-900 font-serif italic">Cuisine Specialties</h3>
              
              <div className="flex flex-wrap gap-2">
                {cuisines.map((c) => (
                  <Badge key={c} className="bg-primary-900 text-white border-none py-2 px-4 rounded-xl flex items-center gap-2 group">
                    <span className="text-[10px] font-black uppercase tracking-widest">{c}</span>
                    <button onClick={() => setCuisines(cuisines.filter(item => item !== c))} className="hover:text-accent transition-colors">
                      <Trash2 size={12} />
                    </button>
                  </Badge>
                ))}
              </div>

              <div className="flex gap-4">
                <Input 
                  value={newCuisine}
                  onChange={(e) => setNewCuisine(e.target.value)}
                  placeholder="e.g. Italian, Thai, Vegan" 
                  className="h-14 bg-gray-50 border-transparent rounded-2xl px-6 font-bold flex-1" 
                />
                <Button 
                  onClick={handleAddCuisine}
                  className="bg-accent text-primary-900 hover:bg-accent/90 rounded-2xl px-8 font-black text-[10px] uppercase tracking-widest"
                >
                  Add Cuisine
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar Settings */}
        <div className="flex flex-col gap-8">
          <Card className="p-8 border-transparent bg-primary-900 text-white rounded-[40px] shadow-xl">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-accent" size={24} />
                <h4 className="text-lg font-serif italic">Verification Status</h4>
              </div>
              <ul className="flex flex-col gap-4">
                {[
                  { label: "Identity Verified", checked: true },
                  { label: "Health Certificate", checked: true },
                  { label: "Portfolio Approved", checked: true },
                  { label: "Background Check", checked: false },
                ].map((item, i) => (
                  <li key={i} className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest">
                    <span className={item.checked ? "text-white" : "text-white/40"}>{item.label}</span>
                    {item.checked ? (
                      <Badge className="bg-green-500/20 text-green-400 border-none p-1 rounded-full"><Plus size={10} className="rotate-45" /></Badge>
                    ) : (
                      <Badge className="bg-white/10 text-white/40 border-none px-2 py-0.5">Pending</Badge>
                    )}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full border-white/20 text-white rounded-full py-4 text-[10px] font-black uppercase tracking-widest mt-2 hover:bg-white/10">Update Documents</Button>
            </div>
          </Card>

          <Card className="p-8 border-gray-100 bg-white rounded-[40px] flex flex-col gap-6">
            <h4 className="text-sm font-bold text-primary-900 uppercase tracking-widest">Social & Web</h4>
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Input placeholder="instagram.com/chefjulian" className="pl-12 h-12 bg-gray-50 border-transparent rounded-xl text-xs font-bold" />
                <AtSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
              <div className="relative">
                <Input placeholder="www.chefjulian.com" className="pl-12 h-12 bg-gray-50 border-transparent rounded-xl text-xs font-bold" />
                <Globe size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <Button className="bg-primary-900 text-white hover:bg-black rounded-full py-4 text-[10px] font-black uppercase tracking-widest">Save Social Links</Button>
          </Card>
        </div>
      </div>

      {/* Fixed Footer Update Button */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <Button className="bg-primary-900 text-white hover:bg-black rounded-full px-12 py-7 text-xs font-black uppercase tracking-[0.2em] shadow-2xl flex items-center gap-4 transition-all hover:scale-105 active:scale-95 group">
          Update Professional Profile
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-primary-900 group-hover:rotate-12 transition-transform">
            <CheckCircle2 size={16} />
          </div>
        </Button>
      </div>
    </div>
  );
};

export default ChefProfileSettings;
