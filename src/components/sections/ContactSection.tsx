import React, { useState } from 'react';
import { Check, Info, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { STUDIO_PROFILE } from '../../data/courtyardResidence';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('New G+1 Residence');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setError('Please provide brief project details (at least 10 characters).');
      return;
    }

    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${STUDIO_PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello, I viewed your interactive 3D civil engineering portfolio prototype and would like to discuss a project.'
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28 bg-ivory-50 border-t border-charcoal-900/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-earth-terracotta block mb-2">
                06 // Project Enquiries
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal-950 tracking-tight">
                Discuss Your Build
              </h2>
            </div>

            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              Planning a residential build, structural consultation, or turnkey G+1 execution? Reach
              out using the channels below.
            </p>

            <div className="space-y-3 pt-2 text-sm text-charcoal-800">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-earth-terracotta" />
                <span className="font-mono text-xs">{STUDIO_PROFILE.contact.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-earth-terracotta" />
                <span className="font-mono text-xs">{STUDIO_PROFILE.contact.phone}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-earth-olive text-ivory-50 text-xs font-mono uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp (Demo)
              </a>
            </div>
          </div>

          {/* Right Column: Validated Frontend-Only Form */}
          <div className="lg:col-span-7 bg-ivory-100 border border-charcoal-900/15 p-6 sm:p-8">
            <div className="flex items-start gap-2.5 bg-ivory-50 border border-charcoal-900/10 px-4 py-3 text-xs text-charcoal-700 mb-6">
              <Info className="w-4 h-4 text-earth-terracotta shrink-0 mt-0.5" />
              <span>
                Frontend Prototype Notice: This enquiry form validates inputs locally and is not
                connected to a backend server or email service.
              </span>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-10 h-10 mx-auto rounded-full bg-earth-olive/15 text-earth-olive flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl text-charcoal-950">
                  Enquiry Validated Locally
                </h3>
                <p className="text-sm text-charcoal-700 max-w-md mx-auto">
                  Thank you, {name}. Because this is a frontend-only proof of concept, no data was
                  transmitted to a backend.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="text-xs font-mono uppercase tracking-widest text-earth-terracotta underline"
                >
                  Reset Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div className="px-4 py-2.5 bg-earth-terracotta/10 border border-earth-terracotta text-xs text-earth-terracotta font-mono">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-mono uppercase tracking-wider text-charcoal-700 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Karthik Subramanian"
                      className="w-full px-3.5 py-2.5 bg-ivory-50 border border-charcoal-900/20 text-sm focus:outline-none focus:border-earth-terracotta"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-mono uppercase tracking-wider text-charcoal-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 bg-ivory-50 border border-charcoal-900/20 text-sm focus:outline-none focus:border-earth-terracotta"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block text-[11px] font-mono uppercase tracking-wider text-charcoal-700 mb-1.5"
                  >
                    Project Scope
                  </label>
                  <select
                    id="contact-scope"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-charcoal-900/20 text-sm focus:outline-none focus:border-earth-terracotta"
                  >
                    <option>New G+1 Residence</option>
                    <option>Structural Design &amp; Audit</option>
                    <option>Turnkey Construction</option>
                    <option>Renovation / Extension</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-mono uppercase tracking-wider text-charcoal-700 mb-1.5"
                  >
                    Plot Location &amp; Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share plot dimensions, location, and target timeline..."
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-charcoal-900/20 text-sm focus:outline-none focus:border-earth-terracotta"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal-900 text-ivory-50 text-xs font-mono uppercase tracking-[0.16em] hover:bg-earth-terracotta transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Enquiry (Local Demo)
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
