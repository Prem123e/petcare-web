'use client';

import { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const PET_SIZES = {
  small: { label: 'Small (up to 10 kg)', addon: 0 },
  medium: { label: 'Medium (10–25 kg)', addon: 200 },
  large: { label: 'Large (25+ kg)', addon: 400 },
};

const SERVICES = [
  {
    id: 'bath-basic',
    title: 'Bath & Basic Grooming',
    duration: '60 mins',
    basePrice: 799,
    description: 'Warm bath, blow-dry, nail trim, ear cleaning, and coat brushing.',
  },
  {
    id: 'full-groom',
    title: 'Full Styling & Haircut',
    duration: '90 mins',
    basePrice: 1299,
    description: 'Complete bath package plus breed-specific haircut and sanitary trim.',
  },
  {
    id: 'vet-visit',
    title: 'At-Home Vet Visit',
    duration: '45 mins',
    basePrice: 999,
    description: 'Licensed vet checkup, deworming, and digital health notes at home.',
  },
];

const TIME_SLOTS = ['09:00 AM', '11:30 AM', '02:30 PM', '05:00 PM'];

export default function HomePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [petSize, setPetSize] = useState('small');
  const [activeService, setActiveService] = useState(null);
  const [petName, setPetName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(null);

  const sizeAddon = PET_SIZES[petSize].addon;

 function openBooking(service) {
    setActiveService(service);
    setPetName('');
    setPhone('');
    setDate('');
    setSlot('');
    setError('');
    setConfirmed(null);
  }

  function closeModal() {
    setActiveService(null);
    setError('');
  }

 async function handleSubmit(e) {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (!petName.trim()) {
      setError('Please enter your pet name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!date) {
      setError('Please choose a preferred date.');
      return;
    }
    if (!slot) {
      setError('Please select a time slot.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const totalPrice = activeService.basePrice + sizeAddon;
    const { error: dbError } = await supabase.from('bookings').insert([
      {
        service_title: activeService.title,
        pet_size: PET_SIZES[petSize].label,
        pet_name: petName.trim(),
        phone: cleanPhone,
        booking_date: date,
        time_slot: slot,
        total_price: totalPrice,
      },
    ]);

    setIsSubmitting(false);

    if (dbError) {
      setError(`Could not save booking: ${dbError.message}`);
      return;
    }

    setConfirmed({
      serviceTitle: activeService.title,
      totalPrice,
      petSizeLabel: PET_SIZES[petSize].label,
      petName: petName.trim(),
      phone: cleanPhone,
      date,
      slot,
    });
  }
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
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

      <main className="mx-auto max-w-5xl px-4 py-12">
        <section className="mb-10 text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted Pet Grooming &amp; Vet Visits at Your Doorstep
          </h1>
          <p className="mx-auto max-w-2xl text-base text-slate-600">
            Skip stressful clinic trips. Book background-verified pet groomers and licensed vets
            with transparent, fixed pricing.
          </p>
        </section>

        {/* Pet Size Selector */}
        <section id="services">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold">Popular Services</h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Pet size">
              {Object.entries(PET_SIZES).map(([key, info]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPetSize(key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    petSize === key
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {info.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SERVICES.map((service) => {
              const finalPrice = service.basePrice + sizeAddon;
              return (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-wide text-blue-600">
                        {service.duration}
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        ₹{finalPrice}
                      </span>
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                    <p className="mb-6 text-sm text-slate-600">{service.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBooking(service)}
                    className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    Select Package
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Booking Modal */}
      {activeService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold">
                {confirmed ? 'Booking Confirmed' : activeService.title}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {confirmed ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-emerald-800">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-medium">
                    Your doorstep visit for {confirmed.petName} is scheduled.
                  </span>
                </div>
                <div className="space-y-1.5 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
                  <p><strong>Package:</strong> {confirmed.serviceTitle}</p>
                  <p><strong>Pet Size:</strong> {confirmed.petSizeLabel}</p>
                  <p><strong>Date &amp; Slot:</strong> {confirmed.date} at {confirmed.slot}</p>
                  <p><strong>Total Payable:</strong> ₹{confirmed.totalPrice}</p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-900">
                  {PET_SIZES[petSize].label} — <strong>₹{activeService.basePrice + sizeAddon}</strong>
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                    {error}
                  </p>
                )}

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Pet Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder="e.g., Bruno"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    10-Digit Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 9876543210"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-sm font-medium">
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium">
                      Time Slot <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                      <option value="">Select slot</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button

                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {isSubmitting ? 'Saving Booking...' : `Confirm Booking (₹${activeService.basePrice + sizeAddon})`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}