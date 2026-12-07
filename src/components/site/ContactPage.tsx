import { Phone, MessageCircle, CalendarDays, Send, MapPin, Clock, Siren, Plus, CheckCircle2 } from "lucide-react";
import { SiteLayout, Breadcrumb } from "./Layout";
import { MapitalBadge } from "./Mapital";
import { MapIllustration } from "./MapIllustration";
import hero from "@/assets/clinique-hero.jpg";
import { useT } from "@/lib/i18n";
import nurse from "@/assets/infirmiere.png";

const input = "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring";
const label = "mb-1 block text-xs font-semibold text-navy";

const faqs: [string, string][] = [
  ["Comment prendre un rendez-vous ?", "How do I book an appointment?"],
  ["Acceptez-vous les assurances ?", "Do you accept insurance?"],
  ["Quels sont vos horaires ?", "What are your opening hours?"],
  ["Les vaccinations sont-elles vraiment gratuites ?", "Are vaccinations really free?"],
  ["Comment s'y rendre depuis le centre-ville ?", "How do I get there from the city centre?"],
];

export function ContactPage() {
  const t = useT();
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <img src={hero} alt="Polyclinique La Solumed, Yaoundé" width={1600} height={900}
          className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-28 text-background">
          <Breadcrumb current="Contact" />
          <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">{t("Contactez-nous", "Contact us")}</h1>
          <p className="mt-3 text-lg font-medium">{t("Notre équipe vous répond rapidement.", "Our team replies quickly.")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[[Phone, t("Appeler", "Call")], [MessageCircle, "WhatsApp"], [CalendarDays, t("RDV", "Appointment")]].map(([I, t]: any) => (
              <a key={t} href="#" className="flex min-w-32 items-center justify-center gap-2 rounded-md border border-background/80 px-5 py-2.5 text-sm font-semibold hover:bg-background/10">
                <I className="h-4 w-4" />{t}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="text-xl font-bold text-navy">{t("Envoyez-nous un message", "Send us a message")}</h2>
          <form className="mt-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div><label className={label}>{t("Nom complet *", "Full name *")}</label><input className={input} placeholder={t("Votre nom complet", "Your full name")} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className={label}>{t("Téléphone *", "Phone *")}</label><input className={input} placeholder="+237 6XX XXX XXX" /></div>
              <div><label className={label}>{t("Email (optionnel)", "Email (optional)")}</label><input className={input} placeholder={t("votre@email.com", "your@email.com")} /></div>
            </div>
            <div><label className={label}>{t("Service concerné *", "Related service *")}</label>
              <select className={input}><option>{t("Sélectionnez un service", "Select a service")}</option><option>{t("Médecine générale", "General medicine")}</option><option>{t("Pédiatrie", "Paediatrics")}</option><option>{t("Gynécologie", "Gynaecology")}</option><option>{t("Dentisterie", "Dentistry")}</option></select></div>
            <div><label className={label}>{t("Objet du message *", "Subject *")}</label><input className={input} placeholder={t("Ex : Demande de rendez-vous", "E.g. Appointment request")} /></div>
            <div><label className={label}>{t("Message *", "Message *")}</label><textarea rows={5} className={input} placeholder={t("Votre message ici...", "Your message here...")} /></div>
            <button className="flex w-full items-center justify-center gap-2 rounded-md bg-brand py-3 text-sm font-semibold text-brand-foreground hover:opacity-90"><Send className="h-4 w-4" />{t("Envoyer le message", "Send message")}</button>
          </form>
          <div className="mt-6 rounded-lg bg-accent/50 p-6 text-center">
            <p className="text-sm font-semibold text-accent-foreground">{t("Ou contactez-nous directement sur WhatsApp", "Or contact us directly on WhatsApp")}</p>
            <a href="#" className="mx-auto mt-3 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground"><MessageCircle className="h-4 w-4" />{t("Discuter sur WhatsApp", "Chat on WhatsApp")}</a>
            <p className="mt-2 text-xs text-muted-foreground">{t("Réponse rapide pendant nos horaires d'ouverture", "Quick reply during our opening hours")}</p>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-lg bg-surface p-6">
            <h3 className="text-lg font-bold text-navy">{t("Nos coordonnées", "Our contact details")}</h3>
            <ul className="mt-5 space-y-5 text-sm">
              <Info icon={MapPin} title={t("Adresse", "Address")}>Carrefour TKC, Entrée Prodige, 100m du pouvoir, Biyem-Assi, Yaoundé</Info>
              <Info icon={Phone} title={t("Téléphone", "Phone")}>+237 652 487 154<br />+237 686 204 678</Info>
              <Info icon={MessageCircle} title="WhatsApp">+237 686 204 678</Info>
              <Info icon={Clock} title={t("Horaires", "Opening hours")}>{t("Urgences 24h/24", "Emergencies 24/7")}<br />{t("Consultations 7h–20h", "Consultations 7am–8pm")}</Info>
              <Info icon={Siren} title={t("Services urgents (24h/24)", "Emergency services (24/7)")}>
                <ul className="mt-1 space-y-1">
                  {([["Urgences médicales", "Medical emergencies"], ["Urgences chirurgicales", "Surgical emergencies"], ["Maternité / Accouchement", "Maternity / Childbirth"], ["Pédiatrie d'urgence", "Paediatric emergencies"], ["Traumatologie", "Traumatology"], ["Réanimation", "Intensive care"]] as const).map(([fr, en]) => (
                    <li key={fr} className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-navy" />{t(fr, en)}</li>
                  ))}
                </ul>
              </Info>
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-lg bg-surface p-6 pr-36">
            <h3 className="font-bold text-navy">{t("Une question ?", "Any questions?")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t("Notre équipe est là pour vous aider.", "Our team is here to help.")}</p>
            <div className="mt-6"><MapitalBadge /></div>
            <img src={nurse} alt={t("Infirmière Solumed", "Solumed nurse")} loading="lazy" width={768} height={1024} className="absolute bottom-0 right-2 h-40 w-auto" />
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10">
        <h2 className="text-xl font-bold text-navy">{t("Comment nous trouver ?", "How to find us")}</h2>
        <MapIllustration />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14">
        <h2 className="text-xl font-bold text-navy">{t("Questions fréquentes", "Frequently asked questions")}</h2>
        <div className="mt-4 divide-y divide-border border-y border-border">
          {faqs.map(([fr, en], i) => (
            <details key={fr} className="group py-3.5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-navy">
                <span><span className="mr-3 font-bold">{i + 1}</span>{t(fr, en)}</span><Plus className="h-4 w-4 transition group-open:rotate-45" />
              </summary>
              <p className="mt-2 pl-6 text-sm text-muted-foreground">{t("Contactez notre accueil au +237 652 487 154 ou par WhatsApp pour plus d'informations.", "Contact our reception on +237 652 487 154 or via WhatsApp for more information.")}</p>
            </details>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function Info({ icon: I, title, children }: any) {
  return (
    <li className="flex gap-3">
      <I className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
      <div><div className="font-bold text-navy">{title}</div><div className="text-muted-foreground">{children}</div></div>
    </li>
  );
}

