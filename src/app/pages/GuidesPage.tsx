import { useNavigate } from 'react-router';
import logoSvg from '../../imports/Logo.svg';
import svgPaths from '../../imports/LandingPage/svg-ffbrl2bltw';

// Guide images from Figma
import imgSlot from "figma:asset/987f06a0156c64ea6de5c262df8c9131a32ca2f3.png";
import imgSlot1 from "figma:asset/f9862dca47166374040aa38e8b346d4eb9f82334.png";
import imgSlot2 from "figma:asset/39f6ce38e2fcbf05a3dc28a989cfd91f209de30b.png";
import imgSlot3 from "figma:asset/30efaa177f12ed96ca8791612489e622570e7e12.png";
import imgSlot4 from "figma:asset/bbf5c8cc7902eb7774199c3ce9d294e29c278215.png";
import imgSlot5 from "figma:asset/ea2b1116ab9ecb222bce4b7c033cbc53674f11ed.png";
import imgSlot6 from "figma:asset/1e387ce7487e1f787db567f8baeb7d3134a03bd2.png";
import imgSlot7 from "figma:asset/31baca99cad453234b49c3c71572da4fe71910e6.png";

/* ── Types ─────────────────────────────────────────── */
type ChipColor = 'pink' | 'blue';

interface Guide {
  name: string;
  category: string;
  chipColor: ChipColor;
  image: string;
}

const guides: Guide[] = [
  { name: 'ლუკა ბედია', category: 'ალპური გამყოლი', chipColor: 'blue', image: imgSlot },
  { name: 'სალომე მეგრელიშვილი', category: 'სათხილამურო გამყოლი', chipColor: 'blue', image: imgSlot1 },
  { name: 'გიორგი მარგველაშვილი', category: 'სამთო გამყოლი', chipColor: 'pink', image: imgSlot2 },
  { name: 'მამუკა ბახტაძე', category: 'სამთო გამყოლი', chipColor: 'pink', image: imgSlot3 },
  { name: 'ვახტანგ გომელაური', category: 'სამთო გამყოლი', chipColor: 'pink', image: imgSlot4 },
  { name: 'დავით ზალკალიანი', category: 'ალპური გამყოლი', chipColor: 'blue', image: imgSlot7 },
  { name: 'ლადო ტიკარაძე', category: 'სამთო გამყოლი', chipColor: 'pink', image: imgSlot5 },
  { name: 'სანდრო ერისკაცი', category: 'სათხილამურო გამყოლი', chipColor: 'blue', image: imgSlot6 },
];

/* ── Chip ──────────────────────────────────────────── */
function Chip({ label, color }: { label: string; color: ChipColor }) {
  const styles = color === 'blue'
    ? 'bg-[#f0f9ff] text-[#026aa2]'
    : 'bg-[#fff1f3] text-[#c01048]';
  return (
    <span className={`inline-flex items-center px-2 py-1.5 rounded text-[13px] ${styles}`} style={{ lineHeight: 1.3, fontWeight: 500 }}>
      {label}
    </span>
  );
}

/* ── Guide Card ───────────────────────────────────── */
function GuideCard({ guide }: { guide: Guide }) {
  return (
    <div className="bg-white rounded-2xl border border-[#dfe2df] overflow-hidden">
      <div className="p-3 flex flex-col gap-4">
        <div className="h-[224px] rounded-lg overflow-hidden relative">
          <img src={guide.image} alt={guide.name} className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <p className="text-lg text-[#1a1a1a]" style={{ fontWeight: 600, lineHeight: '28px' }}>{guide.name}</p>
        <Chip label={guide.category} color={guide.chipColor} />
      </div>
    </div>
  );
}

/* ── Stat Card ────────────────────────────────────── */
function StatCard({ value, label, highlight }: { value: string; label: string; highlight?: boolean }) {
  return (
    <div className="flex-1 bg-[#f4f4f0] rounded-lg py-6 flex flex-col items-center gap-2">
      <span className={`text-5xl ${highlight ? 'text-[#009689]' : 'text-[#1a1a1a]'}`} style={{ fontWeight: 700, lineHeight: '48px' }}>{value}</span>
      <span className="text-base" style={{ fontWeight: 500 }}>{label}</span>
    </div>
  );
}

/* ── Social / Footer helpers ──────────────────────── */
function SocialButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-10 h-10 rounded-lg bg-[#e7e9e7] flex items-center justify-center hover:bg-[#d9dbd9] transition-colors cursor-pointer">
      {children}
    </div>
  );
}

/* ── Main Page ────────────────────────────────────── */
export default function GuidesPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#f5f5f5]">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between px-6 py-4">
          <img
            src={logoSvg}
            alt="GNTA Logo"
            className="h-12 w-[76px] cursor-pointer"
            onClick={() => navigate('/')}
          />
          <nav className="flex items-center gap-6">
            <a href="/guides" className="text-base text-[#1d211c] hover:opacity-70 transition-opacity" style={{ fontWeight: 600 }}>სერტიფიცირებული გამყოლები</a>
            <a href="/#contact" className="text-base text-[#1d211c] hover:opacity-70 transition-opacity" style={{ fontWeight: 600 }}>კონტაქტი</a>
          </nav>
        </div>
      </header>

      {/* Stats Section */}
      <section className="max-w-[1440px] mx-auto w-full px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10">
          <div className="flex flex-col justify-center">
            <h1 className="text-[30px] text-[#202020]" style={{ fontWeight: 600, lineHeight: 1.4 }}>
              ხშირად დასმული<br />კითხვები
            </h1>
          </div>
          <div className="flex flex-col gap-12">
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

      {/* Guides Grid */}
      <section className="bg-[#eff1ef]">
        <div className="max-w-[1440px] mx-auto w-full px-6 py-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {guides.map((guide) => (
              <GuideCard key={guide.name} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#f5f5f5]">
        <div className="max-w-[1440px] mx-auto px-6 py-16 flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-8">
            <div className="flex flex-col gap-6">
              <img src={logoSvg} alt="GNTA Logo" width={48} height={48} />
              <p className="text-xl text-[#1d211c] w-[360px] max-w-full" style={{ fontWeight: 500, lineHeight: '28px' }}>
                სსიპ საქართველოს ტურიზმის ეროვნული ადმინისრეაცია
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <span className="text-base text-[#898e87]" style={{ fontWeight: 500 }}>კონტაქტი</span>
              <div className="flex items-center gap-4">
                <svg width="20" height="20" viewBox="0 0 21.8887 21.9282" fill="none">
                  <path d={svgPaths.p2a3bcc60} stroke="#ED1A38" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
                <span className="text-base text-[#0f131a]">+995 333 333 333</span>
              </div>
              <div className="flex items-center gap-4">
                <svg width="22" height="18" viewBox="0 0 22.0002 18" fill="none">
                  <path clipRule="evenodd" d={svgPaths.p171dfa00} fill="#ED1A38" fillRule="evenodd" />
                </svg>
                <span className="text-base text-[#0f131a]">contact@gga.ge</span>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-base text-[#898e87]" style={{ fontWeight: 500 }}>გამოგვყევი</span>
              <div className="flex gap-2">
                <SocialButton><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d={svgPaths.p9dcee00} fill="#1D211C" /></svg></SocialButton>
                <SocialButton><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d={svgPaths.p25562c00} fill="#1D211C" /></svg></SocialButton>
                <SocialButton><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d={svgPaths.pdd61e00} fill="#1D211C" /></svg></SocialButton>
                <SocialButton>
                  <svg width="14.67" height="14.67" viewBox="0 0 14.6667 14.6667" fill="none">
                    <path clipRule="evenodd" d={svgPaths.p26b06b80} fill="#1D211C" fillRule="evenodd" />
                    <path d={svgPaths.p319a4e00} fill="#1D211C" />
                    <path clipRule="evenodd" d={svgPaths.pfbc1c80} fill="#1D211C" fillRule="evenodd" />
                  </svg>
                </SocialButton>
              </div>
            </div>
          </div>
          <div className="h-px bg-[#e7e9e7]" />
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
