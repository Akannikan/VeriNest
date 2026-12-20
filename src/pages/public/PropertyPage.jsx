import { ArrowLeft, Bath, BedDouble, CarFront, Heart, MapPin, Share2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { formatPrice, properties } from "../../constants/properties";

export function PropertyPage() {
  const { propertyId } = useParams();
  const navigate = useNavigate();
  const property = properties.find((item) => item.id === propertyId) || properties[0];
  const [showBooking, setShowBooking] = useState(false);

  return (
    <div className="min-h-screen bg-white pb-28 text-slate-800">
      <div className="relative h-72 sm:h-96">
        <img src={property.image} alt={property.title} className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 top-0 flex justify-between p-4">
          <button onClick={() => navigate(-1)} className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#35105f] shadow" aria-label="Go back"><ArrowLeft className="h-5 w-5" /></button>
          <div className="flex gap-2">
            <button className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#35105f] shadow" aria-label="Save property"><Heart className="h-5 w-5" /></button>
            <button className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#35105f] shadow" aria-label="Share property"><Share2 className="h-5 w-5" /></button>
          </div>
        </div>
      </div>

      <main className="relative mx-auto max-w-5xl px-5">
        <section className="-mt-5 rounded-t-3xl bg-white px-1 pt-6">
          {property.publicationStatus === "Published" && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#e7f8f2] px-2.5 py-1 text-xs font-bold text-[#0a9c73]">
              <ShieldCheck className="h-4 w-4" /> Verified listing
            </span>
          )}
          <h1 className="mt-3 text-2xl font-black text-slate-900">{property.title}</h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin className="h-4 w-4" /> {property.area}, {property.city}, Kwara State</p>
          <p className="mt-4 text-2xl font-black text-[#35105f]">{formatPrice(property.price)} <span className="text-sm font-medium text-slate-500">/year</span></p>

          <div className="mt-5 grid grid-cols-4 divide-x rounded-xl border border-slate-100 py-3 text-center">
            {[
              [BedDouble, property.bedrooms, "Bedrooms"],
              [Bath, property.bathrooms, "Bathrooms"],
              [CarFront, property.parking, "Parking"],
              [MapPin, property.area, "Area"],
            ].map(([Icon, value, label]) => (
              <div key={label} className="flex flex-col items-center">
                <Icon className="h-5 w-5 text-[#35105f]" />
                <strong className="mt-1 text-sm">{value}</strong>
                <span className="text-[10px] text-slate-400">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h2 className="font-black text-slate-900">About this property</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">A spacious residential property located in a calm and accessible part of {property.area}. It offers comfortable family living with reliable access, generous room sizes and essential facilities.</p>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-100 bg-white p-4">
        <div className="mx-auto flex max-w-5xl gap-3">
          <button className="h-12 flex-1 rounded-xl border border-[#35105f] font-bold text-[#35105f]">Call agent</button>
          <button onClick={() => setShowBooking(true)} className="h-12 flex-1 rounded-xl bg-[#35105f] font-bold text-white">Book inspection</button>
        </div>
      </div>

      {showBooking && (
        <div className="fixed inset-0 z-50 flex items-end bg-slate-950/30 sm:items-center sm:justify-center">
          <section className="w-full rounded-t-3xl bg-white p-5 sm:max-w-md sm:rounded-3xl">
            <h2 className="text-lg font-black text-[#35105f]">Book inspection</h2>
            <p className="mt-1 text-sm text-slate-500">{property.title}, {property.area}</p>
            <label className="mt-5 block text-sm font-bold text-slate-700">Preferred date
              <input type="date" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-3" />
            </label>
            <label className="mt-4 block text-sm font-bold text-slate-700">Preferred time
              <select className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-3"><option>10:00 AM</option><option>12:00 PM</option><option>2:00 PM</option></select>
            </label>
            <button onClick={() => { setShowBooking(false); navigate("/"); }} className="mt-5 h-12 w-full rounded-xl bg-[#35105f] font-bold text-white">Confirm inspection</button>
          </section>
        </div>
      )}
    </div>
  );
}
