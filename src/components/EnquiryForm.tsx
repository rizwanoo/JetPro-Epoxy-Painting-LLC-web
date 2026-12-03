import {CheckCircle2, ImagePlus, Instagram, Trash2} from 'lucide-react';
import {type ChangeEvent, type FormEvent, useEffect, useState} from 'react';
import {JETPRO_BRAND} from '../data/jetproData';
import {BorderlessCTA} from './BorderlessCTA';

interface UploadedPhoto {
  id: string;
  name: string;
  mimeType: string;
  dataBase64: string;
  previewUrl: string;
}

interface EnquiryFormProps {
  defaultCategory?: 'Residential' | 'Commercial';
  defaultFlooring?: string;
}

const FLOORING_OPTIONS = [
  'Metallic Epoxy',
  'Decorative Flake',
  'Custom Marble-Effect',
  'Garage / Utility',
  'Commercial Epoxy',
  'Undecided / Consultation',
];

export function EnquiryForm({
  defaultCategory = 'Residential',
  defaultFlooring = 'Metallic Epoxy',
}: EnquiryFormProps) {
  const [csrfToken, setCsrfToken] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [projectCategory, setProjectCategory] = useState<'Residential' | 'Commercial'>(defaultCategory);
  const [flooringType, setFlooringType] = useState(defaultFlooring);
  const [description, setDescription] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resultState, setResultState] = useState<{
    referenceId: string;
    deliveryMode: string;
    message: string;
  } | null>(null);

  const fetchToken = async () => {
    try {
      const res = await fetch('/api/csrf-token', {cache: 'no-store'});
      if (res.ok) {
        const data = (await res.json()) as {csrfToken?: string};
        if (data.csrfToken) setCsrfToken(data.csrfToken);
      }
    } catch {
      // Handled gracefully on submit if unavailable
    }
  };

  useEffect(() => {
    void fetchToken();
  }, []);

  const handlePhotoSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (photos.length + files.length > 3) {
      setErrorMsg('You can attach up to 3 project photographs.');
      e.target.value = '';
      return;
    }

    const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
    const loaded: UploadedPhoto[] = [];

    for (const file of files) {
      if (!allowed.has(file.type)) {
        setErrorMsg('Please choose JPEG, PNG, or WebP images only.');
        continue;
      }
      if (file.size > 2.5 * 1024 * 1024) {
        setErrorMsg(`"${file.name}" exceeds the 2.5 MB per-photo limit.`);
        continue;
      }
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = String(reader.result || '');
          const commaIdx = result.indexOf(',');
          resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
        };
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });

      loaded.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        mimeType: file.type,
        dataBase64: base64,
        previewUrl: URL.createObjectURL(file),
      });
    }

    setPhotos((prev) => [...prev, ...loaded]);
    e.target.value = '';
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s().-]{7,25}$/.test(phone.trim())) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (location.trim().length < 2) {
      setErrorMsg('Please enter your Bay Area city or project location.');
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg('Please provide at least a short description of your space and flooring goals.');
      return;
    }

    setSubmitting(true);
    try {
      const activeToken = csrfToken;
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          csrfToken: activeToken,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          location: location.trim(),
          projectCategory,
          flooringType,
          description: description.trim(),
          companyWebsite,
          attachments: photos.map((p) => ({
            name: p.name,
            mimeType: p.mimeType,
            dataBase64: p.dataBase64,
          })),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        deliveryMode?: string;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to submit your inquiry. Please try again.');
        await fetchToken();
        return;
      }

      setResultState({
        referenceId: data.referenceId || 'Recorded',
        deliveryMode: data.deliveryMode || 'recorded_awaiting_smtp',
        message: data.message || 'Project inquiry recorded.',
      });
      setName('');
      setPhone('');
      setEmail('');
      setLocation('');
      setDescription('');
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
      setPhotos([]);
      await fetchToken();
    } catch {
      setErrorMsg('Network error while submitting your inquiry. You can also reach JetPro directly on Instagram.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full bg-transparent border-0 border-b border-[#303A46]/25 focus:border-[#9E1B1B] focus:outline-none py-3 text-base text-[#303A46] placeholder:text-[#303A46]/45 transition-colors rounded-none';
  const labelClass =
    'block text-xs font-semibold tracking-[0.12em] uppercase text-[#303A46]/75 mb-1';

  return (
    <div id="enquiry-form" className="w-full">
      {resultState ? (
        <div className="py-10 border-t border-b border-[#9E1B1B]/25 space-y-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#9E1B1B] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-2xl text-[#303A46]">
                Inquiry Reference {resultState.referenceId}
              </p>
              <p className="mt-2 text-base text-[#303A46]/85 leading-relaxed max-w-2xl">
                {resultState.message}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-8 pt-2">
            <BorderlessCTA
              label="MESSAGE JETPRO ON INSTAGRAM"
              href={JETPRO_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="cobalt"
            />
            <BorderlessCTA
              label="SUBMIT ANOTHER INQUIRY"
              tone="slate"
              onClick={() => setResultState(null)}
            />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          {/* Honeypot field hidden from human visitors */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="companyWebsite">Company Website</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            <div>
              <label htmlFor="jp-name" className={labelClass}>
                Full Name *
              </label>
              <input
                id="jp-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="jp-phone" className={labelClass}>
                Phone Number *
              </label>
              <input
                id="jp-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(415) 000-0000"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="jp-email" className={labelClass}>
                Email Address *
              </label>
              <input
                id="jp-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="jp-location" className={labelClass}>
                Project Location (Bay Area) *
              </label>
              <input
                id="jp-location"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or neighborhood"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 pt-2">
            <div>
              <span className={labelClass}>Project Category *</span>
              <div className="flex items-center gap-6 pt-3 pb-2 border-b border-[#303A46]/25">
                {(['Residential', 'Commercial'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectCategory(cat)}
                    className={`min-h-[40px] text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                      projectCategory === cat
                        ? 'text-[#9E1B1B] underline underline-offset-8 decoration-2'
                        : 'text-[#303A46]/55 hover:text-[#303A46]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="jp-flooring" className={labelClass}>
                Flooring System *
              </label>
              <select
                id="jp-flooring"
                value={flooringType}
                onChange={(e) => setFlooringType(e.target.value)}
                className={inputClass}
              >
                {FLOORING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#FAF8F3] text-[#303A46]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="jp-description" className={labelClass}>
              Project Scope & Approximate Square Footage *
            </label>
            <textarea
              id="jp-description"
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell us about your concrete surface, room or garage layout, desired colors, and timeline..."
              className={`${inputClass} resize-y`}
            />
          </div>

          {/* Optional Project Photos */}
          <div className="pt-1">
            <span className={labelClass}>Optional Concrete Photos (Up to 3 · JPEG, PNG, WebP)</span>
            <div className="mt-3 flex flex-wrap items-center gap-6">
              <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#244D86] hover:text-[#303A46] cursor-pointer py-2 transition-colors">
                <ImagePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Attach Project Photos</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handlePhotoSelect}
                  className="sr-only"
                />
              </label>

              {photos.length > 0 && (
                <div className="flex flex-wrap items-center gap-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className="relative group flex items-center gap-2.5">
                      <img
                        src={photo.previewUrl}
                        alt={photo.name}
                        className="w-14 h-14 object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        aria-label={`Remove ${photo.name}`}
                        className="text-[#303A46]/65 hover:text-red-700 p-1 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="py-3 border-b border-red-700/40 text-sm font-medium text-red-800"
            >
              {errorMsg}
            </div>
          )}

          <div className="pt-4 flex flex-wrap items-center justify-between gap-6 border-t border-[#303A46]/12">
            <BorderlessCTA
              type="submit"
              disabled={submitting}
              label={submitting ? 'SUBMITTING INQUIRY...' : 'REQUEST ESTIMATE CONSULTATION'}
              tone="cobalt"
              size="lg"
            />

            <a
              href={JETPRO_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#303A46] hover:text-[#244D86] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#244D86]" aria-hidden="true" />
              <span>Or Message {JETPRO_BRAND.instagramHandle}</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
