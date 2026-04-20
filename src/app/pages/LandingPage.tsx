import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronDown } from 'lucide-react';
import { RegistrationWizard } from '../components/RegistrationWizard';
import svgPaths from '../../imports/LandingPage/svg-ffbrl2bltw';
import heroImg from "../../imports/Container.png";
import sectionImg from "figma:asset/987f06a0156c64ea6de5c262df8c9131a32ca2f3.png";
import logoSvg from '../../imports/Logo.svg';

/* ── Logo SVG (Georgia asterisk) ─────────────────── */
function GntaLogo({ size = 48 }: { size?: number }) {
  return (
    <img src={logoSvg} alt="GNTA Logo" width={size} height={size} />
  );
}

/* ── Header Logo (compact version from Figma) ─────── */
function HeaderLogo() {
  return (
    <img src={logoSvg} alt="GNTA Logo" className="h-12 w-[76px]" />
  );
}

/* ── Social Icons ─────────────────────────────────── */
function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d={svgPaths.p9dcee00} fill="#1D211C" />
    </svg>
  );
}
function TwitterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d={svgPaths.p25562c00} fill="#1D211C" />
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d={svgPaths.pdd61e00} fill="#1D211C" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg width="14.67" height="14.67" viewBox="0 0 14.6667 14.6667" fill="none">
      <path clipRule="evenodd" d={svgPaths.p26b06b80} fill="#1D211C" fillRule="evenodd" />
      <path d={svgPaths.p319a4e00} fill="#1D211C" />
      <path clipRule="evenodd" d={svgPaths.pfbc1c80} fill="#1D211C" fillRule="evenodd" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 21.8887 21.9282" fill="none">
      <path d={svgPaths.p2a3bcc60} stroke="#ED1A38" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}
function EmailIcon() {
  return (
    <svg width="22" height="18" viewBox="0 0 22.0002 18" fill="none">
      <path clipRule="evenodd" d={svgPaths.p171dfa00} fill="#ED1A38" fillRule="evenodd" />
    </svg>
  );
}

/* ── Social Button ────────────────────────────────── */
function SocialButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-10 h-10 rounded-lg bg-[#e7e9e7] flex items-center justify-center hover:bg-[#d9dbd9] transition-colors cursor-pointer">
      {children}
    </div>
  );
}

/* ── FAQ Accordion ────────────────────────────────── */
const faqItems = [
  'როგორ გავხდე სერტიფიცირებული გიდი?',
  'რა მოთხოვნებია გიდების მიმართ?',
  'რა ღირს სერტიფიცირება',
  'როგორ ხდება საკონტაქტო ინფორმაციის განახლება?',
  'რა ტიპის ტურები შემიძლია ჩავატარო?',
  'როგორ დავრეგისტრირდე პლატფორმაზე?',
];

function FAQItem({ question, isOpen, onToggle }: { question: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle} className="w-full flex items-center py-4 border-b border-[#e5e5e5] text-left group">
      <span className="flex-1 text-sm text-[#0a0a0a] pr-2.5" style={{ fontWeight: 500 }}>{question}</span>
      <ChevronDown className={`w-4 h-4 text-[#0a0a0a] flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
    </button>
  );
}

/* ── Stats Card ───────────────────────────────────── */
function StatCard({ value, label, highlight }: { value: string; label: string; highlight?: boolean }) {
  return (
    <div className="flex-1 bg-[#f4f4f0] rounded-lg py-6 flex flex-col items-center gap-2">
      <span className={`text-5xl ${highlight ? 'text-[#009689]' : 'text-[#1a1a1a]'}`} style={{ fontWeight: 700, lineHeight: '48px' }}>{value}</span>
      <span className="text-base text-inherit" style={{ fontWeight: 500 }}>{label}</span>
    </div>
  );
}

/* ── Main Landing Page ────────────────────────────── */
export default function LandingPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-white min-h-screen flex flex-col">
      {/* ━━ Header ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#f5f5f5]">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between px-6 py-4">
          <HeaderLogo />
          <nav className="flex items-center gap-6">
            <a href="#registry" className="text-base text-[#1d211c] hover:opacity-70 transition-opacity" style={{ fontWeight: 600 }}>სერტიფიცირებული გამყოლები</a>
            <a href="#contact" className="text-base text-[#1d211c] hover:opacity-70 transition-opacity" style={{ fontWeight: 600 }}>კონტაქტი</a>
          </nav>
        </div>
      </header>

      {/* ━━ Hero Section ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-[1280px] w-full relative rounded-lg overflow-hidden" style={{ height: '524px' }}>
          <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full gap-8 px-4">
            <div className="text-center">
              <h1 className="text-5xl text-white mb-4" style={{ fontWeight: 700, lineHeight: 1.4 }}>
                სერთიფიცირების<br />პლატფორმა
              </h1>
              <p className="text-base text-[#e7e9e7]" style={{ fontWeight: 500, lineHeight: '24px' }}>
                პლატფორმა, სადაც კვალიფიციური გიდები<br />ხვდებიან მოგზაურებს
              </p>
            </div>
            <div className="flex gap-2">
              <RegistrationWizard />
              <button
                onClick={() => navigate('/dashboard')}
                className="h-9 px-4 rounded-lg bg-[#171717] text-sm text-[#fafafa] shadow-sm hover:bg-[#2a2a2a] transition-colors"
                style={{ fontWeight: 500 }}
              >
                ავტორიზაცია
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ About / Stats Section ━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="max-w-[1280px] mx-auto w-full px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
          {/* Left: Title */}
          <div className="flex flex-col items-start justify-center md:order-1">
            <h2 className="text-[30px] text-[#202020]" style={{ fontWeight: 600, lineHeight: 1.4 }}>
              სერთიფიცირების<br />პლატფორმა
            </h2>
          </div>
          {/* Right: Description + Stats */}
          <div className="flex flex-col gap-12 md:order-2">
            <p className="text-base text-[#696969]" style={{ lineHeight: '24px' }}>
              სსიპ საქართველოს ტურიზმის ეროვნული ადმინისტრაცია შეიქმნა იმისთვის, რომ გააერთიანოს ყველა სერტიფიცირებული გიდი ერთ სივრცეში. ჩვენთან თქვენ შეძლებთ იპოვოთ თქვენთვის სასურველი.
            </p>
            <div className="flex gap-2 w-full">
              <StatCard value="123" label="სამთო" highlight />
              <StatCard value="23" label="ალპური" />
              <StatCard value="12" label="სათხილამურო" />
            </div>
          </div>
        </div>
      </section>

      {/* ━━ FAQ Section ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="max-w-[1280px] mx-auto w-full px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
          {/* Left: Title */}
          <div className="flex flex-col items-start justify-center md:order-1">
            <h2 className="text-[30px] text-[#202020]" style={{ fontWeight: 600, lineHeight: 1.4 }}>
              ხშირად დასმული<br />კითხვები
            </h2>
          </div>
          {/* Right: Accordion */}
          <div className="flex flex-col md:order-2">
            {faqItems.map((q, i) => (
              <FAQItem
                key={i}
                question={q}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Registry CTA Section ━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="registry" className="max-w-[1280px] mx-auto w-full px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Image */}
          <div className="relative rounded-lg overflow-hidden aspect-[319/403] max-h-[640px]">
            <img src={sectionImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          {/* Right: Text + CTA */}
          <div className="flex flex-col gap-16 justify-center">
            <div className="flex flex-col gap-4">
              <h2 className="text-[30px] text-[#202020]" style={{ fontWeight: 600, lineHeight: 1.4 }}>
                სერტიფიცირებული გამყოლების რეესტრი
              </h2>
              <p className="text-base text-[#696969]" style={{ lineHeight: '24px' }}>
                სსიპ საქართველოს ტურიზმის ეროვნული ადმინისტრაცია შეიქმნა იმისთვის, რომ გააერთიანოს ყველა სერტიფიცირებული გიდი ერთ სივრცეში.
              </p>
            </div>
            <button
              onClick={() => navigate('/guides')}
              className="h-9 px-4 rounded-lg bg-[#171717] text-sm text-[#fafafa] shadow-sm hover:bg-[#2a2a2a] transition-colors self-start" style={{ fontWeight: 500 }}>
              გამყოლების სრული სია
            </button>
          </div>
        </div>
      </section>

      {/* ━━ Footer ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <footer id="contact" className="bg-white border-t border-[#f5f5f5]">
        <div className="max-w-[1440px] mx-auto px-6 py-16 flex flex-col gap-8">
          {/* Top row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-8">
            {/* Logo + name */}
            <div className="flex flex-col gap-6">
              <GntaLogo size={48} />
              <p className="text-xl text-[#1d211c] w-[360px] max-w-full" style={{ fontWeight: 500, lineHeight: '28px' }}>
                სსიპ საქართველოს ტურიზმის ეროვნული ადმინისრეაცია
              </p>
            </div>
            {/* Contact */}
            <div className="flex flex-col gap-6">
              <span className="text-base text-[#898e87]" style={{ fontWeight: 500 }}>კონტაქტი</span>
              <div className="flex items-center gap-4">
                <PhoneIcon />
                <span className="text-base text-[#0f131a]">+995 333 333 333</span>
              </div>
              <div className="flex items-center gap-4">
                <EmailIcon />
                <span className="text-base text-[#0f131a]">contact@gga.ge</span>
              </div>
            </div>
            {/* Social */}
            <div className="flex flex-col gap-4">
              <span className="text-base text-[#898e87]" style={{ fontWeight: 500 }}>გამოგვყევი</span>
              <div className="flex gap-2">
                <SocialButton><FacebookIcon /></SocialButton>
                <SocialButton><TwitterIcon /></SocialButton>
                <SocialButton><YoutubeIcon /></SocialButton>
                <SocialButton><InstagramIcon /></SocialButton>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#e7e9e7]" />

          {/* Bottom row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-4">
            <p className="text-xs text-[#7f847d]" style={{ fontWeight: 500, lineHeight: '16px' }}>
              © 2026 სსიპ ყველა უფლება დაცულია
            </p>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-[13px] text-[#1d211c] underline hover:opacity-70">კონფიდენციალობის პოლიტიკა</a>
              <a href="#" className="text-[13px] text-[#1d211c] underline hover:opacity-70">წესები და პირობები</a>
            </div>
            <a href="#" className="text-[13px] text-[#1d211c] underline hover:opacity-70">Cookie პოლიტიკა</a>
          </div>
        </div>
      </footer>
    </div>
  );
}