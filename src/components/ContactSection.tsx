import React, { useState } from 'react';
import { TranslationContent } from '../locales/translations';
import { Mail, MapPin, Phone, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';

interface ContactProps {
  content: TranslationContent['contact'];
}

export const ContactSection: React.FC<ContactProps> = ({ content }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    gameType: 'edutainment',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate fast network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setFormState({
      name: '',
      email: '',
      company: '',
      gameType: 'edutainment',
      message: '',
    });
    setIsSubmitted(false);
  };

  return (
    <section id="iletisim" className="bg-[#3557C8] text-[#F3F5F7] py-24 md:py-32 relative overflow-hidden">
      {/* Subtle geometric pattern overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F3F5F7_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="w-[min(1180px,100%-48px)] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Info & Typography */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#F3F5F7] text-xs font-semibold tracking-wide uppercase mb-6 backdrop-blur-sm border border-white/20">
                <Sparkles className="w-3.5 h-3.5 text-[#2BB3A6]" />
                <span>{content.badge}</span>
              </div>

              <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl leading-[1.0] tracking-tight text-[#F3F5F7]">
                {content.title}
              </h2>

              <p className="mt-6 text-base sm:text-lg text-[#F3F5F7]/80 leading-relaxed font-normal">
                {content.subtitle}
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="mt-12 space-y-5 pt-8 border-t border-white/20">
              <h3 className="font-display font-bold text-lg text-white mb-4">
                {content.infoHeading}
              </h3>

              {/* Location */}
              <div className="flex items-start gap-4 text-white/90">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/15">
                  <MapPin className="w-5 h-5 text-[#2BB3A6]" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-white/60 font-semibold">{content.addressLabel}</span>
                  <span className="text-base font-semibold">{content.addressValue}</span>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 text-white/90">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/15">
                  <Mail className="w-5 h-5 text-[#2BB3A6]" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-white/60 font-semibold">{content.emailLabel}</span>
                  <a
                    href="mailto:info@xapp.uz"
                    className="text-base font-bold hover:text-[#2BB3A6] transition-colors underline underline-offset-4"
                  >
                    info@xapp.uz
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 text-white/90">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/15">
                  <Phone className="w-5 h-5 text-[#2BB3A6]" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-white/60 font-semibold">{content.phoneLabel}</span>
                  <a
                    href="tel:+998710000000"
                    className="text-base font-semibold hover:text-[#2BB3A6] transition-colors"
                  >
                    +998 71 000 00 00
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4 text-white/90">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/15">
                  <Clock className="w-5 h-5 text-[#2BB3A6]" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-white/60 font-semibold">{content.workHoursLabel}</span>
                  <span className="text-sm font-medium">{content.workHoursValue}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lead / Game Submission Form */}
          <div className="lg:col-span-7 bg-[#14204A] p-8 md:p-10 rounded-3xl border border-[#2BB3A6]/30 shadow-2xl relative">
            {isSubmitted ? (
              <div className="py-12 px-4 text-center flex flex-col items-center justify-center animate-fadeIn">
                <div className="w-16 h-16 bg-[#2BB3A6]/20 text-[#2BB3A6] rounded-full flex items-center justify-center mb-6 border border-[#2BB3A6]/40">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-display font-black text-2xl md:text-3xl text-[#F3F5F7]">
                  {content.form.successMessage}
                </h3>
                <p className="mt-3 text-[#AEB8D6] text-sm md:text-base max-w-md">
                  {content.form.successSubtext}
                </p>
                <button
                  onClick={handleReset}
                  className="mt-8 px-6 py-3 rounded bg-[#2BB3A6] hover:bg-[#F3F5F7] text-[#14204A] font-bold text-sm transition-colors"
                >
                  {content.form.resetButton}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-display font-black text-2xl md:text-3xl text-[#F3F5F7]">
                    {content.form.title}
                  </h3>
                  <p className="text-sm text-[#AEB8D6] mt-1">
                    {content.form.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-[#AEB8D6] uppercase tracking-wider mb-2">
                      {content.form.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder={content.form.namePlaceholder}
                      className="w-full bg-[#1C2B5E] border border-[#1C2B5E] focus:border-[#2BB3A6] text-[#F3F5F7] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-[#AEB8D6] uppercase tracking-wider mb-2">
                      {content.form.emailLabel} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder={content.form.emailPlaceholder}
                      className="w-full bg-[#1C2B5E] border border-[#1C2B5E] focus:border-[#2BB3A6] text-[#F3F5F7] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company / Studio */}
                  <div>
                    <label className="block text-xs font-bold text-[#AEB8D6] uppercase tracking-wider mb-2">
                      {content.form.companyLabel}
                    </label>
                    <input
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder={content.form.companyPlaceholder}
                      className="w-full bg-[#1C2B5E] border border-[#1C2B5E] focus:border-[#2BB3A6] text-[#F3F5F7] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Game Type */}
                  <div>
                    <label className="block text-xs font-bold text-[#AEB8D6] uppercase tracking-wider mb-2">
                      {content.form.gameTypeLabel}
                    </label>
                    <select
                      value={formState.gameType}
                      onChange={(e) => setFormState({ ...formState, gameType: e.target.value })}
                      className="w-full bg-[#1C2B5E] border border-[#1C2B5E] focus:border-[#2BB3A6] text-[#F3F5F7] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                    >
                      <option value="edutainment">{content.form.gameTypeOptions.edutainment}</option>
                      <option value="mobileGame">{content.form.gameTypeOptions.mobileGame}</option>
                      <option value="kidsApp">{content.form.gameTypeOptions.kidsApp}</option>
                      <option value="other">{content.form.gameTypeOptions.other}</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-[#AEB8D6] uppercase tracking-wider mb-2">
                    {content.form.messageLabel} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder={content.form.messagePlaceholder}
                    className="w-full bg-[#1C2B5E] border border-[#1C2B5E] focus:border-[#2BB3A6] text-[#F3F5F7] rounded-xl p-4 text-sm focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#2BB3A6] hover:bg-[#F3F5F7] text-[#14204A] font-bold text-base py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#2BB3A6]/20 disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>{content.form.submittingButton}</span>
                  ) : (
                    <>
                      <span>{content.form.submitButton}</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
