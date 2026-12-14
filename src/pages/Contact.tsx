
import { useState, FormEvent, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { generalMsg, waLink } from '../utils/whatsapp';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const empty: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [f, setF] = useState<ContactFormState>(empty);

  const [err, setErr] = useState<
    Partial<Record<keyof ContactFormState, string>>
  >({});

  useEffect(() => {
    document.title = 'Contact Us | FACS BUILDINGS';
  }, []);

  // SUBMIT FORM TO WHATSAPP
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const x: Partial<Record<keyof ContactFormState, string>> = {};

    if (!f.name.trim()) {
      x.name = 'Enter your full name.';
    }

    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) {
      x.email = 'Enter a valid email address.';
    }

    if (!/^[+\d][\d\s-]{6,}$/.test(f.phone.trim())) {
      x.phone = 'Enter a valid phone number.';
    }

    if (!f.subject.trim()) {
      x.subject = 'Enter a subject.';
    }

    if (f.message.trim().length < 10) {
      x.message = 'Write at least 10 characters.';
    }

    setErr(x);

    if (Object.keys(x).length > 0) {
      toast.error('Please complete all required fields.');
      return;
    }

    // Format WhatsApp enquiry
    const whatsappMessage = `
welcome to FACS BUILDINGS,

how may we help you today.

================================
CUSTOMER INFORMATION
================================

Full Name: ${f.name}
Email Address: ${f.email}
Phone Number: ${f.phone}

================================
ENQUIRY INFORMATION
================================

Subject: ${f.subject}

Message:
${f.message}

================================

Thank you.
Sent from FACS BUILDINGS Website.
    `.trim();

    // Generate WhatsApp URL
    const whatsappURL = waLink(whatsappMessage);

    // Open WhatsApp
    const newWindow = window.open(
      whatsappURL,
      '_blank'
    );

    if (newWindow) {
      newWindow.opener = null;
      toast.success('Opening WhatsApp with your enquiry!');
      
      // Clear form
      setF(empty);
      setErr({});
    } else {
      // Fallback if browser blocks popup
      window.location.href = whatsappURL;
    }
  };

  // HANDLE INPUT CHANGES
  const handleChange = (
    k: keyof ContactFormState,
    value: string
  ) => {
    setF((prev) => ({
      ...prev,
      [k]: value,
    }));

    if (err[k]) {
      setErr((prev) => ({
        ...prev,
        [k]: undefined,
      }));
    }
  };

  // INPUT FIELD COMPONENT
  const fld = (
    k: keyof ContactFormState,
    label: string,
    placeholder: string,
    type = 'text'
  ) => {
    const baseInputClasses = `
      mt-1.5 w-full px-3.5 py-2.5
      bg-white border rounded-md text-sm
      text-[#0B192C] placeholder:text-slate-400
      focus:outline-none focus:ring-2 transition-colors
      ${
        err[k]
          ? 'border-[#E63946] focus:ring-[#E63946]/25'
          : 'border-slate-300 focus:border-[#0B192C] focus:ring-[#0B192C]/15'
      }
    `;

    return (
      <div>
        <label
          htmlFor={k}
          className="block text-sm font-semibold text-[#0B192C]"
        >
          {label}
        </label>

        {k === 'message' ? (
          <textarea
            id={k}
            rows={5}
            placeholder={placeholder}
            className={baseInputClasses}
            value={f[k]}
            onChange={(e) =>
              handleChange(k, e.target.value)
            }
          />
        ) : (
          <input
            id={k}
            type={type}
            placeholder={placeholder}
            className={baseInputClasses}
            value={f[k]}
            onChange={(e) =>
              handleChange(k, e.target.value)
            }
          />
        )}

        {err[k] && (
          <p
            role="alert"
            className="text-xs font-medium text-[#E63946] mt-1.5"
          >
            {err[k]}
          </p>
        )}
      </div>
    );
  };

  return (
    <main className="max-w-6xl mx-auto px-5 py-16">

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* CONTACT DETAILS */}

        <div>
          <span className="inline-block py-1 px-3 rounded-full bg-[#E63946]/10 text-[#E63946] text-xs font-bold tracking-wider uppercase mb-3">
            Get In Touch
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-[#0B192C]">
            Contact Us
          </h1>

          <p className="mt-3 text-slate-600 leading-relaxed">
            Send an enquiry for bulk orders, quotes, or product
            availability, or chat with our team directly on WhatsApp.
          </p>

          {/* WHATSAPP BUTTON */}

          <a
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#E63946] hover:bg-[#d62828] text-white text-sm font-semibold rounded-md shadow-sm transition-colors"
            href={waLink(generalMsg)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>

          {/* PHONE DETAILS */}

          <div className="mt-10 space-y-6 border-t border-slate-200 pt-8">

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#0B192C]/5 text-[#E63946] shrink-0">
                <Phone size={20} />
              </div>

              <div>
                <h2 className="text-sm font-bold text-[#0B192C] uppercase tracking-wide">
                  Phone & WhatsApp
                </h2>

                <p className="mt-1 text-sm text-slate-600">
                  <a
                    href="tel:08164040273"
                    className="hover:text-[#0B192C] transition-colors"
                  >
                    08164040273
                  </a>

                  {' / '}

                  <a
                    href="tel:09076332269"
                    className="hover:text-[#0B192C] transition-colors"
                  >
                    09076332269
                  </a>
                </p>
              </div>
            </div>

            {/* HEAD OFFICE */}

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#0B192C]/5 text-[#E63946] shrink-0">
                <MapPin size={20} />
              </div>

              <div>
                <h2 className="text-sm font-bold text-[#0B192C] uppercase tracking-wide">
                  Head Office
                </h2>

                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Shop R25 Timber Building Materials Market,
                  Umuokpu Awka (Entrance 2nd Gate)
                </p>
              </div>
            </div>

            {/* BRANCH OFFICE */}

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#0B192C]/5 text-[#E63946] shrink-0">
                <MapPin size={20} />
              </div>

              <div>
                <h2 className="text-sm font-bold text-[#0B192C] uppercase tracking-wide">
                  Branch Office
                </h2>

                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  55 Murtala Muhammad Way, Lokoja, Kogi State
                </p>
              </div>
            </div>

          </div>

          {/* GOOGLE MAPS */}

          <a
            href="https://www.google.com/maps/search/?api=1&query=R25+Timber+Building+Materials+Market+Umuokpu+Awka"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 h-48 rounded-lg bg-slate-100 border border-slate-200 grid place-items-center text-sm font-semibold text-[#0B192C] hover:bg-slate-200 transition-colors"
          >
            Open Head Office in Google Maps
          </a>

        </div>

        {/* ENQUIRY FORM */}

        <form
          onSubmit={submit}
          noValidate
          className="bg-slate-50 p-6 sm:p-8 rounded-xl border border-slate-200/80 shadow-sm space-y-5"
        >

          <div>
            <h2 className="text-xl font-bold text-[#0B192C]">
              Send an Enquiry
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Fill in your details and send your enquiry directly to our WhatsApp.
            </p>
          </div>

          {fld(
            'name',
            'Full Name',
            'e.g. Chinedu Okafor'
          )}

          {fld(
            'email',
            'Email Address',
            'you@example.com',
            'email'
          )}

          {fld(
            'phone',
            'Phone Number',
            'e.g. 0816 404 0273',
            'tel'
          )}

          {fld(
            'subject',
            'Subject',
            'e.g. Quote for 60x60 Floor Tiles'
          )}

          {fld(
            'message',
            'Message',
            'Tell us about the materials and quantities you need...'
          )}

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0B192C] hover:bg-[#132d4e] text-white text-sm font-semibold rounded-md shadow-sm transition-colors"
          >
            <Send size={16} />
            Send Message
          </button>

          <p className="text-xs text-center text-slate-500">
            Your enquiry will open in WhatsApp for you to send.
          </p>

        </form>

      </div>

    </main>
  );
}
