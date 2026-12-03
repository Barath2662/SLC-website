import React, { useState, useEffect } from 'react';
import {
  Phone,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Send,
  Calendar,
  MapPin,
  Users,
  Car,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { BRAND_DETAILS } from '@/constants/brand';
import { EnquiryFormData } from '@/types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { submitTravelEnquiry } from '@/services/api';
import { useContactModal } from '@/context/ContactModalContext';

export interface UniversalEnquiryFormProps {
  initialVehicle?: string;
  initialDestination?: string;
  initialService?: string;
  formTitle?: string;
  formSubtitle?: string;
}

const VEHICLE_OPTIONS = [
  { value: 'Not Sure Yet', label: 'Not Sure Yet (Advisor Will Recommend)' },
  { value: 'Hatchback', label: 'Hatchback (4 Passengers)' },
  { value: 'Sedan', label: 'Sedan (4 Passengers)' },
  { value: 'SUV', label: 'SUV (6 Passengers)' },
  { value: 'MVP', label: 'MVP — Innova Crysta (6–7 Passengers)' },
  { value: 'Tempo Traveller', label: 'Tempo Traveller (9 / 13 / 17 Seater)' },
  { value: 'Force Urbania', label: 'Force Urbania Luxury (13 / 16 Seater)' },
  { value: 'Executive Coach', label: 'Executive Coach (21 Seater)' },
  { value: 'Mini Bus', label: 'Mini Bus (35 Seater)' },
  { value: 'Luxury Tourist Bus', label: 'Luxury Tourist Bus (55 Seater)' },
];

const TRIP_TYPE_OPTIONS = [
  { value: 'Airport Transfers', label: 'Airport Transfers (CJB)' },
  { value: 'Outstation Trips & Round Trips', label: 'Outstation Trip / Round Trip' },
  { value: 'Family Vacation Tours', label: 'Family Holiday / Vacation' },
  { value: 'Temple & Pilgrimage Tours', label: 'Temple / Pilgrimage Tour' },
  { value: 'Wedding Guest Logistics', label: 'Wedding Transportation' },
  { value: 'Corporate & Executive Travel', label: 'Corporate / Business Travel' },
  { value: 'Employee Transport Services', label: 'Employee Transport Services' },
  { value: 'Industrial Visits & Educational Trips', label: 'Industrial Visit / College Tour' },
  { value: 'School & College Excursions', label: 'School & College Excursions' },
  { value: 'Local Coimbatore Sightseeing', label: 'Local Coimbatore Sightseeing' },
  { value: 'Other', label: 'Other Special Journey' },
];

const normalizeVehicleValue = (raw?: string): string => {
  if (!raw) return '';
  const exact = VEHICLE_OPTIONS.find((opt) => opt.value.toLowerCase() === raw.toLowerCase());
  if (exact) return exact.value;

  const lower = raw.toLowerCase();
  if (lower.includes('hatchback')) return 'Hatchback';
  if (lower.includes('sedan')) return 'Sedan';
  if (lower.includes('urbania')) return 'Force Urbania';
  if (lower.includes('tempo')) return 'Tempo Traveller';
  if (lower.includes('mvp') || lower.includes('crysta')) return 'MVP';
  if (lower.includes('suv')) return 'SUV';
  if (lower.includes('coach')) return 'Executive Coach';
  if (lower.includes('mini bus')) return 'Mini Bus';
  if (lower.includes('bus')) return 'Luxury Tourist Bus';
  return '';
};

const normalizeServiceValue = (raw?: string): string => {
  if (!raw) return '';
  const exact = TRIP_TYPE_OPTIONS.find((opt) => opt.value.toLowerCase() === raw.toLowerCase());
  if (exact) return exact.value;

  const lower = raw.toLowerCase();
  if (lower.includes('airport')) return 'Airport Transfers';
  if (lower.includes('outstation')) return 'Outstation Trips & Round Trips';
  if (lower.includes('family')) return 'Family Vacation Tours';
  if (lower.includes('temple') || lower.includes('pilgrimage')) return 'Temple & Pilgrimage Tours';
  if (lower.includes('wedding')) return 'Wedding Guest Logistics';
  if (lower.includes('corporate')) return 'Corporate & Executive Travel';
  if (lower.includes('employee')) return 'Employee Transport Services';
  if (lower.includes('industrial')) return 'Industrial Visits & Educational Trips';
  if (lower.includes('school') || lower.includes('college')) return 'School & College Excursions';
  if (lower.includes('local')) return 'Local Coimbatore Sightseeing';
  return '';
};

export const UniversalEnquiryForm: React.FC<UniversalEnquiryFormProps> = ({
  initialVehicle,
  initialDestination,
  initialService,
  formTitle = 'Request a Travel Quote',
  formSubtitle = 'Fill in your journey details. Our travel advisor will contact you within 15–30 minutes with the best travel plan.',
}) => {
  const { openCallModal, openWhatsAppModal } = useContactModal();

  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    pickupLocation: '',
    destination: initialDestination || '',
    travelDate: '',
    vehicleCategory: normalizeVehicleValue(initialVehicle),
    passengerCount: '',
    tripType: normalizeServiceValue(initialService),
    message: '',
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      destination: initialDestination || prev.destination,
      vehicleCategory: normalizeVehicleValue(initialVehicle) || prev.vehicleCategory,
      tripType: normalizeServiceValue(initialService) || prev.tripType,
    }));
  }, [initialVehicle, initialDestination, initialService]);

  const [honeypot, setHoneypot] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [savedToServer, setSavedToServer] = useState(true);

  const validatePhone = (phoneStr: string) => {
    const cleaned = phoneStr.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setPhoneError('Please enter a valid 10-digit Indian mobile number.');
      return false;
    }
    setPhoneError('');
    return true;
  };

  const buildWhatsAppSummary = () => {
    const lines = [
      `Hello Srii Lakshmi Cab, I would like to request a travel quote:`,
      `• Name: ${formData.name}`,
      `• Phone: ${formData.phone}`,
      `• Pickup: ${formData.pickupLocation}`,
      `• Destination: ${formData.destination}`,
      `• Travel Date: ${formData.travelDate}`,
      formData.passengerCount ? `• Passengers: ${formData.passengerCount}` : null,
      formData.vehicleCategory ? `• Vehicle: ${formData.vehicleCategory}` : null,
      formData.tripType ? `• Trip Type: ${formData.tripType}` : null,
      formData.message ? `• Notes: ${formData.message}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (honeypot) {
      return;
    }

    if (!validatePhone(formData.phone)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitTravelEnquiry({
        ...formData,
        honeypot,
      });

      if (res.success) {
        setSavedToServer(res.savedToServer !== false);
        setIsSuccess(true);
      } else {
        setSubmitError(res.error || 'Failed to submit enquiry. Please try again or call us directly.');
      }
    } catch (err) {
      console.error(err);
      setSubmitError('Unable to reach server. Please use WhatsApp or Call Desk below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setSubmitError('');
    setFormData({
      name: '',
      phone: '',
      pickupLocation: '',
      destination: initialDestination || '',
      travelDate: '',
      vehicleCategory: normalizeVehicleValue(initialVehicle),
      passengerCount: '',
      tripType: normalizeServiceValue(initialService),
      message: '',
    });
  };

  if (isSuccess) {
    return (
      <div className="bg-white border border-[#C89B3C]/45 rounded-3xl p-6 sm:p-10 text-center space-y-6 shadow-xl gold-border-glow animate-in fade-in duration-300">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8A6112]">
            {savedToServer ? 'Enquiry Received' : 'Trip Details Ready'}
          </span>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#141E2B]">
            Thank You, {formData.name}!
          </h3>
          {savedToServer ? (
            <p className="text-[#475569] text-sm max-w-md mx-auto leading-relaxed">
              Thank you for choosing <strong className="text-[#141E2B]">{BRAND_DETAILS.name}</strong>. Our travel advisor will contact you shortly at{' '}
              <span className="text-[#8A6112] font-semibold">{formData.phone}</span> with the best travel plan.
            </p>
          ) : (
            <p className="text-[#475569] text-sm max-w-md mx-auto leading-relaxed">
              Our online enquiry server is currently in static mode. Tap <strong className="text-[#141E2B]">Send via WhatsApp</strong> below to dispatch your filled details directly to our 24×7 travel desk, or call us immediately.
            </p>
          )}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
            onClick={() => openWhatsAppModal(buildWhatsAppSummary())}
            leftIcon={<MessageSquare className="w-4 h-4" />}
          >
            {savedToServer ? 'Also Send via WhatsApp' : 'Send via WhatsApp Now'}
          </Button>

          <Button
            variant="outline"
            size="md"
            className="w-full sm:w-auto"
            onClick={openCallModal}
            leftIcon={<Phone className="w-4 h-4" />}
          >
            Click to Call Desk
          </Button>
        </div>

        <div className="pt-2 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#64748B] hover:text-[#141E2B] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Submit Another Enquiry</span>
          </button>
          <p className="text-[11px] text-[#64748B]">
            Average response time: 15–30 minutes (24×7 Support).
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E5DFD3] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl space-y-6">
      <div className="space-y-1.5">
        <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#141E2B]">{formTitle}</h3>
        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{formSubtitle}</p>
      </div>

      {submitError && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Hidden Honeypot Field for anti-spam */}
        <input
          type="text"
          name="website_url_hp"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Your Name"
            placeholder="Enter your full name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <Input
            label="Mobile Phone Number"
            placeholder="10-digit mobile number"
            type="tel"
            inputMode="numeric"
            required
            error={phoneError}
            value={formData.phone}
            onChange={(e) => {
              setFormData({ ...formData, phone: e.target.value });
              if (phoneError) validatePhone(e.target.value);
            }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Pickup Location"
            placeholder="e.g. Singanallur, Coimbatore / Airport"
            required
            leftIcon={<MapPin className="w-4 h-4" />}
            value={formData.pickupLocation}
            onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
          />

          <Input
            label="Destination"
            placeholder="e.g. Ooty / Munnar / Local / Airport"
            required
            leftIcon={<MapPin className="w-4 h-4 text-[#9E731B]" />}
            value={formData.destination}
            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Travel Date"
            type="date"
            required
            leftIcon={<Calendar className="w-4 h-4" />}
            value={formData.travelDate}
            onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
          />

          <Input
            label="Passenger Count"
            type="number"
            min={1}
            max={100}
            placeholder="e.g. 4, 12, 35"
            leftIcon={<Users className="w-4 h-4" />}
            value={formData.passengerCount || ''}
            onChange={(e) => setFormData({ ...formData, passengerCount: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Preferred Vehicle"
            options={VEHICLE_OPTIONS}
            placeholder="Select Vehicle Category"
            leftIcon={<Car className="w-4 h-4" />}
            value={formData.vehicleCategory || ''}
            onChange={(e) => setFormData({ ...formData, vehicleCategory: e.target.value })}
          />

          <Select
            label="Trip Type"
            options={TRIP_TYPE_OPTIONS}
            placeholder="Select Journey Purpose"
            leftIcon={<Compass className="w-4 h-4" />}
            value={formData.tripType || ''}
            onChange={(e) => setFormData({ ...formData, tripType: e.target.value })}
          />
        </div>

        <Textarea
          label="Additional Details (Optional)"
          placeholder="Mention pickup time, luggage details, multi-day stops, or special requests..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full shadow-md"
          isLoading={isSubmitting}
          rightIcon={<Send className="w-4 h-4" />}
        >
          Submit Travel Enquiry
        </Button>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-[#64748B] text-center">
          <span className="flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#9E731B] shrink-0" />
            <span>Your contact info is strictly confidential.</span>
          </span>
          <span className="hidden sm:inline">•</span>
          <span>No advance payment required to enquire.</span>
        </div>
      </form>
    </div>
  );
};
