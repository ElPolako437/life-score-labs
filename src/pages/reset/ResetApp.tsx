import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useReset } from '@/contexts/ResetContext';
import { track } from '@/lib/analytics';
import { recordIntent } from '@/lib/resetBackend';
import { Button } from '@/components/ui/button';
import CaliMascot from '@/components/reset/CaliMascot';
import { ArrowRight, Sparkles, Users, UtensilsCrossed } from 'lucide-react';

// Dauerhafte Ladeadresse der App: iPhone in den App Store, Android zu Google Play, sobald die App
// dort frei ist (bis dahin ein Hinweis). Das Ziel wird in der App-Website gepflegt.
const APP_LADEN_URL = 'https://cali.caliness-academy.de/laden';

// Nur, was die veröffentlichte App kann (Store-Eintrag, Version 1.0.4).
const FEATURES = [
  {
    icon: Sparkles,
    title: 'Dein KI-Coach',
    text: 'Kurzer Check-in zu Schlaf, Energie und Belastung. Danach zeigt dir CALI deinen Schritt für heute und beantwortet deine Fragen.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Essen einfach eintragen',
    text: 'Per Foto, Sprache oder Barcode. CALI schätzt die Mahlzeit, du prüfst und bestätigst.',
  },
  {
    icon: Users,
    title: 'Gemeinsam dranbleiben',
    text: 'Schritte-Challenges mit Freunden, als Wettkampf oder für ein gemeinsames Ziel.',
  },
];

export default function ResetApp() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const { name, email } = useReset();

  useEffect(() => {
    track('app_path_viewed');
  }, []);

  const handleLaden = () => {
    track('app_cta_clicked', { source: 'app_page' });
    // Kennung bleibt, damit Server und Admin-Bereich sie weiter als App-Interesse zählen.
    recordIntent(email, 'app_waitlist');
    window.open(APP_LADEN_URL, '_blank', 'noopener,noreferrer');
  };

  const reveal = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-10">
      <div className="max-w-sm mx-auto w-full">
        <button
          onClick={() => navigate('/sprint-ready')}
          className="text-xs text-muted-foreground/60 mb-6 hover:text-muted-foreground transition-colors"
        >
          ← Zurück
        </button>

        {/* Hero */}
        <motion.div {...reveal(0)}>
          <p className="text-[11px] font-semibold tracking-[3px] uppercase text-primary mb-3">
            Selbstständig weiter
          </p>
          <h1 className="font-outfit text-3xl font-bold text-foreground leading-[1.1] tracking-tight mb-3 text-balance">
            Mach mit CALI<br />nach dem Reset weiter.
          </h1>
          <p className="text-sm text-muted-foreground/80 leading-relaxed">
            {name ? `${name}, der ` : 'Der '}Reset hat dir gezeigt, was funktioniert. CALI hilft dir, im Alltag dranzubleiben: beim Essen, bei der Bewegung, beim Schlaf und bei Stress.
          </p>
        </motion.div>

        {/* Features */}
        <div className="mt-6 space-y-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                {...reveal(i + 1)}
                className="flex gap-3.5 p-4 rounded-2xl border border-border/40 bg-card/60"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground mb-0.5">{f.title}</p>
                  <p className="text-xs text-muted-foreground/70 leading-relaxed">{f.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* App laden */}
        <motion.div {...reveal(4)} className="mt-8">
          <div className="rounded-2xl border border-primary/25 bg-primary/5 p-5 mb-5 text-center">
            <CaliMascot
              src="/images/cali/cali-waitlist.png"
              alt="CALI, das CALINESS-Maskottchen"
              className="h-[180px] sm:h-[200px] w-auto mx-auto mb-4"
              style={{ filter: 'drop-shadow(0 8px 24px hsl(0 0% 0% / 0.4))' }}
            />
            <h2 className="font-outfit text-xl font-bold text-foreground mb-2">
              CALI ist da
            </h2>
            <p className="text-sm text-muted-foreground/80 leading-relaxed">
              Die App ist kostenlos nutzbar. Wer mehr möchte, kann CALI Premium dazubuchen.
            </p>
          </div>

          <Button
            variant="premium"
            size="lg"
            className="w-full min-h-[52px] text-base gap-2"
            onClick={handleLaden}
          >
            CALI kostenlos laden
            <ArrowRight className="w-4 h-4" />
          </Button>

          <p className="text-xs text-muted-foreground/60 text-center mt-3 leading-relaxed">
            Aktuell fürs iPhone, Android ist in Arbeit. Deine Werte aus dem Reset werden nicht übernommen. Dein Ziel legst du in der App neu mit CALI fest.
          </p>
        </motion.div>

        {/* Soft cross-link to guided path */}
        <button
          onClick={() => { track('coaching_cta_clicked', { source: 'app_page' }); recordIntent(email, 'coaching_cta'); navigate('/next'); }}
          className="mt-8 w-full text-center text-sm text-muted-foreground/55 hover:text-muted-foreground/80 transition-colors"
        >
          Lieber persönlich begleitet? <span className="text-primary/80">Coaching ansehen →</span>
        </button>
      </div>
    </div>
  );
}
