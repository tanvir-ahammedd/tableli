import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Camera, Ship, Home, PartyPopper, User, Plus, MoveRight, 
  CloudUpload, Image, LayoutGrid, ShieldCheck, FileText, 
  Banknote, AtSign, Globe, Check, Coffee, Utensils, Star
} from 'lucide-react';
import { OnboardingLayout } from './components/OnboardingLayout';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { UploadArea } from '../../components/ui/UploadArea';
import { cn } from '../../utils/cn';

// --- Validation Schemas ---
const step1Schema = z.object({
  fullName: z.string().min(2, 'Required'),
  displayName: z.string().min(2, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(5, 'Required'),
  city: z.string().min(2, 'Required'),
  country: z.string().min(2, 'Required'),
  languages: z.array(z.string()).min(1, 'Select at least one language'),
  experience: z.string().min(1, 'Required'),
  position: z.string().min(2, 'Required'),
  cuisines: z.array(z.string()).min(1, 'Select at least one specialty'),
  category: z.string().min(1, 'Required'),
  bio: z.string().min(50, 'Bio should be at least 50 characters').max(500, 'Max 500 characters'),
});

const step2Schema = z.object({
  pricePerPerson: z.string().min(1, 'Required'),
  minBooking: z.string().min(1, 'Required'),
  menuTitle: z.string().min(2, 'Required'),
  menuDescription: z.string().min(10, 'Required'),
  selectedMenuTier: z.string().min(1, 'Required'),
  instagram: z.string().optional(),
  website: z.string().optional(),
});

const languagesList = ['ENGLISH', 'FRENCH', 'ITALIAN', 'JAPANESE', 'SPANISH'];
const cuisinesList = [
  'Asian', 'Seafood chef', 'Pastry chef', 'FRENCH', 'Grill & Bbq', 'Kosher',
  'Vegan', 'Vegetarian', 'Gluten-free', 'Keto', 'Paleo', 'Halal',
  'Farm-to-Table', 'Organic', 'Mediterranean', 'Indian',
  'Peruvian', 'Interfusion', 'Mexican', 'Italian', 'Morocan', 'Testing menu',
  'Spanish & tapas', 'Dairy free', 'Middle eastern', 'Healthy meal prep'
];

const ChefOnboarding = () => {
  const [step, setStep] = useState(1);
  const [selectedLanguages, setSelectedLanguages] = useState(['ENGLISH']);
  const [selectedCuisines, setSelectedCuisines] = useState(['FRENCH', 'Vegetarian', 'Organic', 'Interfusion', 'Healthy meal prep']);
  const [selectedCategory, setSelectedCategory] = useState('PERSONAL');
  const [selectedMenuTier, setSelectedMenuTier] = useState('GOURMET');

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(step === 1 ? step1Schema : step2Schema),
    defaultValues: {
      languages: ['ENGLISH'],
      cuisines: ['FRENCH', 'Vegetarian', 'Organic', 'Interfusion', 'Healthy meal prep'],
      category: 'PERSONAL',
      bio: '',
      selectedMenuTier: 'GOURMET',
    },
  });

  const bioValue = watch('bio') || '';

  const toggleItem = (list, setList, item, fieldName) => {
    const newList = list.includes(item)
      ? list.filter(i => i !== item)
      : [...list, item];
    setList(newList);
    setValue(fieldName, newList, { shouldValidate: true });
  };

  const nextStep = async () => {
    const isValid = await trigger();
    if (isValid) setStep(prev => prev + 1);
  };

  const onSubmit = (data) => {
    if (step < 3) {
      nextStep();
    } else {
      console.log('Onboarding complete:', data);
    }
  };

  const categories = [
    { id: 'YACHT', label: 'YACHT', icon: Ship },
    { id: 'VILLA', label: 'VILLA', icon: Home },
    { id: 'EVENT', label: 'EVENT', icon: PartyPopper },
    { id: 'PERSONAL', label: 'PERSONAL', icon: User },
  ];

  const menuTiers = [
    { id: 'BISTRO', title: 'Bistro Selection', courses: '3 Courses', price: '$120+', icon: Coffee },
    { id: 'GOURMET', title: 'Gourmet Experience', courses: '5 Courses', price: '$250+', icon: Utensils, recommended: true },
    { id: 'CHEFS_TABLE', title: 'Chef\'s Table', courses: '8 Courses', price: '$450+', icon: Star },
  ];

  return (
    <OnboardingLayout currentStep={step}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-16">
        
        {step === 1 && (
          <div className="flex flex-col gap-16 animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Section 01: Personal Information */}
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold text-accent tracking-[0.2em] uppercase">Section 01</span>
                <h2 className="text-4xl font-serif text-primary-900">Personal Information</h2>
              </div>

              {/* Profile Upload */}
              <div className="flex items-center gap-8">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-full border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-accent transition-colors overflow-hidden">
                    <Camera size={24} className="text-gray-300" />
                    <span className="text-[8px] font-bold text-gray-400 tracking-widest uppercase">Upload</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 max-w-xs">
                  <span className="text-sm font-bold text-primary-900">Profile Portrait</span>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">
                    High-resolution headshots in professional attire are recommended to establish trust with patrons.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-x-8 gap-y-10">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Full Name</label>
                  <Input placeholder="Julian Vasseur" {...register('fullName')} error={errors.fullName?.message} className="h-14 bg-[#FAFAFA] border-transparent" />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Display Name</label>
                  <Input placeholder="Chef Julian" {...register('displayName')} error={errors.displayName?.message} className="h-14 bg-[#FAFAFA] border-transparent" />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Email Address</label>
                  <Input placeholder="julian@vasseur-dining.com" {...register('email')} error={errors.email?.message} className="h-14 bg-[#FAFAFA] border-transparent" />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Phone Number</label>
                  <Input placeholder="+33 6 12 34 56 78" {...register('phone')} error={errors.phone?.message} className="h-14 bg-[#FAFAFA] border-transparent" />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">City</label>
                  <Input placeholder="Paris" {...register('city')} error={errors.city?.message} className="h-14 bg-[#FAFAFA] border-transparent" />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Country</label>
                  <Input placeholder="France" {...register('country')} error={errors.country?.message} className="h-14 bg-[#FAFAFA] border-transparent" />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Languages Spoken</label>
                <div className="flex flex-wrap gap-2">
                  {languagesList.map(lang => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleItem(selectedLanguages, setSelectedLanguages, lang, 'languages')}
                      className={cn(
                        "px-6 py-2 rounded-full border text-[10px] font-bold tracking-widest transition-all",
                        selectedLanguages.includes(lang) 
                          ? "bg-black text-white border-black" 
                          : "bg-white text-gray-400 border-gray-100 hover:border-gray-300"
                      )}
                    >
                      {lang}
                    </button>
                  ))}
                  <button type="button" className="w-10 h-8 flex items-center justify-center rounded-full border border-gray-100 text-gray-400 hover:border-gray-300">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Section 02: Professional Information */}
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold text-accent tracking-[0.2em] uppercase">Section 02</span>
                <h2 className="text-4xl font-serif text-primary-900">Professional Information</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-x-8 gap-y-10">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Years of Experience</label>
                  <Select 
                    options={[
                      { value: '1-3', label: '1-3 Years' },
                      { value: '3-5', label: '3-5 Years' },
                      { value: '5-10', label: '5-10 Years' },
                      { value: '10+', label: '10+ Years' }
                    ]}
                    {...register('experience')}
                    error={errors.experience?.message}
                    className="bg-[#FAFAFA] border-transparent"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Current Position</label>
                  <Input placeholder="Executive Chef" {...register('position')} error={errors.position?.message} className="h-14 bg-[#FAFAFA] border-transparent" />
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Cuisine Specialties</label>
                <div className="flex flex-wrap gap-3">
                  {cuisinesList.map(cuisine => (
                    <button
                      key={cuisine}
                      type="button"
                      onClick={() => toggleItem(selectedCuisines, setSelectedCuisines, cuisine, 'cuisines')}
                      className={cn(
                        "px-4 py-2.5 rounded-full border text-[10px] font-bold transition-all",
                        selectedCuisines.includes(cuisine) 
                          ? "bg-accent/20 border-accent text-primary-900" 
                          : "bg-white text-gray-400 border-gray-100 hover:border-gray-200"
                      )}
                    >
                      {cuisine}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Chef Category</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {categories.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(id);
                        setValue('category', id, { shouldValidate: true });
                      }}
                      className={cn(
                        "flex flex-col items-center justify-center p-6 rounded-2xl border transition-all gap-4",
                        selectedCategory === id 
                          ? "border-primary-900 bg-white ring-1 ring-primary-900 shadow-sm" 
                          : "border-transparent bg-[#F5F5F0] hover:bg-gray-100"
                      )}
                    >
                      <Icon size={24} className={cn(selectedCategory === id ? "text-primary-900" : "text-gray-400")} />
                      <span className={cn("text-[8px] font-bold tracking-[0.2em]", selectedCategory === id ? "text-primary-900" : "text-gray-400")}>
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">About / Professional Bio</label>
                <Controller
                  name="bio"
                  control={control}
                  render={({ field }) => (
                    <Textarea 
                      placeholder="Share your culinary philosophy, signature dishes, and professional journey..."
                      maxLength={500}
                      {...field}
                      error={errors.bio?.message}
                      className="bg-[#FAFAFA] border-transparent"
                    />
                  )}
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-16 animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Step Header */}
            <div className="flex flex-col gap-4">
              <h2 className="text-4xl font-serif text-primary-900">Portfolio & Verification</h2>
              <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
                Present your culinary artistry and establish trust with our exclusive clientele through detailed menus and verified documentation.
              </p>
            </div>

            {/* Section: Menu & Pricing */}
            <div className="bg-white border border-gray-100 rounded-3xl p-8 flex flex-col gap-10">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-primary-900 mb-1">Menu & Pricing</h3>
                  <p className="text-xs text-gray-400 font-medium">Define your value and signature offerings.</p>
                </div>
                <Badge variant="success" className="bg-[#F8F9FA] border border-gray-100 text-primary-900 gap-2 px-4 py-2 lowercase first-letter:uppercase">
                  <Banknote size={14} className="text-accent" /> Tiered Pricing Active
                </Badge>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Starting Price per Person</label>
                  <div className="relative">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
                    <Input placeholder="150" {...register('pricePerPerson')} error={errors.pricePerPerson?.message} className="pl-6 border-transparent border-b-gray-200 rounded-none bg-transparent h-10 py-0" />
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Sample Menu Title</label>
                  <Input placeholder="Le Printemps Signature Tasting" {...register('menuTitle')} error={errors.menuTitle?.message} className="border-transparent border-b-gray-200 rounded-none bg-transparent h-10 py-0" />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Minimum Booking Amount</label>
                  <div className="relative">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
                    <Input placeholder="600" {...register('minBooking')} error={errors.minBooking?.message} className="pl-6 border-transparent border-b-gray-200 rounded-none bg-transparent h-10 py-0" />
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Menu Description</label>
                  <Input placeholder="Describe the seasonal ingredients and culinary" {...register('menuDescription')} error={errors.menuDescription?.message} className="border-transparent border-b-gray-200 rounded-none bg-transparent h-10 py-0" />
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <label className="text-sm font-bold text-primary-900">Menu Builder</label>
                <div className="grid md:grid-cols-3 gap-6">
                  {menuTiers.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setSelectedMenuTier(tier.id);
                        setValue('selectedMenuTier', tier.id);
                      }}
                      className={cn(
                        "relative flex flex-col items-start p-6 rounded-2xl border transition-all text-left group",
                        selectedMenuTier === tier.id 
                          ? "border-accent bg-white shadow-lg ring-1 ring-accent" 
                          : "border-gray-100 bg-white hover:border-gray-200"
                      )}
                    >
                      {tier.recommended && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#B8860B] text-white text-[8px] font-black tracking-widest py-1 px-3 rounded-full">
                          RECOMMENDED
                        </div>
                      )}
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center mb-6 transition-colors",
                        selectedMenuTier === tier.id ? "bg-accent/10 text-accent" : "bg-[#FFF9E6] text-accent"
                      )}>
                        <tier.icon size={20} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-primary-900 mb-1">{tier.title}</h4>
                        <p className="text-[10px] text-gray-400 font-medium mb-3">{tier.courses}</p>
                        <p className="text-sm font-bold text-primary-900">{tier.price}</p>
                      </div>
                      <div className={cn(
                        "absolute top-6 right-6 w-5 h-5 rounded-full border flex items-center justify-center transition-all",
                        selectedMenuTier === tier.id ? "bg-accent border-accent text-white" : "border-gray-200 text-transparent"
                      )}>
                        {selectedMenuTier === tier.id ? <Check size={12} strokeWidth={4} /> : <Plus size={12} className="text-gray-300" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Section: Visual Portfolio */}
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-primary-900">Visual Portfolio</h3>
                <p className="text-xs text-gray-400 font-medium">High-resolution imagery is essential for premium bookings.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <UploadArea 
                  title="Dish Photography" 
                  subtitle="Drag or click to upload your finest plates (JPG, PNG)" 
                  icon={CloudUpload}
                  className="bg-white"
                />
                <UploadArea 
                  title="Event Highlights" 
                  subtitle="Photos of you in action or beautifully set tables" 
                  icon={LayoutGrid}
                  className="bg-white"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-x-8 gap-y-10 mt-4">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Instagram Profile</label>
                  <div className="relative">
                    <AtSign size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400" />
                    <Input placeholder="chef_artisan" {...register('instagram')} className="pl-6 border-transparent border-b-gray-200 rounded-none bg-transparent h-10 py-0" />
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold text-primary-900 tracking-widest uppercase">Portfolio Website</label>
                  <Input placeholder="https://yourname.com" {...register('website')} className="border-transparent border-b-gray-200 rounded-none bg-transparent h-10 py-0" />
                </div>
              </div>
            </div>

            {/* Section: Identity & Verification */}
            <div className="bg-[#FAFAFA] rounded-[40px] p-8 md:p-12 flex flex-col gap-10 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary-900">Identity & Verification</h3>
                  <p className="text-xs text-gray-400 font-medium">Encrypted and secure document storage.</p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center justify-between group hover:border-accent transition-colors cursor-pointer">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-accent">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-primary-900 mb-1">Curriculum Vitae</h4>
                      <p className="text-[10px] text-gray-400 font-medium italic">chef_profile_2024.pdf</p>
                    </div>
                  </div>
                  <Badge variant="accent" className="bg-accent/10 text-accent px-4 py-1.5">UPLOADED</Badge>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center justify-between group hover:border-accent transition-colors cursor-pointer">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-accent">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-primary-900 mb-1">Government ID</h4>
                      <p className="text-[10px] text-gray-400 font-medium italic">Passport_Scan.jpg</p>
                    </div>
                  </div>
                  <Badge variant="default" className="bg-gray-100 text-gray-400 px-4 py-1.5">PENDING</Badge>
                </div>

                <div className="bg-white rounded-2xl p-6 border-2 border-dashed border-gray-100 flex items-center justify-between group hover:border-accent transition-all cursor-pointer">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover:text-accent transition-colors">
                      <Star size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-primary-900 mb-1">Food Safety Certificate</h4>
                      <p className="text-[10px] text-gray-400 font-medium">Required for culinary service</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-300 group-hover:border-accent group-hover:text-accent transition-all">
                    <Plus size={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Action */}
        <div className="flex flex-col items-center gap-4 pt-8">
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="bg-black hover:bg-gray-900 text-white px-12 py-5 rounded-none font-bold text-xs tracking-widest uppercase flex items-center gap-3 shadow-2xl transition-all hover:scale-[1.02]"
          >
            Continue <MoveRight size={16} />
          </Button>
          {step > 1 && (
            <button 
              type="button" 
              onClick={() => setStep(prev => prev - 1)}
              className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-primary-900 transition-colors"
            >
              Go Back
            </button>
          )}
        </div>

      </form>
    </OnboardingLayout>
  );
};

export { ChefOnboarding };
