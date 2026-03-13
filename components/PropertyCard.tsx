// components/PropertyCard.tsx
import Link from "next/link"
import { Bed, Bath, Maximize, MapPin } from 'lucide-react';
import { Property } from '@/lib/api';

interface PropertyCardProps {
  property: Property;
  currencySymbol: string;
}

export default function PropertyCard({ property, currencySymbol }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'MYR' }).format(price);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-gray-800 shadow-sm">
          {property.type === 'buy' ? 'SELL' : 'DISEWA'}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{property.title}</h3>
        <div className="flex items-center text-gray-500 mb-4">
          <MapPin size={16} className="mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>
        
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center text-gray-600">
            <Bed size={18} className="mr-1" /> {property.beds} <span className="text-xs ml-1">Bilik Tidur</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Bath size={18} className="mr-1" /> {property.baths} <span className="text-xs ml-1">Bilik Air</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Maximize size={18} className="mr-1" /> {property.area} <span className="text-xs ml-1">sqft</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="text-2xl font-bold text-indigo-600">
            {formatPrice(property.price)}
          </span>
 <Link href={`/property/${property.id}`}>
  <span className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition cursor-pointer">
    Detail
  </span>
</Link>
        </div>
      </div>
    </div>
  );
}