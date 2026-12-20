import { Bath, BedDouble, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";

export function PropertyCard({ listing }) {
  const isPublished = listing.status === "Published";

  return (
    <Card interactive as={Link} to="/properties" className="block min-w-[17rem] overflow-hidden sm:min-w-0">
      <div className="relative h-44 overflow-hidden sm:h-48">
        <img
          src={listing.image}
          alt=""
          className="h-full w-full object-cover"
        />
        {isPublished ? (
          <Badge tone="inspected" className="absolute left-3 top-3 bg-white text-brand-teal-600 shadow-card">
            Sample listing
          </Badge>
        ) : (
          <Badge tone="pending" className="absolute left-3 top-3 bg-white shadow-card">
            Demo - pending
          </Badge>
        )}
      </div>

      <div className="p-4">
        <p className="text-lg font-black text-brand-purple-900">
          N{listing.rent}
          <span className="ml-1 text-xs font-medium text-slate-500">/year</span>
        </p>
        <h3 className="mt-1 font-bold text-slate-900">{listing.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {listing.area}, Ilorin
        </p>
        <div className="mt-3 flex gap-4 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-1">
            <BedDouble className="h-4 w-4" aria-hidden="true" />
            {listing.bedrooms} beds
          </span>
          <span className="flex items-center gap-1">
            <Bath className="h-4 w-4" aria-hidden="true" />
            {listing.bathrooms} baths
          </span>
        </div>
      </div>
    </Card>
  );
}
