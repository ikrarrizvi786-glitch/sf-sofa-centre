import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Send, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/sofaData';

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
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE8DD] text-[#7A643B] text-xs font-semibold uppercase tracking-wider mb-4">
            <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Direct Contact &amp; Inquiry</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#18181B] tracking-tight mb-4">
            Get in Touch with SF Sofa Centre
          </h2>
          <p className="text-base sm:text-lg text-[#554E44] leading-relaxed">
            Reach out via phone, WhatsApp, or email for reliable sofa fabric change, upholstery, frame repair, and foam renewal in Delhi &amp; Noida.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info & CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Business Card */}
            <div className="bg-white rounded-3xl p-8 border border-[#E5DEC] shadow-sm">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-[#F0EBE2]">
                <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] flex items-center justify-center text-[#E5C583]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                    SF Sofa Centre
                  </h3>
                  <span className="text-xs text-[#8A8275] font-semibold tracking-wider uppercase">
                    Delhi &amp; Noida Specialist
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#EAE3D5] flex items-center justify-center text-[#A4813E] shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8A8275] block">
                      Phone (Direct Call)
                    </span>
                    <a
                      id="contact-phone-link"
                      href={BUSINESS_INFO.callUrl}
                      className="text-base font-bold text-[#1A1A1A] hover:text-[#A4813E] transition-colors"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] shrink-0 mt-0.5">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8A8275] block">
                      WhatsApp Chat
                    </span>
                    <a
                      id="contact-whatsapp-link"
                      href={BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-[#1B6F3E] hover:underline"
                    >
                      +91 9313643395 (Click to chat)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#EAE3D5] flex items-center justify-center text-[#A4813E] shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8A8275] block">
                      Email Address
                    </span>
                    <a
                      id="contact-email-link"
                      href={BUSINESS_INFO.emailUrl}
                      className="text-base font-bold text-[#1A1A1A] hover:text-[#A4813E] transition-colors"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Service Area */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#EAE3D5] flex items-center justify-center text-[#A4813E] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8A8275] block">
                      Service Areas
                    </span>
                    <p className="text-base font-bold text-[#1A1A1A]">
                      Delhi &amp; Noida
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-[#F0EBE2]">
                <a
                  id="contact-btn-call"
                  href={BUSINESS_INFO.callUrl}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1A1A1A] hover:bg-[#A4813E] text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
                >
                  <Phone className="w-4 h-4 text-[#C5A059]" />
                  <span>Call Now</span>
                </a>

                <a
                  id="contact-btn-whatsapp"
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Quick response badge */}
            <div className="p-4 rounded-2xl bg-[#EFE8DD] border border-[#DDD3C2] flex items-center gap-3 text-xs text-[#5C5243]">
              <Clock className="w-4 h-4 text-[#A4813E] shrink-0" />
              <span>Prompt inspection and fabric sample viewing available across Delhi &amp; Noida.</span>
            </div>

          </div>

          {/* Right Column: Interactive WhatsApp & Email Inquiry Assistant */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 border border-[#E5DEC] shadow-sm">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#A4813E] block mb-1">
                  Quick Estimate Builder
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  Prepare Your Sofa Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6659] mt-1">
                  Select your required service and location below to send a pre-formatted inquiry directly to our team.
                </p>
              </div>

              <div className="space-y-5">
                
                {/* Select Service (ONLY 4 Services) */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D3830] mb-2">
                    1. Select Service (4 Core Services)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5">
                    {SERVICES.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => setSelectedService(s.title)}
                        className={`p-3 rounded-xl text-left text-xs font-semibold transition-all border ${
                          selectedService === s.title
                            ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-xs'
                            : 'bg-[#FAF8F5] text-[#3D3830] border-[#E8E2D8] hover:bg-[#F3EFEA]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{s.title}</span>
                          {selectedService === s.title && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Service Location (Delhi & Noida ONLY) */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D3830] mb-2">
                    2. Select Your Location
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Delhi', 'Noida'].map((loc) => (
                      <button
                        type="button"
                        key={loc}
                        onClick={() => setSelectedLocation(loc)}
                        className={`p-3 rounded-xl text-center text-xs font-bold transition-all border ${
                          selectedLocation === loc
                            ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                            : 'bg-[#FAF8F5] text-[#3D3830] border-[#E8E2D8] hover:bg-[#F3EFEA]'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Sofa Type */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D3830] mb-2">
                    3. Sofa Seater / Type
                  </label>
                  <select
                    value={sofaType}
                    onChange={(e) => setSofaType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2D8] text-xs sm:text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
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
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D3830] mb-2">
                    4. Note or Issue Description (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="e.g. Fabric is torn on armrest, foam has become soft..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2D8] text-xs sm:text-sm text-[#1A1A1A] placeholder-[#9E9587] focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                  />
                </div>

                {/* Send Buttons */}
                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    id="builder-send-whatsapp"
                    href={generateWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-bold transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </a>

                  <a
                    id="builder-send-email"
                    href={generateEmailLink()}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#1A1A1A] hover:bg-[#333338] text-white text-xs sm:text-sm font-bold transition-all shadow-md"
                  >
                    <Mail className="w-4 h-4 text-[#C5A059]" />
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
