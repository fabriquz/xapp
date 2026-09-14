import React, { useState } from 'react';
import { TranslationContent } from '../locales/translations';
import { Mail, MapPin, Phone, Clock, Send, CheckCircle2, Sparkles, MessageCircle } from 'lucide-react';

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

    // Simulate fast submission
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
            <div className="mt-10 space-y-4 pt-8 border-t border-white/20">
              <h3 className="font-display font-bold text-lg text-white mb-3">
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
                    href="mailto:bekirtamer@gmail.com"
                    className="text-base font-bold hover:text-[#2BB3A6] transition-colors underline underline-offset-4"
                  >
                    bekirtamer@gmail.com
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
                    href="tel:+998902777366"
                    className="text-base font-bold hover:text-[#2BB3A6] transition-colors"
                  >
                    +998 90 277 73 66
                  </a>
                </div>
              </div>

              {/* Instant Messengers: Telegram & WhatsApp */}
              <div className="pt-2 flex flex-wrap gap-3">
                {/* Telegram */}
                <a
                  href="https://t.me/+998902777366"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#229ED9]/20 hover:bg-[#229ED9] text-white border border-[#229ED9]/40 hover:border-[#229ED9] text-xs font-bold transition-all shadow-md"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                  </svg>
                  <span>Telegram</span>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/998902777366"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366] text-white border border-[#25D366]/40 hover:border-[#25D366] text-xs font-bold transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-300" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4 text-white/90 pt-2">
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
                  className="mt-8 px-6 py-3 rounded bg-[#2BB3A6] hover:bg-[#F3F5F7] text-[#14204A] font-bold text-sm transition-colors cursor-pointer"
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
