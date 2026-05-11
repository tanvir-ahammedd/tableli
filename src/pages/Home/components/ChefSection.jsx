import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';

const chefs = [
  {
    id: 1,
    name: "Chef Julian Vance",
    specialty: "Fine Dining • Michelin Star",
    description: "15 years crafting exquisite French and Mediterranean experiences.",
    image: "/h_2.png",
    rating: "4.9 (120)",
  },
  {
    id: 2,
    name: "Chef Sofia Rossi",
    specialty: "Authentic Italian",
    description: "Bringing the heart of Rome to your table with handmade pasta & local sourcing.",
    image: "/h_3.png",
    rating: "4.8 (95)",
  },
  {
    id: 3,
    name: "Chef Kenji Sato",
    specialty: "Contemporary Asian",
    description: "Masterful fusion of traditional Japanese flavors with modern dining styles.",
    image: "/h_4.png",
    rating: "5.0 (84)",
  }
];

export default function ChefSection() {
  return (
    <section id="chefs" className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-serif mb-4 text-primary-900">Elite Culinary Masters</h2>
          <p className="text-gray-500">Discover top-tier chefs ready to create magic in your kitchen.</p>
        </div>
        <Link to="/browse-chefs" className="hidden sm:inline-block">
          <Button variant="outline" className="rounded-full w-full">View all Chefs</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {chefs.map((chef) => (
          <Card key={chef.id} className="group cursor-pointer border-transparent shadow-none hover:shadow-xl transition-all duration-300">
            <Link to={`/chef/${chef.id}`} className="block relative h-80 overflow-hidden rounded-t-2xl">
              <img 
                src={chef.image} 
                alt={chef.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs font-semibold px-2 py-1 rounded-md flex items-center gap-1">
                ⭐ {chef.rating}
              </div>
            </Link>
            <CardContent className="pt-6">
              <h3 className="text-xl font-serif font-medium mb-1">{chef.name}</h3>
              <p className="text-accent text-sm font-semibold mb-4 uppercase tracking-wider">{chef.specialty}</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {chef.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 text-center sm:hidden">
        <Link to="/browse-chefs" className="block w-full">
          <Button variant="outline" className="rounded-full w-full">View all Chefs</Button>
        </Link>
      </div>
    </section>
  );
}
