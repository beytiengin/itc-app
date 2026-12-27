import "./globals.css";
import { cormorant, jost } from "./fonts";
import { ThemeProvider } from "./lib/theme";
import { DilProvider } from "./lib/dil";
import TemaToggleFloat from "../components/TemaToggleFloat";
import Navigasyon from "../components/Navigasyon";
import Omurga from "../components/Omurga";
import EsikEkrani from "../components/EsikEkrani";

export const metadata = {
  metadataBase: new URL('https://itc-app-six.vercel.app'),
  title: {
    default: "Actor's Gym — ITC Yöntemi · Karakterin zihnine gir",
    template: '%s · ITC Yöntemi',
  },
  description:
    "ITC, oyuncuların karakterin zihinsel-bedensel haritasına psikolojik güvenlikle giriş yaptığı dijital antrenman platformudur. Beyti Engin & Filiz Kaya Ataklı, 2005.",
  applicationName: "Actor's Gym",
  authors: [{ name: 'Beyti Engin' }, { name: 'Filiz Kaya Ataklı' }],
  keywords: ['oyunculuk', 'ITC', 'karakter çalışması', 'aktör eğitimi', 'sahne pedagojisi'],
  openGraph: {
    title: "Actor's Gym — ITC Yöntemi",
    description:
      'Karakterin zihnine gir. Sahici ol. Inside The Character metoduyla dijital oyunculuk antrenmanı.',
    url: 'https://itc-app-six.vercel.app',
    siteName: "Actor's Gym",
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Actor's Gym — ITC Yöntemi",
    description: 'Karakterin zihnine gir. Sahici ol.',
  },
  robots: { index: true, follow: true },
};

const temaScript = `
(function() {
  try {
    var saved = localStorage.getItem('itc-theme');
    if (saved === 'krem' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
      return;
    }
    var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    document.documentElement.setAttribute('data-theme', prefersLight ? 'krem' : 'dark');
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

const dilScript = `
(function() {
  try {
    var saved = localStorage.getItem('itc-lang');
    var dil = (saved === 'en' || saved === 'tr' || saved === 'de') ? saved : null;
    if (!dil) {
      // IMZA: TEL-DIL-01 — ilk ziyarette telefonun dili (tr/de/en); başka dilde EN.
      var telefon = (navigator.language || 'tr').slice(0, 2).toLowerCase();
      dil = (telefon === 'tr' || telefon === 'de') ? telefon : 'en';
    }
    document.documentElement.setAttribute('data-lang', dil);
    document.documentElement.setAttribute('lang', dil);
  } catch (e) {
    document.documentElement.setAttribute('data-lang', 'tr');
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${cormorant.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaScript }} />
        <script dangerouslySetInnerHTML={{ __html: dilScript }} />
      </head>
      <body>
        <ThemeProvider>
          <DilProvider>
            <EsikEkrani />
            <Navigasyon />
            <Omurga />
            {children}
            <TemaToggleFloat />
          </DilProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
