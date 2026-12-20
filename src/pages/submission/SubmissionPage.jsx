import { ArrowLeft, Building2, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export function SubmissionPage() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f8f9fc] px-5 text-center">
        <div className="max-w-sm rounded-3xl bg-white p-8 shadow-[0_12px_40px_rgba(53,16,95,0.08)]">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#0fae82] text-white"><Building2 className="h-8 w-8" /></div>
          <h1 className="mt-5 text-2xl font-black text-[#35105f]">Submission received</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">The property will be reviewed before it can be published. This does not confirm agent identity or physical inspection.</p>
          <button onClick={() => navigate("/")} className="mt-6 h-12 w-full rounded-xl bg-[#35105f] font-bold text-white">Back to home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <header className="flex items-center gap-3 bg-white px-4 py-5">
        <button onClick={() => navigate(-1)} className="grid h-10 w-10 place-items-center rounded-full" aria-label="Go back"><ArrowLeft className="h-5 w-5" /></button>
        <h1 className="font-black text-[#35105f]">Submit a property</h1>
      </header>
      <main className="mx-auto max-w-xl p-5">
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="space-y-4 rounded-2xl bg-white p-5">
          <label className="block text-sm font-bold text-slate-700">Property title
            <input required className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-3 font-normal" placeholder="e.g. 3 Bedroom Apartment" />
          </label>
          <label className="block text-sm font-bold text-slate-700">Area
            <select className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-3 font-normal"><option>Tanke</option><option>GRA</option><option>Fate</option><option>Agbo Oba</option></select>
          </label>
          <label className="block text-sm font-bold text-slate-700">Annual rent
            <input required type="number" min="0" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-3 font-normal" placeholder="NGN" />
          </label>
          <label className="block text-sm font-bold text-slate-700">Property description
            <textarea required rows="4" className="mt-2 w-full rounded-xl border border-slate-200 p-3 font-normal" placeholder="Describe the property and available amenities" />
          </label>
          <button type="button" className="flex h-24 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 text-sm font-bold text-slate-500">
            <Upload className="mb-2 h-5 w-5" /> Add property photos
          </button>
          <button type="submit" className="h-12 w-full rounded-xl bg-[#35105f] font-bold text-white">Submit for review</button>
        </form>
      </main>
    </div>
  );
}
