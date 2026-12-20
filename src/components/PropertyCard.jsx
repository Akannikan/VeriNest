import { Bath, BedDouble, CarFront, Heart, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice } from "../constants/properties";

export function PropertyCard({ property }) {
  const isVerified = property.publicationStatus === "Published";

  return (
    <article className="min-w-[260px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_8px_30px_rgba(53,16,95,0.07)]">
      <Link to={`/properties/${property.id}`} className="block">
        <div className="relative h-44 overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
          <span
            className={`absolute left-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-bold text-white ${
              isVerified ? "bg-[#0fae82]" : "bg-[#f4a52c]"
            }`}
          >
            {isVerified ? "Verified" : "Pending"}
          </span>
          <button
            type="button"
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white text-[#35105f] shadow"
            aria-label={`Save ${property.title}`}
            onClick={(event) => event.preventDefault()}
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>
        <div className="p-4">
          <p className="text-lg font-extrabold text-[#35105f]">
            {formatPrice(property.price)}
            <span className="text-xs font-medium text-slate-500"> /year</span>
          </p>
          <h3 className="mt-1 font-bold text-slate-800">{property.title}</h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5" />
            {property.area}, {property.city}
          </p>
          <div className="mt-3 flex items-center gap-4 text-xs text-slate-600">
            <span className="flex items-center gap-1"><BedDouble className="h-4 w-4" /> {property.bedrooms}</span>
            <span className="flex items-center gap-1"><Bath className="h-4 w-4" /> {property.bathrooms}</span>
            {property.parking > 0 && <span className="flex items-center gap-1"><CarFront className="h-4 w-4" /> {property.parking}</span>}
          </div>
        </div>
      </Link>
    </article>
  );
}
