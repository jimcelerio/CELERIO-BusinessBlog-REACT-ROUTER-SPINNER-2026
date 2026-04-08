import { MapPin, DollarSign, Users, Star } from "lucide-react";

const BusinessCard = ({ business, featured }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition cursor-pointer">
      <img
        src={business.image}
        alt={business.name}
        className="h-48 w-full object-cover"
      />
      <div className="p-5">
        <div className="flex justify-between items-center">
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
            {business.category}
          </span>
          {featured && (
            <span className="flex items-center gap-1 text-amber-500 text-xs font-medium">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </span>
          )}
        </div>
        <h3 className="font-bold text-lg text-slate-800 mt-3">{business.name}</h3>
        <p className="text-gray-600 text-sm line-clamp-2 mt-1">{business.description}</p>
        <div className="flex items-center gap-6 mt-4">
          <div className="flex items-center gap-1">
            <DollarSign className="w-3 h-3 text-green-500" />
            <span className="text-gray-600 text-sm">{business.revenue}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3 text-blue-500" />
            <span className="text-gray-600 text-sm">{business.employees}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-2">
          <MapPin className="w-3 h-3 text-red-500" />
          <span className="text-gray-600 text-sm">{business.location}</span>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
