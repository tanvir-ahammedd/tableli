import React from 'react';
import { Plus, Edit2, Trash2, Eye, ChefHat, Utensils, Star, CheckCircle2 } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';

const ChefMenus = () => {
  const menus = [
    {
      id: 1,
      title: "French Riviera Night",
      category: "Fine Dining",
      price: "$145 / person",
      courses: 5,
      image: "https://images.unsplash.com/photo-1550966841-3ee4ad6b105a?auto=format&fit=crop&q=80&w=400",
      isPopular: true,
      status: "Active"
    },
    {
      id: 2,
      title: "Rustic Italian Feast",
      category: "Casual Dining",
      price: "$95 / person",
      courses: 3,
      image: "https://images.unsplash.com/photo-1498579150354-977475b7ea0b?auto=format&fit=crop&q=80&w=400",
      isPopular: false,
      status: "Active"
    }
  ];

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-serif text-primary-900 italic">My Menus</h1>
          <p className="text-gray-500 font-medium">Create and manage your signature culinary offerings.</p>
        </div>
        <Button className="bg-primary-900 text-white hover:bg-black rounded-full px-8 py-6 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl">
          <Plus size={16} /> Create New Menu
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menus.map((menu) => (
          <Card key={menu.id} className="p-0 overflow-hidden border-transparent bg-white shadow-sm hover:shadow-xl transition-all group rounded-[32px]">
            <div className="relative h-56 overflow-hidden">
              <img src={menu.image} alt={menu.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 right-4 flex gap-2">
                {menu.isPopular && (
                  <Badge className="bg-accent/90 backdrop-blur-md text-primary-900 border-none font-black px-3 py-1 text-[8px] uppercase tracking-widest">Popular</Badge>
                )}
                <Badge variant="success" className="bg-white/90 backdrop-blur-md text-green-700 border-none font-black px-3 py-1 text-[8px] uppercase tracking-widest">{menu.status}</Badge>
              </div>
            </div>
            <div className="p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-accent">
                  <Star size={12} className="fill-accent" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{menu.category}</span>
                </div>
                <h3 className="text-xl font-serif text-primary-900 italic leading-tight">{menu.title}</h3>
              </div>
              
              <div className="flex items-center justify-between py-4 border-y border-gray-50">
                <div className="flex flex-col">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Base Price</span>
                  <span className="text-sm font-bold text-primary-900">{menu.price}</span>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Menu Depth</span>
                  <span className="text-sm font-bold text-primary-900">{menu.courses} Courses</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Button variant="outline" className="flex-1 rounded-xl border-gray-100 text-[10px] font-black uppercase tracking-widest py-4 flex items-center justify-center gap-2">
                  <Edit2 size={14} /> Edit
                </Button>
                <Button variant="outline" className="h-12 w-12 rounded-xl border-gray-100 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all">
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
        
        {/* Empty State / Add Menu Card */}
        <button className="h-full min-h-[400px] border-2 border-dashed border-gray-100 rounded-[32px] flex flex-col items-center justify-center gap-4 hover:border-accent hover:bg-accent/5 transition-all group">
          <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-accent group-hover:text-primary-900 transition-all">
            <Plus size={32} />
          </div>
          <div className="flex flex-col gap-1 text-center px-8">
            <span className="text-sm font-bold text-primary-900">Add Signature Menu</span>
            <p className="text-xs text-gray-400 font-medium">Design a new dining experience for your clients.</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default ChefMenus;
