import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/sofaData';
import { WhatsAppLogo, PhoneCallLogo } from './BrandIcons';

export const Contact: React.FC = () => {
  const [selectedService, setSelectedService] = useState('Fabric Change');
  const [selectedLocation, setSelectedLocation] = useState('Delhi');
  const [sofaType, setSofaType] = useState('3-Seater Sofa');
  const [customNote, setCustomNote] = useState('');

  const generateWhatsAppLink = () => {
    const text = `Hello SF Sofa Centre,\n\nI would like an inquiry/estimate for:\n- Service: ${selectedService}\n- Location: ${selectedLocation}\n- Sofa Type: ${sofaType}${customNote ? `\n- Details: ${customNote}` : ''}\n\nPlease let me know the process and estimate.`;
    return `https://wa.me/919313643395?text=${encodeURIComponent(text)}`;
  };

  const generateEmailLink = () => {
    const subject = `Sofa Repair Inquiry - ${selectedService} in ${selectedLocation}`;
    const body = `Hello SF Sofa Centre,\n\nI would like to inquire about sofa restoration:\n- Service: ${selectedService}\n- Location: ${selectedLocation}\n- Sofa Type: ${sofaType}${customNote ? `\n- Details: ${customNote}` : ''}\n\nLooking forward to your reply.\nContact: 9313643395`;
    return `mailto:sfsofacentre@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-4 border border-pink-200">
            <PhoneCallLogo className="w-3.5 h-3.5 text-amber-500" />
            <span>Direct Contact &amp; Inquiry</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Get in Touch with SF Sofa Centre
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Reach out via phone, WhatsApp, or email for reliable sofa fabric change, upholstery, frame repair, and foam renewal in Delhi &amp; Noida.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info & CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Business Card */}
            <div className="bg-white rounded-3xl p-8 border-2 border-rose-100 shadow-lg">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-rose-100">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-400 flex items-center justify-center text-white shadow-md">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-gray-900">
                    SF Sofa Centre
                  </h3>
                  <span className="text-xs text-rose-600 font-bold tracking-wider uppercase">
                    Delhi &amp; Noida Specialist
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <PhoneCallLogo className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                      Phone (Direct Call)
                    </span>
                    <a
                      id="contact-phone-link"
                      href={BUSINESS_INFO.callUrl}
                      className="text-base font-bold text-gray-900 hover:text-[#16A34A] transition-colors"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <WhatsAppLogo className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                      WhatsApp Chat
                    </span>
                    <a
                      id="contact-whatsapp-link"
                      href={BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-[#16A34A] hover:underline"
                    >
                      +91 9313643395 (Click to chat)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-rose-50 border border-pink-200 flex items-center justify-center text-rose-600 shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                      Email Address
                    </span>
                    <a
                      id="contact-email-link"
                      href={BUSINESS_INFO.emailUrl}
                      className="text-base font-bold text-gray-900 hover:text-rose-600 transition-colors"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Service Area */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                      Service Areas
                    </span>
                    <p className="text-base font-bold text-gray-900">
                      Delhi &amp; Noida
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Circular Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-rose-100">
                <a
                  id="contact-btn-call"
                  href={BUSINESS_INFO.callUrl}
                  className="flex items-center justify-center gap-2.5 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105 active:scale-95"
                >
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white">
                    <PhoneCallLogo className="w-3.5 h-3.5" />
                  </div>
                  <span>Call Now</span>
                </a>

                <a
                  id="contact-btn-whatsapp"
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 py-3 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105 active:scale-95"
                >
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white">
                    <WhatsAppLogo className="w-3.5 h-3.5" />
                  </div>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick response badge */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-3 text-xs text-amber-900">
              <Clock className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Prompt inspection and fabric sample viewing available across Delhi &amp; Noida.</span>
            </div>

          </div>

          {/* Right Column: Interactive WhatsApp & Email Inquiry Assistant */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 border-2 border-rose-100 shadow-lg">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600 block mb-1">
                  Quick Estimate Builder
                </span>
                <h3 className="font-serif text-2xl font-bold text-gray-900">
                  Prepare Your Sofa Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Select your required service and location below to send a pre-formatted inquiry directly to our team.
                </p>
              </div>

              <div className="space-y-5">
                
                {/* Select Service (ONLY 4 Services) */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    1. Select Service (4 Core Services)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5">
                    {SERVICES.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => setSelectedService(s.title)}
                        className={`p-3 rounded-2xl text-left text-xs font-bold transition-all border-2 ${
                          selectedService === s.title
                            ? 'bg-rose-500 text-white border-rose-500 shadow-md'
                            : 'bg-rose-50/40 text-gray-800 border-rose-100 hover:bg-rose-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{s.title}</span>
                          {selectedService === s.title && (
                            <CheckCircle2 className="w-4 h-4 text-amber-300" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Service Location (Delhi & Noida ONLY) */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    2. Select Your Location
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Delhi', 'Noida'].map((loc) => (
                      <button
                        type="button"
                        key={loc}
                        onClick={() => setSelectedLocation(loc)}
                        className={`p-3 rounded-2xl text-center text-xs font-bold transition-all border-2 ${
                          selectedLocation === loc
                            ? 'bg-amber-400 text-gray-950 border-amber-400 shadow-sm'
                            : 'bg-amber-50/40 text-gray-800 border-amber-200 hover:bg-amber-50'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Sofa Type */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    3. Sofa Seater / Type
                  </label>
                  <select
                    value={sofaType}
                    onChange={(e) => setSofaType(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-rose-50/30 border-2 border-rose-100 text-xs sm:text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="1-Seater / Single Armchair">1-Seater / Single Armchair</option>
                    <option value="2-Seater Loveseat">2-Seater Loveseat</option>
                    <option value="3-Seater Sofa">3-Seater Sofa</option>
                    <option value="3+1+1 Sofa Set (5-Seater)">3+1+1 Sofa Set (5-Seater)</option>
                    <option value="3+2+1 Sofa Set (6-Seater)">3+2+1 Sofa Set (6-Seater)</option>
                    <option value="L-Shape / Corner Sectional">L-Shape / Corner Sectional</option>
                    <option value="Chesterfield / Tufted Sofa">Chesterfield / Tufted Sofa</option>
                    <option value="Recliner Sofa">Recliner Sofa</option>
                  </select>
                </div>

                {/* Additional Note */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    4. Note or Issue Description (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="e.g. Fabric is torn on armrest, foam has become soft..."
                    className="w-full px-4 py-2.5 rounded-2xl bg-rose-50/30 border-2 border-rose-100 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                {/* Send Buttons */}
                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    id="builder-send-whatsapp"
                    href={generateWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105 active:scale-95"
                  >
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white">
                      <WhatsAppLogo className="w-4 h-4" />
                    </div>
                    <span>Send on WhatsApp</span>
                  </a>

                  <a
                    id="builder-send-email"
                    href={generateEmailLink()}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gray-900 hover:bg-gray-800 text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105 active:scale-95"
                  >
                    <Mail className="w-4 h-4 text-amber-300" />
                    <span>Send via Email</span>
                  </a>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
