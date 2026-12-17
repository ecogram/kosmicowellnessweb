import { useState, useEffect, useRef, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Handshake, Loader2 } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Container } from '../components/ui/Container';
import { SEO } from '../components/SEO';
import { api } from '../services/api';

interface PartnerFormData {
  name: string;
  companyName: string;
  email: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  phone: string;
}

const INITIAL_FORM: PartnerFormData = {
  name: '',
  companyName: '',
  email: '',
  city: '',
  state: '',
  country: '',
  zipCode: '',
  phone: '',
};

const FORM_FIELDS: Array<{
  name: keyof PartnerFormData;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  colSpan?: string;
  required?: boolean;
}> = [
  {
    name: 'name',
    label: 'Name',
    placeholder: 'Enter your full name',
    autoComplete: 'name',
  },
  {
    name: 'companyName',
    label: 'Company Name',
    placeholder: 'Enter your company name (optional)',
    autoComplete: 'organization',
    required: false,
  },
  {
    name: 'city',
    label: 'City',
    placeholder: 'Enter your city',
    autoComplete: 'address-level2',
  },
  {
    name: 'state',
    label: 'State',
    placeholder: 'Enter your state',
    autoComplete: 'address-level1',
  },
  {
    name: 'country',
    label: 'Country',
    placeholder: 'Enter your country',
    autoComplete: 'country-name',
  },
  {
    name: 'zipCode',
    label: 'Zip Code',
    placeholder: 'Enter zip / postal code',
    autoComplete: 'postal-code',
  },
  {
    name: 'email',
    label: 'Email',
    placeholder: 'Enter your email address',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'phone',
    label: 'Phone',
    placeholder: 'Enter phone number',
    type: 'tel',
    autoComplete: 'tel',
  },
];

export function Partner() {
  const [formData, setFormData] = useState<PartnerFormData>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [isZipLoading, setIsZipLoading] = useState(false);
  const zipAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const cleanZip = formData.zipCode.trim();

    if (cleanZip.length < 4) {
      zipAbortRef.current?.abort();
      setIsZipLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      zipAbortRef.current?.abort();
      const controller = new AbortController();
      zipAbortRef.current = controller;
      setIsZipLoading(true);

      try {
        let detectedCity = '';
        let detectedState = '';
        let detectedCountry = '';

        if (/^\d{6}$/.test(cleanZip)) {
          try {
            const res = await axios.get(`https://api.postalpincode.in/pincode/${cleanZip}`, {
              signal: controller.signal,
            });
            if (res.data?.[0]?.Status === 'Success' && res.data[0].PostOffice?.length > 0) {
              const po = res.data[0].PostOffice[0];
              detectedCity = po.District || po.Block || po.Name || '';
              detectedState = po.State || '';
              detectedCountry = po.Country || 'India';
            }
          } catch (err: any) {
            if (err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') throw err;
          }

          if (!detectedCity && !detectedState) {
            const nomRes = await axios.get('https://nominatim.openstreetmap.org/search', {
              params: {
                postalcode: cleanZip,
                countrycodes: 'in',
                format: 'json',
                addressdetails: 1,
                limit: 1,
                'accept-language': 'en',
              },
              signal: controller.signal,
            });
            const addr = nomRes.data?.[0]?.address;
            if (addr) {
              detectedCity = addr.city || addr.town || addr.village || addr.county || addr.state_district || '';
              detectedState = addr.state || '';
              detectedCountry = addr.country || 'India';
            }
          }
        } else if (/^\d{5}$/.test(cleanZip)) {
          try {
            const res = await axios.get(`https://api.zippopotam.us/us/${cleanZip}`, {
              signal: controller.signal,
            });
            if (res.data?.places?.length > 0) {
              const place = res.data.places[0];
              detectedCity = place['place name'] || '';
              detectedState = place.state || '';
              detectedCountry = res.data.country || 'United States';
            }
          } catch (err: any) {
            if (err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') throw err;
          }
        }

        if (!detectedCity && !detectedState && !detectedCountry) {
          const res = await axios.get('https://nominatim.openstreetmap.org/search', {
            params: {
              postalcode: cleanZip,
              format: 'json',
              addressdetails: 1,
              limit: 1,
              'accept-language': 'en',
            },
            signal: controller.signal,
          });
          const addr = res.data?.[0]?.address;
          if (addr) {
            detectedCity = addr.city || addr.town || addr.village || addr.county || addr.state_district || '';
            detectedState = addr.state || '';
            detectedCountry = addr.country || '';
          }
        }

        if (!controller.signal.aborted && (detectedCity || detectedState || detectedCountry)) {
          setFormData((prev) => ({
            ...prev,
            city: detectedCity || prev.city,
            state: detectedState || prev.state,
            country: detectedCountry || prev.country,
          }));
        }
      } catch (err: any) {
        if (err?.name !== 'CanceledError' && err?.code !== 'ERR_CANCELED') {
          // Silently ignore lookup failures so user can still type manually
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsZipLoading(false);
        }
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      zipAbortRef.current?.abort();
    };
  }, [formData.zipCode]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    for (const field of FORM_FIELDS) {
      if (field.required !== false && !formData[field.name].trim()) {
        toast.error(`Please enter ${field.label}`);
        return;
      }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        ...(formData.companyName.trim() ? { companyName: formData.companyName.trim() } : {}),
        city: formData.city.trim(),
        state: formData.state.trim(),
        country: formData.country.trim(),
        zipCode: formData.zipCode.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
      };

      const res = await api.post('/partners', payload);
      const data = res.data;

      if (!data?.success) {
        throw new Error(data?.message || 'Submission failed');
      }

      const successMsg =
        data.message ||
        'Thank you! Your partner application has been submitted successfully. Our team will contact you soon.';

      if (data.isDuplicate) {
        toast(successMsg, { icon: 'ℹ️' });
      } else {
        toast.success(successMsg);
      }

      setSubmitMessage(successMsg);
      setIsSubmitted(true);
      setFormData(INITIAL_FORM);
    } catch (err: any) {
      const message =
        err?.response?.data?.message || err?.message || 'Unable to submit form. Please try again.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 md:py-20 bg-background">
      <SEO
        title="Partner With Kosmico Wellness"
        description="Submit your partnership inquiry to collaborate with Kosmico Wellness."
        keywords="Kosmico Wellness partner, business partnership, distributor, wholesale"
        canonicalUrl="https://www.kosmicowellness.com/partner"
      />

      <Container className="max-w-2xl mx-auto">
        <div className="text-center space-y-3 mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
            <Handshake className="w-4 h-4 text-[#0a7a40]" />
            <span>Partner With Us</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-extrabold text-neutral-900">
            Partner Form
          </h1>
          <p className="text-neutral-600 text-sm md:text-base max-w-lg mx-auto">
            Interested in partnering with Kosmico Wellness? Fill out your details below and our team will connect with you.
          </p>
        </div>

        <div className="bg-surface border border-border rounded-3xl shadow-sm p-6 sm:p-8 md:p-10">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#0a7a40] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-neutral-900">
                Thank You!
              </h2>
              <p className="text-sm text-neutral-600 max-w-md mx-auto">
                {submitMessage ||
                  'Your partner details have been saved. Our team will reach out to you shortly.'}
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-emerald-900 hover:bg-[#0a7a40] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {FORM_FIELDS.map((field) => (
                  <div key={field.name} className={field.colSpan || ''}>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor={`partner-${field.name}`}
                        className="block text-sm font-semibold text-neutral-800"
                      >
                        {field.label}
                        {field.required !== false && (
                          <>
                            {' '}
                            <span className="text-rose-500">*</span>
                          </>
                        )}
                      </label>
                      {field.name === 'zipCode' && isZipLoading && (
                        <span className="text-xs font-semibold text-[#0a7a40] animate-pulse">
                          Detecting...
                        </span>
                      )}
                    </div>
                    <input
                      id={`partner-${field.name}`}
                      name={field.name}
                      type={field.type || 'text'}
                      autoComplete={field.autoComplete}
                      required={field.required !== false}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-[#0a7a40] transition-all"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-6 rounded-xl bg-emerald-900 hover:bg-[#0a7a40] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </Container>
    </div>
  );
}
