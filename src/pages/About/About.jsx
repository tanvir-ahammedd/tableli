import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Lock, SlidersHorizontal, ChefHat, Home } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export default function About() {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full flex flex-col items-center">

      {/* 1. Hero Section */}
      <section className="relative w-full min-h-screen flex items-center text-white pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url("/ab_hero.png")' }}
        />
        <div className="absolute inset-0 bg-black/40 z-10" />

        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 flex flex-col gap-4">
          <p className="text-sm tracking-[0.2em] uppercase font-medium">Our Legacy</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1]">
            Elevating the Art of<br className="hidden md:block" />
            the Private Table.
          </h1>
          <p className="text-base md:text-lg text-gray-200 mt-2 max-w-xl leading-relaxed">
            Epicurean was born from a singular vision: to bridge the gap between world-class culinary artistry and the intimacy of the home.
          </p>
        </div>
      </section>

      {/* 2. Journey Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-32">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-24 items-center">
          <div className="flex flex-col gap-6 md:pr-8">
            <h2 className="text-3xl md:text-5xl font-serif font-medium leading-tight">
              A Journey Through<br />Taste and Time
            </h2>
            <div className="text-gray-600 flex flex-col gap-6 leading-relaxed">
              <p>
                Tableli began in 2024 out of a desire to redefine the private dining experience. We saw a growing demand for intimate, personalized dining in a world where restaurant experiences often feel rushed or impersonal.
              </p>
              <p>
                Today, we are proud to offer a platform that connects culinary talent with those who appreciate the fine art of dining in the comfort of their own homes.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full rounded-3xl overflow-hidden shadow-sm">
            <img
              src="/ab_1.png"
              alt="Chef plating food carefully"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="w-full bg-[#F5F5F5] py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Mission Card */}
            <div className="bg-white p-10 md:p-14 lg:p-16 rounded-[2rem] shadow-sm flex flex-col gap-8 transition-transform hover:-translate-y-1 duration-300">
              <div className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center bg-gray-50">
                <Target className="w-6 h-6 text-gray-700" strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl font-serif font-medium">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                To elevate the everyday, transforming a meal into a memorable event of quality, elegance, and extraordinary culinary artistry.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-[#0A0A0A] text-white p-10 md:p-14 lg:p-16 rounded-[2rem] flex flex-col gap-8 transition-transform hover:-translate-y-1 duration-300">
              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center">
                <Eye className="w-6 h-6 text-[#D4AF37]" strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl font-serif font-medium">Our Vision</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                To be the premier platform connecting discerning food lovers with the most talented private chefs for the ultimate dining experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Philosophy Section */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 flex flex-col items-center">
        <div className="text-center max-w-3xl mb-16 md:mb-24 flex flex-col gap-6">
          <h2 className="text-3xl md:text-5xl font-serif font-medium">The Philosophy of Bespoke</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            We believe that true luxury is found in the details. From the selection of the finest ingredients to the seamless execution of a flawlessly served meal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full">
          {/* Provenance */}
          <div className="flex flex-col items-center text-center gap-6 group">
            <div className="w-full aspect-square rounded-[2rem] overflow-hidden relative mb-2">
              <img src="/ab_2.png" alt="Fresh ingredients" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col gap-3 px-4">
              <h4 className="text-xl font-medium">Provenance</h4>
              <p className="text-gray-600 leading-relaxed">
                Sourcing the finest produce from local farms and artisanal producers.
              </p>
            </div>
          </div>

          {/* Curation */}
          <div className="flex flex-col items-center text-center gap-6 group">
            <div className="w-full aspect-square rounded-[2rem] overflow-hidden relative mb-2">
              <img src="/ab_3.png" alt="Plated dish" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col gap-3 px-4">
              <h4 className="text-xl font-medium">Curation</h4>
              <p className="text-gray-600 leading-relaxed">
                Personalized menus tailored to your exact tastes, dietary needs, and the occasion.
              </p>
            </div>
          </div>

          {/* Hospitality */}
          <div className="flex flex-col items-center text-center gap-6 group">
            <div className="w-full aspect-square rounded-[2rem] overflow-hidden relative mb-2">
              <img src="/ab_4.png" alt="Pouring wine" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col gap-3 px-4">
              <h4 className="text-xl font-medium">Hospitality</h4>
              <p className="text-gray-600 leading-relaxed">
                An unobtrusive and refined service that anticipates and caters to every desire.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Benefits Section */}
      <section className="w-full bg-[#0A0A0A] text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8">
            <h2 className="text-3xl md:text-5xl font-serif font-medium max-w-xl leading-tight">
              The Unrivaled Benefits of the<br className="hidden md:block" />Private Table
            </h2>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed mb-2 md:mb-4">
              Discover the unmatched advantages of choosing a personalized dining experience over traditional dining.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-white/10 rounded-3xl p-8 lg:p-10 flex flex-col gap-6 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
              <Lock className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
              <div className="flex flex-col gap-3">
                <h4 className="font-medium text-lg">Total Privacy</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Enjoy intimate conversations without the distractions of a public restaurant.
                </p>
              </div>
            </div>

            <div className="border border-white/10 rounded-3xl p-8 lg:p-10 flex flex-col gap-6 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
              <SlidersHorizontal className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
              <div className="flex flex-col gap-3">
                <h4 className="font-medium text-lg">Pure Customization</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Menus designed around your exact dietary needs, preferences, and tastes.
                </p>
              </div>
            </div>

            <div className="border border-white/10 rounded-3xl p-8 lg:p-10 flex flex-col gap-6 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
              <ChefHat className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
              <div className="flex flex-col gap-3">
                <h4 className="font-medium text-lg">Culinary Insight</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Interact directly with the chef to learn techniques, origins, and pairings.
                </p>
              </div>
            </div>

            <div className="border border-white/10 rounded-3xl p-8 lg:p-10 flex flex-col gap-6 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
              <Home className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
              <div className="flex flex-col gap-3">
                <h4 className="font-medium text-lg">Home Comfort</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Relax in a familiar space directly after dinner without a commute home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="relative w-full rounded-[2.5rem] overflow-hidden py-24 md:py-32 px-6 text-center flex flex-col items-center justify-center">
          {/* Using hw_hero.png for the bokeh effect */}
          <div
            className="absolute inset-0 bg-cover bg-center z-0 scale-105"
            style={{ backgroundImage: 'url("/hw_hero.png")' }}
          />
          <div className="absolute inset-0 bg-black/60 z-10 backdrop-blur-[2px]" />

          <div className="relative z-20 flex flex-col items-center gap-8 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-white leading-tight">
              Begin Your Culinary<br />Journey.
            </h2>
            <p className="text-gray-300 text-lg">
              Ready to experience Tableli? Browse our chefs or apply as a chef today.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
              <Link to="/browse-chefs" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full sm:w-auto rounded-full px-8 py-3.5 text-sm h-auto bg-[#FDE047] text-black hover:bg-[#FDE047]/90 font-medium border-none shadow-none">
                  Browse Our Chefs
                </Button>
              </Link>
              <Button variant="outline" className="w-full sm:w-auto rounded-full px-8 py-3.5 text-sm h-auto border-white/30 text-white hover:bg-white/10 font-medium backdrop-blur-sm">
                Application
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
