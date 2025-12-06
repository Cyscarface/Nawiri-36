import React, { useState, useMemo } from 'react';
import { Property, Service } from '../types';
import { PROPERTIES, SERVICES } from '../constants';
import { MapPin, Bed, Bath, ArrowRight, Star } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

interface TenantDashboardProps {
  view: string;
  onNavigate: (path: string) => void;
}

const PropertyCard: React.FC<{ property: Property }> = ({ property }) => (
  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full group">
    <div className="relative h-48 overflow-hidden">
      <img 
        src={property.image} 
        alt={property.title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-emerald-700 shadow-sm">
        KES {property.price.toLocaleString()}/mo
      </div>
    </div>
    <div className="p-4 flex flex-col flex-1">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold text-slate-900 line-clamp-1">{property.title}</h3>
          <p className="text-slate-500 text-sm flex items-center gap-1 mt-1">
            <MapPin size={14} /> {property.address}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 my-3 text-slate-600 text-sm">
        <span className="flex items-center gap-1"><Bed size={16} /> {property.bedrooms} Beds</span>
        <span className="flex items-center gap-1"><Bath size={16} /> {property.bathrooms} Baths</span>
      </div>

      <div className="mt-auto pt-3 border-t border-slate-100 flex justify-between items-center">
         <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full font-medium">
           {property.type}
         </span>
         <Button size="sm" variant="ghost" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 p-0 px-2">
           View Details <ArrowRight size={16} className="ml-1" />
         </Button>
      </div>
    </div>
  </div>
);

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 hover:border-emerald-200 transition-colors">
    <img src={service.image} alt={service.name} className="w-16 h-16 rounded-lg object-cover" />
    <div className="flex-1">
      <h4 className="font-semibold text-slate-900">{service.name}</h4>
      <p className="text-sm text-slate-500">{service.category}</p>
      <div className="flex items-center gap-1 text-amber-500 text-xs mt-1">
        <Star size={12} fill="currentColor" /> {service.rating}
      </div>
    </div>
    <Button variant="outline" size="sm">Book</Button>
  </div>
);

export const TenantDashboard: React.FC<TenantDashboardProps> = ({ view, onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('All');

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter(p => 
      (filterType === 'All' || p.type === filterType) &&
      (p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
       p.address.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, filterType]);

  // Render logic based on specific sub-view could go here, but keeping it simple for dashboard
  if (view === 'services') {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Services Marketplace</h2>
            <p className="text-slate-600">Verified professionals for your home needs.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Hero */}
      <div className="bg-emerald-900 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 to-emerald-600 opacity-90"></div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-2">Find your place to thrive.</h2>
          <p className="text-emerald-100 mb-6">Search hundreds of listings, pay rent securely, and book top-rated home services.</p>
          
          <div className="flex flex-col sm:flex-row gap-2 bg-white/10 p-2 rounded-xl backdrop-blur-md border border-white/20">
            <Input 
              placeholder="Search by location..." 
              className="bg-white/90 border-0 focus:ring-0 text-slate-900 placeholder:text-slate-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button onClick={() => setFilterType('All')}>Search</Button>
          </div>
        </div>
      </div>

      {/* Quick Filters */}
      <div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {['All', 'Apartment', 'House', 'Studio'].map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filterType === type 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Properties */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-slate-900">Featured Listings</h3>
          <button className="text-emerald-600 text-sm font-medium hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.length > 0 ? (
            filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-xl border border-dashed border-slate-300">
              No properties found matching your search.
            </div>
          )}
        </div>
      </div>

      {/* Popular Services Preview */}
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-4">Popular Services</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.slice(0, 3).map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};