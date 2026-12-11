'use client';

import { useState } from 'react';

const SERVICES = [
  {
    id: 'bath-basic',
    title: 'Bath & Basic Grooming',
    duration: '60 mins',
    price: 799,
    description: 'Warm bath, blow-dry, nail trim, ear cleaning, and coat brushing.',
  },
  {
    id: 'full-groom',
    title: 'Full Styling & Haircut',
    duration: '90 mins',
    price: 1299,
    description: 'Complete bath package plus breed-specific haircut and sanitary trim.',
  },
  {
    id: 'vet-visit',
    title: 'At-Home Vet Visit',
    duration: '45 mins',
    price: 999,
    description: 'Licensed vet checkup, deworming, and digital health notes at home.',
  },
];

export default function HomePage() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navigation */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <span className="text-xl font-bold text-blue-600">PawCare</span>
          <a
            href="#services"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-5xl px-4 py-12">
        <section className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted Pet Grooming &amp; Vet Visits at Your Doorstep
          </h1>
          <p className="mx-auto max-w-2xl text-base text-slate-600">
            Skip stressful clinic trips. Book background-verified pet groomers and licensed vets
            with transparent, fixed pricing.
          </p>
        </section>

        {/* Service Cards */}
        <section id="services">
          <h2 className="mb-6 text-xl font-semibold">Popular Services</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SERVICES.map((service) => {
              const isSelected = selectedId === service.id;
              return (
                <div
                  key={service.id}
                  className={`flex flex-col justify-between rounded-xl border bg-white p-6 shadow-sm transition ${
                    isSelected ? 'border-blue-600 ring-2 ring-blue-200' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-wide text-blue-600">
                        {service.duration}
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        ₹{service.price}
                      </span>
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                    <p className="mb-6 text-sm text-slate-600">{service.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    className={`w-full rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                      isSelected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {isSelected ? 'Selected' : 'Select Package'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}