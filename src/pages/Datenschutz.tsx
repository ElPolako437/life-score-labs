import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Lock, Trash2, Mail, BarChart2, Server, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";

const Section = ({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) => (
  <div className="p-6 rounded-2xl border border-border/40 bg-card/60">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <h2 className="font-outfit text-lg font-bold text-foreground">{title}</h2>
    </div>
    <div className="text-sm text-muted-foreground/80 leading-relaxed space-y-3">
      {children}
    </div>
  </div>
);

const Datenschutz = () => {
  return (
    <div className="min-h-screen bg-background px-6 py-8">
      <div className="max-w-sm mx-auto">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link to="/">
            <button className="text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors">
              ← Zurück
            </button>
          </Link>
        </div>

        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-5 h-5 text-primary" />
          <h1 className="font-outfit text-2xl font-bold text-foreground">Datenschutz</h1>
        </div>
        <p className="text-xs text-muted-foreground/60 mb-8">
          Gemäß Art. 13 DSGVO, Stand: Dezember 2026
        </p>

        <div className="space-y-4">

          <Section icon={Mail} title="1. Verantwortlicher">
            <p><strong className="text-foreground">Caliness Academy</strong><br />
            David Gogulla<br />
            Wilhelmstraße 51<br />
            48149 Münster<br />
            E-Mail: <a href="mailto:team@calinessacademy.de" className="text-primary hover:underline">team@calinessacademy.de</a>
            </p>
          </Section>

          <Section icon={Smartphone} title="2. Was nur auf deinem Gerät bleibt">
            <p>Diese Angaben speichert der Reset nur in deinem Browser. Wir bekommen sie nicht:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Dein Ziel und deine größte Hürde</li>
              <li>Geschlecht, Alter, Größe, Gewicht und dein Alltag</li>
              <li>Dein Kalorien- und Eiweißbereich und dein größter Hebel</li>
              <li>Deine Selbsteinschätzungen, zum Beispiel zu Energie und Schlaf</li>
              <li>Die Ergebnisse der Tagesaufgaben und deine Notizen</li>
            </ul>
            <p>Auf einem anderen Gerät fehlen sie deshalb. Du löschst sie mit „Reset wiederholen“ oder über die Website-Daten in deinem Browser. Schreibst du uns am Ende über WhatsApp oder Instagram, stehen dein Ziel und bei WhatsApp auch deine Einschätzung im vorbereiteten Text. Du entscheidest, ob du ihn abschickst.</p>
          </Section>

          <Section icon={Server} title="3. Was wir auf unserem Server speichern">
            <p><strong className="text-foreground">Anmeldung:</strong> deine E-Mail-Adresse, dein Vorname (freiwillig), deine Einwilligung mit Wortlaut und Zeitpunkt und über welchen Link du gekommen bist. Damit schicken wir dir den Reset und Infos zu CALINESS. Grundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).</p>
            <p><strong className="text-foreground">Fortschritt:</strong> welche Tage du abgeschlossen hast, wie du den Tag bewertet hast (gut, okay oder hart) und wann du zuletzt da warst. So kannst du auf einem anderen Gerät weitermachen. Grundlage ist die Durchführung des Resets (Art. 6 Abs. 1 lit. b DSGVO).</p>
            <p><strong className="text-foreground">Ablauf und Interesse:</strong> wichtige Schritte wie „Reset gestartet“ und ob du dich für die App oder ein Coaching interessierst, verknüpft mit deiner E-Mail-Adresse oder einer zufälligen Kennung. Wir nutzen das, um den Reset zu verbessern und passend auf dich zuzugehen. Grundlage ist unser berechtigtes Interesse daran (Art. 6 Abs. 1 lit. f DSGVO). Du kannst dem jederzeit widersprechen.</p>
          </Section>

          <Section icon={BarChart2} title="4. Analyse mit PostHog, nur mit deiner Zustimmung">
            <p>Stimmst du im Cookie-Hinweis zu, misst PostHog, welche Schritte im Reset genutzt werden. PostHog bekommt eine zufällige Kennung, die Namen der Schritte, den Tag, Browser und Gerätetyp und technisch deine IP-Adresse. Dafür werden Cookies und der Speicher deines Browsers genutzt.</p>
            <p>Name, E-Mail-Adresse, Körperdaten, Selbsteinschätzungen und Notizen gehen nicht an PostHog. Die Daten liegen auf Servern in der EU. Grundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Ohne Zustimmung bleibt die Analyse aus. Zum Widerrufen lösche die Website-Daten in deinem Browser, dann fragen wir neu. Dabei geht auch dein Stand auf diesem Gerät verloren.</p>
          </Section>

          <Section icon={Shield} title="5. Wer Daten für uns verarbeitet">
            <ul className="list-disc list-inside space-y-1">
              <li><strong className="text-foreground">Supabase</strong> (Singapur): Datenbank und Server in Frankfurt</li>
              <li><strong className="text-foreground">Brevo</strong> (Deutschland): Versand der E-Mails</li>
              <li><strong className="text-foreground">Resend</strong> (USA): Kontaktliste mit E-Mail-Adresse und Vorname</li>
              <li><strong className="text-foreground">PostHog</strong> (USA, Server in der EU): Analyse, nur mit Zustimmung</li>
              <li><strong className="text-foreground">Lovable</strong> (USA): Auslieferung dieser Website, dabei wird deine IP-Adresse verarbeitet</li>
            </ul>
            <p>Bei Anbietern außerhalb der EU sichern Standardvertragsklauseln der EU oder das Datenschutzabkommen zwischen EU und USA die Übermittlung ab.</p>
            <p>Bilder in unseren E-Mails lädt dein Mailprogramm vom Dienst jsDelivr, der dabei deine IP-Adresse sieht. Links zu WhatsApp, Instagram und Calendly führen zu diesen Anbietern. Sie bekommen erst dann Daten, wenn du den Link öffnest.</p>
            <p>Wir nutzen keine Werbe-Tracker und verkaufen keine Daten.</p>
          </Section>

          <Section icon={Trash2} title="6. Wie lange wir speichern">
            <p>Die Daten aus Abschnitt 3 behalten wir, bis du die Löschung verlangst oder wir sie für den Reset nicht mehr brauchen. Den Nachweis deiner Einwilligung können wir länger aufbewahren, solange wir ihn rechtlich brauchen. Analyse-Daten löschen wir auf Anfrage, wenn wir sie dir zuordnen können.</p>
            <p>Über den Link in jeder E-Mail meldest du dich ab. Dann schicken wir dir keine weiteren E-Mails. Willst du auch deine Daten löschen lassen, schreib an <a href="mailto:team@calinessacademy.de" className="text-primary hover:underline">team@calinessacademy.de</a>.</p>
          </Section>

          <Section icon={Lock} title="7. Deine Rechte">
            <p>Du hast das Recht auf:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Auskunft über deine Daten (Art. 15 DSGVO)</li>
              <li>Berichtigung (Art. 16)</li>
              <li>Löschung (Art. 17)</li>
              <li>Einschränkung der Verarbeitung (Art. 18)</li>
              <li>Herausgabe deiner Daten (Art. 20)</li>
              <li>Widerspruch (Art. 21)</li>
              <li>Widerruf deiner Einwilligung, jederzeit und mit Wirkung für die Zukunft (Art. 7 Abs. 3)</li>
              <li>Beschwerde bei einer Aufsichtsbehörde (Art. 77), zum Beispiel bei der LDI Nordrhein-Westfalen</li>
            </ul>
            <p>Schreib uns dafür an <a href="mailto:team@calinessacademy.de" className="text-primary hover:underline">team@calinessacademy.de</a>.</p>
          </Section>

        </div>

        <div className="text-center mt-10 mb-4">
          <Link to="/">
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowLeft className="w-3 h-3" />
              Zurück zur App
            </Button>
          </Link>
        </div>

        <div className="flex justify-center gap-4 text-xs text-muted-foreground/40 pb-8">
          <Link to="/impressum" className="hover:text-muted-foreground transition-colors">Impressum</Link>
        </div>

      </div>
    </div>
  );
};

export default Datenschutz;
