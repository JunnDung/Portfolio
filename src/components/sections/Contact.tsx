import { useEffect, useState } from 'react';
import {
  Github,
  Mail,
  Linkedin,
  Facebook,
  ArrowUpRight,
  Copy,
  Check,
  ArrowUp,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { NAV_KEYS } from '../layout/Header';
import { TextMaskReveal, FadeIn } from '../animations';
import { Button } from '../ui/Button';
import { ProjectStickmanDemo } from '../illustrations/ProjectStickmanDemos';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY } from '../../data/translations';

const CONTACT_CHANNELS = [
  {
    icon: Github,
    index: '01',
    label: 'GitHub',
    value: '@JunnDung',
    href: profile.github,
  },
  {
    icon: Linkedin,
    index: '02',
    label: 'LinkedIn',
    value: profile.name,
    href: profile.linkedin,
  },
  {
    icon: Mail,
    index: '03',
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Facebook,
    index: '04',
    label: 'Facebook',
    value: 'Dũng Nguyễn',
    href: profile.facebook,
  },
];

function getVietnamClock(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Ho_Chi_Minh',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'UTC+7';
  }
}

export function Contact() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].contact;
  const navCopy = UI_COPY[lang].nav;

  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState(getVietnamClock);

  useEffect(() => {
    const timer = setInterval(() => setLocalTime(getVietnamClock()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const publicFeatured = projects.filter((p) => p.featured && !p.private && p.githubUrl);

  return (
    <div data-band-tone="light" className="relative z-50 bg-paper text-ink shadow-[0_-24px_56px_-24px_rgba(0,0,0,0.45)]">
      {/* Warm Paper Tactile Dispatch / Contact Section */}
      <section id="contact" className="py-24 md:py-32">
        <div className="max-w-[1300px] mx-auto px-5 md:px-10">
          <p className="font-mono text-xs md:text-[14px] uppercase tracking-[-0.02em] text-brand font-medium mb-4">
            {copy.eyebrow}
          </p>

          {/* Archival Envelope-Inspired Contact Letter Panel */}
          <div className="relative bg-white border border-ink/12 p-7 sm:p-10 md:p-14 shadow-[0_24px_60px_-28px_rgba(13,13,13,0.18)] mb-10">
            <div
              aria-hidden="true"
              className="absolute top-0 left-8 md:left-14 w-16 h-1.5 bg-brand"
            />

            <div className="grid lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <TextMaskReveal
                  as="h2"
                  className="font-sans font-extrabold uppercase text-3xl sm:text-5xl md:text-[54px] lg:text-[60px] leading-[1.34] tracking-[-0.015em] text-ink"
                >
                  {copy.headlinePrefix}
                  <span className="text-brand">{copy.headlineAccent}</span>
                  {copy.headlineSuffix}
                </TextMaskReveal>
              </div>

              <FadeIn delay={0.1} className="lg:col-span-4 space-y-5">
                <p className="text-sm md:text-[15px] text-inkMuted leading-relaxed">
                  {copy.lead}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button href={`mailto:${profile.email}`} variant="brand" size="md" icon="arrow">
                    {copy.sendEmail}
                  </Button>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-4 py-3 border border-ink/20 rounded-[2px] font-mono text-xs uppercase text-ink hover:border-brand hover:text-brand transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-brand" />
                        <span>{copy.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copy.copyEmail}</span>
                      </>
                    )}
                  </button>
                  <span className="sr-only" aria-live="polite">
                    {copied ? copy.copiedSr : ''}
                  </span>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* 4 KP3 White -> Vermilion Invert Channel Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTACT_CHANNELS.map((contact, idx) => {
              const isExternal = contact.href.startsWith('http');
              return (
                <FadeIn key={contact.label} delay={idx * 0.05} className="h-full">
                  <a
                    href={contact.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="kp-invert-card group h-full p-6 border border-line flex flex-col justify-between min-h-[168px]"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs font-semibold text-brand group-hover:text-white transition-colors">
                        {contact.index}
                      </span>
                      <contact.icon className="w-4 h-4 text-ink group-hover:text-white transition-colors" />
                    </div>

                    <div>
                      <h3 className="font-sans text-lg font-bold tracking-[-0.02em] mb-1">
                        {contact.label}
                      </h3>
                      <p className="text-sm text-inkMuted group-hover:text-white/90 break-all sm:break-words transition-colors">
                        {contact.value}
                      </p>
                    </div>
                  </a>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* KP3-Inspired Crisp White 4-Column Architectural Footer */}
      <footer className="bg-white text-ink border-t border-line overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 md:py-16">
            <div>
              <h3 className="font-sans text-base font-semibold tracking-[-0.02em] text-ink mb-5">
                {copy.footerNav}
              </h3>
              <ul className="space-y-3 text-sm text-inkMuted">
                {NAV_KEYS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="hover:text-ink transition-colors inline-flex items-center gap-2"
                    >
                      <span className="font-mono text-[11px] text-brand">[{item.key}]</span>
                      <span>{navCopy[item.id]}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-base font-semibold tracking-[-0.02em] text-ink mb-5">
                {copy.footerRepos}
              </h3>
              <ul className="space-y-3 text-sm text-inkMuted">
                {publicFeatured.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-ink transition-colors inline-flex items-center gap-1"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-base font-semibold tracking-[-0.02em] text-ink mb-5">
                {copy.footerDirect}
              </h3>
              <a
                href={`mailto:${profile.email}`}
                className="inline-block text-sm md:text-[15px] font-semibold text-ink underline underline-offset-4 decoration-1 hover:text-brand transition-colors break-all mb-4"
              >
                {profile.email}
              </a>
              <p className="text-sm text-inkMuted leading-relaxed">
                {copy.footerDirectPitch}
              </p>
              <div className="flex items-center gap-4 mt-5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inkMuted hover:text-brand transition-colors"
                >
                  <Github aria-hidden="true" className="w-4 h-4" />
                  <span className="sr-only">GitHub profile</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inkMuted hover:text-brand transition-colors"
                >
                  <Linkedin aria-hidden="true" className="w-4 h-4" />
                  <span className="sr-only">LinkedIn profile</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-inkMuted hover:text-brand transition-colors"
                >
                  <Mail aria-hidden="true" className="w-4 h-4" />
                  <span className="sr-only">Send email</span>
                </a>
                <a
                  href={profile.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inkMuted hover:text-brand transition-colors"
                >
                  <Facebook aria-hidden="true" className="w-4 h-4" />
                  <span className="sr-only">Facebook profile</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-sans text-base font-semibold tracking-[-0.02em] text-ink mb-5">
                {copy.footerBase}
              </h3>
              <ul className="space-y-2.5 text-sm text-inkMuted">
                <li>{copy.city}</li>
                <li>{copy.university}</li>
                <li className="font-mono text-xs text-ink">
                  {copy.localTimeLabel} · {localTime} (UTC+7)
                </li>
              </ul>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 mt-5 pb-0.5 border-b border-ink font-mono text-xs uppercase text-ink hover:text-brand hover:border-brand transition-colors"
              >
                <span>{copy.backToTop}</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* KP3 Signature Giant Vermilion Wordmark + Mini Live Project Demo Preview */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
            <div className="flex-1 min-w-0">
              <a
                href="#"
                aria-label={copy.backToTop}
                className="block font-display font-black uppercase text-brand leading-[0.8] tracking-[-0.015em] text-[clamp(3.6rem,11.2vw,10.8rem)] select-none hover:text-brandDeep transition-colors"
              >
                DUNG NGUYEN
              </a>
            </div>

            <div className="w-full max-w-[340px] lg:w-[32%] shrink-0">
              <a
                href="#projects"
                aria-label={copy.demoPreviewLabel}
                className="group relative block aspect-[389/232] w-full rounded-[6px] overflow-hidden bg-brand border border-ink/10 p-3 shadow-lg transition-transform duration-300 hover:-translate-y-1"
              >
                <ProjectStickmanDemo projectId="bien-so-viet" active={true} />
                <span className="absolute bottom-2.5 left-3 font-mono text-[10px] uppercase tracking-[0.08em] text-white bg-black/35 px-2 py-0.5 rounded-[2px]">
                  {copy.demoPreviewLabel}
                </span>
              </a>
            </div>
          </div>

          {/* Bottom Legal Hairline Bar */}
          <div className="border-t border-line py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.02em] text-inkMuted">
            <span>{copy.copyright(new Date().getFullYear(), profile.name)}</span>
            <span>{copy.shortcutHint}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
