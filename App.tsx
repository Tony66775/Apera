import React, { useEffect, useRef, useState } from "react";
import { Phone, ArrowRight, Star, ChevronDown, Menu, X, Send, MessageCircle } from "lucide-react";
import logoImg from "./assets/logo.jpg";
import flyerImg from "./assets/flyer.jpg";
import turfImg from "./assets/gazon.jpg";
import videoEnvahi from "./assets/jardin-envahi.mp4";
import posterEnvahi from "./assets/jardin-envahi-poster.jpg";
import videoOutils from "./assets/outils-prets.mp4";
import posterOutils from "./assets/outils-prets-poster.jpg";
import videoDegage from "./assets/terrain-degage.mp4";
import posterDegage from "./assets/terrain-degage-poster.jpg";
import videoDesherbage from "./assets/desherbage-bordures.mp4";
import posterDesherbage from "./assets/desherbage-bordures-poster.jpg";
import videoTonte from "./assets/tonte-pelouse.mp4";
import posterTonte from "./assets/tonte-pelouse-poster.jpg";
import videoHaies from "./assets/taille-haies-tonte.mp4";
import posterHaies from "./assets/taille-haies-tonte-poster.jpg";
import videoHerbeHaute from "./assets/herbe-haute.mp4";
import posterHerbeHaute from "./assets/herbe-haute-poster.jpg";
import videoCour from "./assets/cour-degagee.mp4";
import posterCour from "./assets/cour-degagee-poster.jpg";
import videoDebroussailleuse from "./assets/debroussailleuse.mp4";
import posterDebroussailleuse from "./assets/debroussailleuse-poster.jpg";
import videoElagage from "./assets/elagage.mp4";
import posterElagage from "./assets/elagage-poster.jpg";
import videoTerrasseNet from "./assets/terrasse-nettoyage.mp4";
import posterTerrasseNet from "./assets/terrasse-nettoyage-poster.jpg";
import videoTerrassePlant from "./assets/terrasse-plantation.mp4";
import posterTerrassePlant from "./assets/terrasse-plantation-poster.jpg";
import videoJardinieres from "./assets/jardinieres.mp4";
import posterJardinieres from "./assets/jardinieres-poster.jpg";
import videoArrosage from "./assets/arrosage.mp4";
import posterArrosage from "./assets/arrosage-poster.jpg";
import tonteAvant from "./assets/tonte-avant.jpg";
import tonteApres from "./assets/tonte-apres.jpg";
import jardinNettoye from "./assets/jardin-nettoye.jpg";
import haieLaurier from "./assets/haie-laurier.jpg";

const turfCardStyle: React.CSSProperties = {
  backgroundImage: `url(${turfImg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  border: "none",
};
const PHONE = "06 68 60 75 86";
const EMAIL = "lmv.solution95@gmail.com";
const SIRET = "131 434 169 00010";
const PRICE_SHADOW: React.CSSProperties = { textShadow: "0 2px 4px rgba(0,0,0,.95), 0 4px 14px rgba(0,0,0,.85), 0 0 2px rgba(0,0,0,.9)" };

type PageId = "accueil" | "services" | "tarifs" | "chantiers" | "avis" | "devis";
const pages: { id: PageId; label: string }[] = [
  { id: "accueil", label: "Accueil" },
  { id: "services", label: "Services" },
  { id: "tarifs", label: "Tarifs" },
  { id: "chantiers", label: "Chantiers" },
  { id: "avis", label: "Avis" },
  { id: "devis", label: "Devis / Contact" },
];
const services = [
  { title: "Tonte", detail: "Pelouse propre" },
  { title: "Taille haies", detail: "Droite, nette" },
  { title: "Désherbage à la racine", detail: "À la racine" },
  { title: "Nettoyage", detail: "Terrasse, allées" },
];
const offers = [
  { title: "Tonte", price: "30€", from: true },
  { title: "Haies", price: "8,75€ / ml", from: true },
  { title: "Nettoyage", price: "70€", from: true },
  { title: "Broyage", price: "90€", from: true },
];
const extraOffers = [
  { title: "Terrassement", price: "Sur devis" },
  { title: "Élagage", price: "Sur devis" },
];
type Clip = { src: string; poster: string; label: string; aria: string };
const clipSections: { id: string; title: string; text: string; clips: Clip[] }[] = [
  { id: "tonte", title: "Tonte", text: "Pelouse tondue, bordures nettes, déchets verts ramassés.", clips: [
    { src: videoTonte, poster: posterTonte, label: "TONTE - Pelouse propre", aria: "Vidéo réelle d’une allée et d’une pelouse tondue" },
    { src: videoHaies, poster: posterHaies, label: "HAIES ET TONTE", aria: "Vidéo réelle de taille de haies et de tonte d’un grand jardin" },
  ] },
  { id: "debroussaillage", title: "Débroussaillage", text: "Terrain envahi, puis dégagé à la débroussailleuse. Grosse différence.", clips: [
    { src: videoEnvahi, poster: posterEnvahi, label: "AVANT - Jardin envahi", aria: "Vidéo réelle d’un jardin envahi par la végétation" },
    { src: videoOutils, poster: posterOutils, label: "OUTILS PRÊTS", aria: "Vidéo réelle du matériel de débroussaillage prêt à l’emploi" },
    { src: videoDegage, poster: posterDegage, label: "AVANT → APRÈS", aria: "Vidéo réelle d’un terrain envahi puis débroussaillé et dégagé" },
    { src: videoHerbeHaute, poster: posterHerbeHaute, label: "HERBE HAUTE ET BAMBOUS", aria: "Vidéo réelle du débroussaillage d’un terrain en herbes hautes avec bambous" },
    { src: videoCour, poster: posterCour, label: "COUR DÉGAGÉE", aria: "Vidéo réelle d’une cour et d’un jardin dégagés devant une maison" },
    { src: videoDebroussailleuse, poster: posterDebroussailleuse, label: "À LA DÉBROUSSAILLEUSE", aria: "Vidéo réelle d’un jardinier au travail avec une débroussailleuse" },
  ] },
  { id: "desherbage", title: "Désherbage à la racine et bordures", text: "On soulève le gazon, on enlève à la racine. Bordures dégagées le long du mur, déchets verts ramassés.", clips: [
    { src: videoDesherbage, poster: posterDesherbage, label: "DÉSHERBAGE / BORDURES", aria: "Vidéo réelle de désherbage à la racine et de nettoyage des bordures" },
  ] },
  { id: "elagage", title: "Élagage", text: "Taille du lierre et des branches en hauteur.", clips: [
    { src: videoElagage, poster: posterElagage, label: "ÉLAGAGE / LIERRE", aria: "Vidéo réelle d’élagage et de taille de lierre en hauteur" },
  ] },
  { id: "terrasses", title: "Terrasses et plantations", text: "Nettoyage de terrasse, jardinières, plantations.", clips: [
    { src: videoTerrasseNet, poster: posterTerrasseNet, label: "TERRASSE - Nettoyage", aria: "Vidéo réelle de nettoyage d’une terrasse" },
    { src: videoTerrassePlant, poster: posterTerrassePlant, label: "PLANTATION - Terrasse", aria: "Vidéo réelle d’aménagement et de plantation sur une terrasse" },
    { src: videoJardinieres, poster: posterJardinieres, label: "JARDINIÈRES", aria: "Vidéo réelle d’entretien de jardinières de balcon" },
  ] },
  { id: "terrain", title: "Préparation de terrain", text: "Terrain nivelé et arrosé, prêt pour la suite.", clips: [
    { src: videoArrosage, poster: posterArrosage, label: "ARROSAGE - Terrain préparé", aria: "Vidéo réelle d’arrosage d’un terrain préparé" },
  ] },
];
const photos = [
  { src: jardinNettoye, label: "Jardin nettoyé, clôture dégagée", alt: "Jardin nettoyé avec clôture en bois dégagée" },
  { src: haieLaurier, label: "Haie de laurier taillée", alt: "Haie de laurier taillée et pelouse nettoyée" },
];
const waDevisLink = (f: { name: string; phone: string; city: string; service: string; message: string }) =>
  "https://wa.me/33668607586?text=" + encodeURIComponent(
    `Bonjour LMV SOLUTION, je veux un devis gratuit.\nService : ${f.service}${f.name ? `\nNom : ${f.name}` : ""}${f.phone ? `\nTéléphone : ${f.phone}` : ""}${f.city ? `\nVille : ${f.city}` : ""}${f.message ? `\nMessage : ${f.message}` : ""}`
  );
const avis = [
  { text: "“C’est génial ! C’est tout ce que j’attends.”", who: "Cliente LMV — Tonte" },
  { text: "“Travail propre et rapide. Le jardin est net.”", who: "Client LMV — Nettoyage" },
  { text: "“Haies droites et chantier laissé propre.”", who: "Client LMV — Taille de haies" },
];
const faqs = [
  { q: "Devis gratuit ?", a: "Oui. Gratuit, sans engagement." },
  { q: "Zone d’intervention ?", a: "Île-de-France et Oise : 75, 77, 78, 91, 92, 93, 94, 95, 60." },
];

function RealVideo({ src, poster, ariaLabel, bottomLabel }: { src: string; poster?: string; ariaLabel: string; bottomLabel: string }) {
  const [paused, setPaused] = useState(true);
  // Une seule vidéo à la fois : on met les autres en pause.
  const handlePlay = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    setPaused(false);
    document.querySelectorAll("video").forEach(v => { if (v !== e.currentTarget) v.pause(); });
  };
  return (
    <div className="relative mx-auto w-full max-w-[360px] overflow-hidden !rounded-[32px] bg-black shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
      <video src={src} poster={poster} controls playsInline preload="none" onPlay={handlePlay} onPause={() => setPaused(true)} onEnded={() => setPaused(true)} aria-label={ariaLabel} className="block aspect-[9/16] w-full bg-black object-contain !rounded-[32px]" />
      <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[rgba(15,26,15,0.78)] px-2.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#D9B64A]">▶ VIDÉO RÉELLE</span>
      {paused && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#C9A24B] pl-1 text-[30px] font-black leading-none text-[#0F1A0F] shadow-[0_10px_24px_rgba(0,0,0,0.55)]">▶</span>
        </span>
      )}
      <span aria-hidden="true" className="pointer-events-none absolute bottom-14 left-3 rounded-full bg-[rgba(15,26,15,0.82)] px-3 py-1.5 text-xs font-extrabold tracking-[0.08em] text-[#D9B64A]">{bottomLabel}</span>
    </div>
  );
}

type ChatMessage = { from: "bot" | "user"; text: string };
function botReply(text: string): string {
  const t = text.toLowerCase();
  if (t.includes("tarif") || t.includes("prix") || t.includes("combien")) return "Tonte dès 30 €, haies dès 8,75 € / ml, nettoyage dès 70 €, broyage dès 90 €. Devis gratuit.";
  if (t.includes("devis")) return "Dites-moi votre ville + le service. On vous rappelle pour un devis gratuit.";
  if (t.includes("bonjour") || t.includes("salut") || t.includes("hello")) return "Bonjour ! Tonte, haies, désherbage, nettoyage ou devis gratuit ?";
  if (t.includes("service")) return "Tonte, taille de haies, désherbage à la racine, nettoyage. Lequel ?";
  if (t.includes("appel") || t.includes("téléphone") || t.includes("telephone") || t.includes("joindre") || t.includes("contacter")) return "Appelez le 06 68 60 75 86.";
  if (t.includes("zone") || t.includes("secteur") || t.includes("ville")) return "Île-de-France et Oise : 75, 77, 78, 91, 92, 93, 94, 95, 60.";
  if (t.includes("merci")) return "Avec plaisir.";
  return "Tonte, haies, désherbage, nettoyage ou devis gratuit ? Appelez le 06 68 60 75 86.";
}
function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { from: "bot", text: "Bonjour ! Bienvenue chez LMV SOLUTION." },
    { from: "bot", text: "Tonte, haies, désherbage, nettoyage ou devis gratuit ?" },
  ]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight }); }, [messages, typing, open]);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  const toggleChat = () => setOpen(o => !o);
  const sendMessage = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    setInput("");
    setMessages(m => [...m, { from: "user", text }]);
    setTyping(true);
    window.setTimeout(() => { setMessages(m => [...m, { from: "bot", text: botReply(text) }]); setTyping(false); }, 650);
  };
  return (
    <>
      {open && (
        <div id="chat-lmv" role="dialog" aria-modal="false" aria-label="Assistant LMV" className="chat-pos fixed left-[20px] z-[130] flex w-[340px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-[20px] border border-[#2E7D32] bg-[#0F1A0F]" style={{ height: "min(480px, calc(100dvh - 300px))" }}>
          <div className="flex items-center justify-between gap-3 turf-btn px-4 py-3.5 text-[#FFF1C9]">
            <div className="min-w-0"><p className="truncate text-[15px] font-extrabold leading-tight">Assistant LMV</p><p className="mt-0.5 text-xs font-semibold text-[#A8C9A0]">En ligne</p></div>
            <button type="button" onClick={toggleChat} aria-label="Fermer le chat" className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#FFF1C9] text-[#FFF1C9]"><X className="h-5 w-5" /></button>
          </div>
          <div ref={listRef} className="flex-1 space-y-2.5 overflow-y-auto bg-[#0F1A0F] px-3.5 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <p className={`max-w-[86%] px-3.5 py-2.5 text-sm font-medium leading-6 [overflow-wrap:anywhere] ${m.from === "user" ? "bg-[#43A047] text-[#0F1A0F]" : "border border-[#2E7D32] bg-[#1E3320] text-[#C2B299]"}`}>{m.text}</p>
              </div>
            ))}
            {typing && <div className="flex justify-start"><p className="border border-[#2E7D32] bg-[#1E3320] px-3.5 py-2.5 text-sm font-medium text-[#C2B299]">L’assistant écrit…</p></div>}
          </div>
          <div className="border-t border-[#2E7D32] bg-[#16281A] px-3 pb-2 pt-2.5">
            <div className="flex flex-wrap gap-1.5">
              <button type="button" onClick={() => sendMessage("Quels sont vos tarifs ?")} className="turf-btn px-2.5 py-1.5 text-xs font-bold text-[#FFF1C9]">Tarifs</button>
              <button type="button" onClick={() => sendMessage("Je veux un devis gratuit")} className="turf-btn px-2.5 py-1.5 text-xs font-bold text-[#FFF1C9]">Devis gratuit</button>
              <a href="tel:+33668607586" className="turf-btn px-2.5 py-1.5 text-xs font-bold text-[#FFF1C9]">Appeler</a>
            </div>
            <form className="mt-2.5 flex gap-2" onSubmit={(e) => { e.preventDefault(); sendMessage(); }}>
              <label htmlFor="chat-lmv-input" className="sr-only">Votre message</label>
              <input ref={inputRef} id="chat-lmv-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Écrivez votre message…" autoComplete="off" className="!py-2.5 text-sm" />
              <button type="submit" className="flex h-11 w-11 shrink-0 items-center justify-center turf-btn text-[#FFF1C9]" aria-label="Envoyer le message"><Send className="h-4 w-4" /></button>
            </form>
          </div>
        </div>
      )}
      <div className="float-bottom fixed left-[20px] z-[130]">
        <button type="button" onClick={toggleChat} aria-expanded={open} aria-controls="chat-lmv" aria-label={open ? "Fermer le chat LMV" : "Ouvrir le chat LMV"} className="relative flex h-[52px] w-[52px] items-center justify-center rounded-full turf-btn text-2xl text-[#FFF1C9] shadow-[0_10px_24px_rgba(0,0,0,0.45),inset_0_2px_0_rgba(201,162,75,0.22)]">
          {open ? <X className="h-6 w-6" /> : <span aria-hidden="true">💬</span>}
          <span className="absolute -right-0.5 -top-0.5 h-4 w-4 rounded-full border-2 border-[#0F1A0F] bg-[#43A047]" aria-label="En ligne" title="En ligne" />
        </button>
      </div>
      <div className="float-bottom fixed right-[20px] z-[130]">
        <a href="https://wa.me/33668607586?text=Bonjour%20LMV%20SOLUTION%2C%20je%20veux%20un%20devis%20gratuit" target="_blank" rel="noopener noreferrer" aria-label="Discuter sur WhatsApp" title="Discuter sur WhatsApp" className="relative flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-[#C2B299] shadow-[0_10px_24px_rgba(0,0,0,0.45),inset_0_2px_0_rgba(201,162,75,0.22)]">
          <span className="relative flex items-center justify-center" aria-hidden="true"><MessageCircle className="h-7 w-7 sm:h-8 sm:w-8" /><Phone className="absolute h-3.5 w-3.5 fill-[#C2B299]" /></span>
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#C9A24B] text-[10px] font-black text-[#0F1A0F]" aria-hidden="true">1</span>
        </a>
      </div>
    </>
  );
}

type DevisValue = { name: string; phone: string; email: string; city: string; service: string; message: string; createdAt: string };
async function callRecords(action: string, args: Record<string, unknown>) {
  const response = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, args }) });
  const payload = await response.json().catch(() => ({ error: "Réponse invalide du service" }));
  if (!response.ok || payload?.error) throw new Error(typeof payload?.error === "string" ? payload.error : "Le service d’enregistrement est indisponible");
  return payload.data;
}

export default function App() {
  const [page, setPage] = useState<PageId>("accueil");
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", city: "", service: "Tonte", message: "" });
  const [saving, setSaving] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [apiAvailable, setApiAvailable] = useState<boolean | null>(null);
  const [chosenService, setChosenService] = useState<string | null>(null);

  const reloadRecords = async () => { await callRecords("records.list", { collection: "devis-requests", limit: 1 }); setApiAvailable(true); };
  useEffect(() => { reloadRecords().catch(() => setApiAvailable(false)); }, []);

  const showPage = (next: PageId) => {
    setPage(next);
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const chooseService = (s: string) => {
    setForm(f => ({ ...f, service: s }));
    setChosenService(s);
    showPage("devis");
  };
  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(f => ({ ...f, [k]: e.target.value }));
  const submitDevis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) { setFormStatus({ type: "error", text: "Indiquez votre nom et votre téléphone." }); return; }
    const value: DevisValue = { name: form.name.trim(), phone: form.phone.trim(), email: "", city: form.city.trim(), service: form.service, message: form.message.trim(), createdAt: new Date().toISOString() };
    const idempotency_key = `devis-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setSaving(true); setFormStatus(null);
    let saved = 0; let error: string | null = null;
    try { await callRecords("records.create", { collection: "devis-requests", value, idempotency_key }); saved = 1; } catch (err) { error = err instanceof Error ? err.message : String(err); }
    let reloadError: string | null = null;
    try { await reloadRecords(); } catch (err) { reloadError = err instanceof Error ? err.message : String(err); }
    setSaving(false);
    if (saved === 1 && !error) { setFormStatus({ type: "success", text: "Demande enregistrée. On vous recontacte très vite." }); setForm(f => ({ ...f, message: "" })); }
    else { setFormStatus({ type: "error", text: `Demande non enregistrée${error ? ` : ${error}` : ""}${reloadError ? " — vérification indisponible." : ""} Utilisez WhatsApp ou appelez le ${PHONE}.` }); }
  };

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }} className="min-h-screen bg-[#0F1A0F] text-[#C2B299] overflow-x-clip">
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-50 border-b border-[#2E7D32] bg-[#0F1A0F]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <button type="button" onClick={() => showPage("accueil")} className="flex min-w-0 items-center gap-3 !rounded-[12px] text-left" aria-label="Aller à l’accueil">
            <img src={logoImg} alt="Logo LMV SOLUTION" className="h-11 w-11 shrink-0 rounded-[12px] object-cover" />
            <span className="leading-none"><span className="font-serif block text-[1.35rem] font-bold tracking-[-0.5px] text-[#C9A24B]">LMV <span className="text-[#C9A24B]">SOLUTION</span></span><span className="mt-1 block text-[.58rem] font-semibold uppercase tracking-[.18em] text-[#C2B299]">Jardiniers • Île-de-France</span></span>
          </button>
          <nav className="hidden items-center gap-2 text-[.82rem] font-semibold uppercase tracking-[1px] lg:flex" aria-label="Navigation principale">
            {pages.map(p => (
              <button key={p.id} type="button" onClick={() => showPage(p.id)} aria-current={page === p.id ? "page" : undefined} className={`px-3 py-2 font-semibold uppercase tracking-[1px] ${page === p.id ? "turf-btn text-[#FFF1C9]" : "text-[#C2B299] hover:bg-[#1E3320] hover:text-[#C9A24B]"}`}>{p.label}</button>
            ))}
          </nav>
          <div className="flex items-center gap-2"><a href="tel:+33668607586" className="hidden items-center gap-2 turf-btn px-3 py-2 text-sm font-bold text-[#FFF1C9] md:flex"><Phone className="h-4 w-4 text-[#FFF1C9]" />{PHONE}</a><button type="button" onClick={() => setMenu(!menu)} className="turf-btn p-2.5 text-[#FFF1C9] lg:hidden" aria-label="Ouvrir le menu" aria-expanded={menu}>{menu ? <X /> : <Menu />}</button></div>
        </div>
        {menu && <nav className="border-t border-[#2E7D32] bg-[#0F1A0F] px-5 py-4 lg:hidden" aria-label="Menu mobile">{pages.map(p => <button key={p.id} type="button" onClick={() => showPage(p.id)} aria-current={page === p.id ? "page" : undefined} className={`block w-full border-b border-[#2E7D32] py-3 text-left font-semibold uppercase tracking-[1px] text-[#C2B299] ${page === p.id ? "bg-[#1E3320] px-3 text-[#C9A24B]" : ""}`}>{p.label}{page === p.id ? " •" : ""}</button>)}<a href="tel:+33668607586" className="mt-4 flex items-center gap-2 font-bold text-[#C2B299]"><Phone className="h-4 w-4 text-[#A8C9A0]" /> {PHONE}</a></nav>}
      </header>

      <main>
        {page === "accueil" && (
          <section className="bg-[#0F1A0F]">
            <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
              <img src={flyerImg} alt="Flyer LMV SOLUTION — création, entretien, élagage, l’expertise naturelle au service de vos espaces" className="block w-full !rounded-[32px] object-cover shadow-[0_12px_30px_rgba(0,0,0,0.45)]" />
              <div className="mt-5 flex flex-col items-start gap-2 px-1"><span className="block text-xs font-bold uppercase tracking-[.18em] text-[#D9B64A]">Jardin propre</span><span className="font-serif block text-[1.8rem] font-bold leading-tight text-[#C9A24B]">Vert, net, tondu.</span></div>
            </div>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
              <h1 className="font-serif text-[clamp(2.6rem,7vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.5px] text-[#C9A24B]">LMV SOLUTION</h1>
              <p className="font-serif mt-3 text-[clamp(1.5rem,4vw,2.2rem)] font-bold leading-tight tracking-[-0.5px] text-[#A8C9A0]">On taille. On tond. On nettoie.</p>
              <div className="mt-7 flex flex-wrap gap-3"><button type="button" onClick={() => showPage("devis")} className="btn-gold inline-flex items-center px-6 py-3.5 font-bold">Devis gratuit</button><button type="button" onClick={() => showPage("chantiers")} className="btn-outline inline-flex items-center px-6 py-3.5 font-bold">Voir les chantiers</button></div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <button type="button" onClick={() => showPage("tarifs")} aria-label="Tonte 30€ — Voir les tarifs" className="turf-card relative flex min-h-[190px] flex-col overflow-hidden p-0" style={turfCardStyle}><span aria-hidden="true" className="absolute inset-0 bg-[rgba(0,0,0,0.35)]" /><span className="relative flex h-full flex-col p-6"><span className="block text-xs font-bold uppercase tracking-[.18em] text-[#D9B64A]" style={PRICE_SHADOW}>Tonte</span><span className="mt-2 block text-[2.2rem] font-extrabold leading-none text-[#D9B64A]" style={PRICE_SHADOW}><span className="mr-1.5 text-sm font-bold uppercase tracking-[.14em]">dès</span>30€</span><span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#D9B64A]" style={PRICE_SHADOW}>Voir les tarifs →</span></span></button>
                <button type="button" onClick={() => showPage("tarifs")} aria-label="Haies 8,75€ par ml — Voir les tarifs" className="turf-card relative flex min-h-[190px] flex-col overflow-hidden p-0" style={turfCardStyle}><span aria-hidden="true" className="absolute inset-0 bg-[rgba(0,0,0,0.35)]" /><span className="relative flex h-full flex-col p-6"><span className="block text-xs font-bold uppercase tracking-[.18em] text-[#D9B64A]" style={PRICE_SHADOW}>Haies</span><span className="mt-2 block text-[2.2rem] font-extrabold leading-none text-[#D9B64A]" style={PRICE_SHADOW}><span className="mr-1.5 text-sm font-bold uppercase tracking-[.14em]">dès</span>8,75€ / ml</span><span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#D9B64A]" style={PRICE_SHADOW}>Voir les tarifs →</span></span></button>
                <button type="button" onClick={() => showPage("devis")} aria-label="Devis gratuit — Demander un devis" className="turf-card relative flex min-h-[190px] flex-col overflow-hidden p-0" style={turfCardStyle}><span aria-hidden="true" className="absolute inset-0 bg-[rgba(0,0,0,0.35)]" /><span className="relative flex h-full flex-col p-6"><span className="block text-xs font-bold uppercase tracking-[.18em] text-[#D9B64A]" style={PRICE_SHADOW}>Devis</span><span className="font-serif mt-2 block text-[2rem] font-bold leading-none tracking-[-0.5px] text-[#C9A24B]" style={PRICE_SHADOW}>Gratuit</span><span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#D9B64A]" style={PRICE_SHADOW}>Demander un devis →</span></span></button>
              </div>
              <figure className="mt-8 max-w-3xl rounded-[24px] border border-[#2E7D32] bg-[#1E3320] p-7 text-[#C2B299]">
                <div className="flex gap-1 text-[#A8C9A0]" aria-label="5 étoiles sur 5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                <blockquote className="font-serif mt-4 text-[clamp(1.6rem,4vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.5px] text-[#C9A24B]">“C’est génial ! C’est tout ce que j’attends.”</blockquote>
                <figcaption className="mt-4 text-sm font-medium text-[#C2B299]">— Cliente LMV</figcaption>
              </figure>
            </div>
          </section>
        )}

        {page === "services" && (
          <section className="bg-[#16281A] py-12 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="eyebrow">Services</p>
              <h1 className="font-serif mt-3 text-[clamp(2rem,5vw,3rem)] font-bold leading-[1.05] tracking-[-0.5px] text-[#C9A24B]">On fait le travail.</h1>
              <p className="mt-3 font-medium leading-7 text-[#C2B299]">Touchez un coussinet pour demander un devis avec ce service.</p>
              {chosenService && <p role="status" className="mt-4 inline-block rounded-full bg-[#1E3320] px-4 py-2 text-sm font-bold text-[#C9A24B]">Service choisi : {chosenService}</p>}
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {services.map(s => (
                  <button key={s.title} type="button" onClick={() => chooseService(s.title)} aria-label={`Choisir ${s.title} — demander un devis`} className="turf-card relative flex h-full min-h-[190px] flex-col overflow-hidden p-0" style={turfCardStyle}>
                    <span aria-hidden="true" className="absolute inset-0 bg-[rgba(0,0,0,0.35)]" />
                    <span className="relative flex h-full flex-col p-6">
                      <h2 className="font-serif text-[1.6rem] font-bold leading-tight tracking-[-0.5px] text-[#C9A24B]" style={PRICE_SHADOW}>{s.title}</h2>
                      <p className="mt-2 text-sm font-medium text-[#C2B299]" style={PRICE_SHADOW}>{s.detail}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#D9B64A]" style={PRICE_SHADOW}>Choisir <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {page === "tarifs" && (
          <section className="bg-[#0F1A0F] py-12 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="eyebrow">Tarifs</p>
              <h1 className="font-serif mt-3 text-[clamp(2rem,5vw,3rem)] font-bold leading-[1.05] tracking-[-0.5px] text-[#C9A24B]">Prix clairs.</h1>
              <p className="mt-3 font-medium leading-7 text-[#C2B299]">Tout le cadre est cliquable : il ouvre le devis avec le service choisi.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {offers.map(o => (
                  <button key={o.title} type="button" onClick={() => chooseService(o.title)} aria-label={`Choisir ${o.title} ${o.price} — demander un devis`} className="turf-card relative flex min-h-[170px] items-center justify-between gap-3 overflow-hidden p-0" style={turfCardStyle}>
                    <span aria-hidden="true" className="absolute inset-0 bg-[rgba(0,0,0,0.35)]" />
                    <span className="relative flex w-full items-center justify-between gap-3 p-6">
                      <span className="min-w-0 text-left"><span className="font-serif block text-[1.4rem] font-bold leading-tight tracking-[-0.5px] text-[#C9A24B]" style={PRICE_SHADOW}>{o.title}</span><span className="mt-2 block text-sm font-bold text-[#D9B64A]" style={PRICE_SHADOW}>Choisir →</span></span>
                      <span className="turf-price shrink-0 text-right text-[1.75rem] font-extrabold leading-none">{o.from && <span className="mb-1 block text-xs font-bold uppercase tracking-[.14em]">dès</span>}{o.price}</span>
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {extraOffers.map(o => (
                  <button key={o.title} type="button" onClick={() => chooseService(o.title)} aria-label={`Choisir ${o.title} — demander un devis`} className="turf-card relative flex min-h-[130px] items-center justify-between gap-3 overflow-hidden p-0" style={turfCardStyle}>
                    <span aria-hidden="true" className="absolute inset-0 bg-[rgba(0,0,0,0.35)]" />
                    <span className="relative flex w-full items-center justify-between gap-3 p-6">
                      <span className="min-w-0 text-left"><span className="font-serif block text-[1.4rem] font-bold leading-tight tracking-[-0.5px] text-[#C9A24B]" style={PRICE_SHADOW}>{o.title}</span><span className="mt-2 block text-sm font-bold text-[#D9B64A]" style={PRICE_SHADOW}>Choisir →</span></span>
                      <span className="turf-price shrink-0 text-[1.75rem] font-extrabold leading-none">{o.price}</span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-5 text-sm font-medium text-[#C2B299]">Prix indicatifs. Devis gratuit.</p>
            </div>
          </section>
        )}

        {page === "chantiers" && (
          <section className="bg-[#16281A] py-12 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="eyebrow">Chantiers — En vrai</p>
              <h1 className="font-serif mt-3 text-[clamp(2rem,5vw,3rem)] font-bold leading-[1.05] tracking-[-0.5px] text-[#C9A24B]">Le travail, en vrai.</h1>

              <section aria-labelledby="chantiers-avant-apres" className="mt-10">
                <h2 id="chantiers-avant-apres" className="font-serif text-[1.6rem] font-bold leading-tight tracking-[-0.5px] text-[#C9A24B]">Avant / Après</h2>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
                  {[{ src: tonteAvant, tag: "AVANT", alt: "Pelouse avant la tonte, herbe haute" }, { src: tonteApres, tag: "APRÈS", alt: "Même pelouse après la tonte, sacs de déchets verts ramassés" }].map(x => (
                    <figure key={x.tag} className="relative overflow-hidden rounded-[20px] border border-[#2E7D32] bg-[#0F1A0F]">
                      <img src={x.src} alt={x.alt} loading="lazy" className="block aspect-[9/16] w-full object-cover" />
                      <figcaption className="absolute left-3 top-3 rounded-full bg-[rgba(15,26,15,0.82)] px-3 py-1.5 text-xs font-extrabold tracking-[0.12em] text-[#D9B64A]">{x.tag}</figcaption>
                    </figure>
                  ))}
                </div>
                <p className="mt-4 text-sm font-medium leading-6 text-[#C2B299]">Même jardin. Avant : herbe haute. Après : tondu, propre, déchets ramassés.</p>
              </section>

              {clipSections.map(sec => (
                <section key={sec.id} aria-labelledby={`chantiers-${sec.id}`} className="mt-10">
                  <h2 id={`chantiers-${sec.id}`} className="font-serif text-[1.6rem] font-bold leading-tight tracking-[-0.5px] text-[#C9A24B]">{sec.title}</h2>
                  <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {sec.clips.map(c => <RealVideo key={c.label} src={c.src} poster={c.poster} ariaLabel={c.aria} bottomLabel={c.label} />)}
                  </div>
                  <p className="mt-4 text-sm font-medium leading-6 text-[#C2B299]">{sec.text}</p>
                </section>
              ))}

              <section aria-labelledby="chantiers-photos" className="mt-10">
                <h2 id="chantiers-photos" className="font-serif text-[1.6rem] font-bold leading-tight tracking-[-0.5px] text-[#C9A24B]">Photos</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {photos.map(ph => (
                    <article key={ph.label} className="overflow-hidden rounded-[20px] border border-[#2E7D32] bg-[#0F1A0F]">
                      <img src={ph.src} alt={ph.alt} loading="lazy" className="block aspect-[4/5] w-full object-cover" />
                      <p className="px-5 py-4 font-medium text-[#C2B299]">{ph.label}</p>
                    </article>
                  ))}
                </div>
              </section>

              <button type="button" onClick={() => showPage("devis")} className="btn-gold mt-10 inline-flex items-center px-6 py-3.5 font-bold">Je veux le même résultat</button>
            </div>
          </section>
        )}

        {page === "avis" && (
          <section className="bg-[#0F1A0F] py-12 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="eyebrow">Avis</p>
              <h1 className="font-serif mt-3 text-[clamp(2rem,5vw,3rem)] font-bold leading-[1.05] tracking-[-0.5px] text-[#C9A24B]">Le client dit.</h1>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {avis.map(a => (
                  <figure key={a.who} className="rounded-[24px] border border-[#2E7D32] bg-[#1E3320] p-7 text-[#C2B299]">
                    <div className="flex gap-1 text-[#A8C9A0]" aria-label="5 étoiles sur 5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                    <blockquote className="font-serif mt-4 text-[1.45rem] font-bold leading-[1.15] tracking-[-0.5px] text-[#C9A24B]">{a.text}</blockquote>
                    <figcaption className="mt-4 text-sm font-medium text-[#C2B299]">— {a.who}</figcaption>
                  </figure>
                ))}
              </div>
              <button type="button" onClick={() => showPage("devis")} className="btn-gold mt-8 inline-flex items-center px-6 py-3.5 font-bold">Demander un devis</button>
            </div>
          </section>
        )}

        {page === "devis" && (
          <section className="bg-[#0F1A0F]">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:py-14 lg:px-8">
              <div><p className="eyebrow">Contact</p><h1 className="font-serif mt-3 text-[clamp(2.2rem,5vw,3.2rem)] font-bold leading-[1.02] tracking-[-0.5px] text-[#C9A24B]">Devis gratuit.</h1><p className="mt-4 font-medium leading-7 text-[#C2B299]">Dites-nous votre ville et votre besoin.</p><a href="tel:+33668607586" className="mt-6 flex items-center gap-3 font-bold text-[#C2B299]"><Phone className="h-5 w-5 text-[#A8C9A0]" /> {PHONE}</a><p className="mt-3 break-all text-sm font-medium text-[#C2B299] [overflow-wrap:anywhere]">{EMAIL}</p><p className="mt-3 text-sm font-medium text-[#C2B299]">SIRET : {SIRET}</p>
                <div className="mt-8 space-y-3">{faqs.map((f, i) => <div key={f.q} className="overflow-hidden border border-[#2E7D32] bg-[#1E3320]"><button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold text-[#C9A24B] sm:px-6"><span>{f.q}</span><ChevronDown className={`h-5 w-5 shrink-0 text-[#A8C9A0] transition-transform ${openFaq === i ? "rotate-180" : ""}`} /></button>{openFaq === i && <p className="border-t border-[#2E7D32] px-5 pb-6 pt-4 font-medium leading-7 text-[#C2B299] sm:px-6">{f.a}</p>}</div>)}</div>
              </div>
              <div className="rounded-[16px] border border-[#2E7D32] bg-[#1E3320] p-6 text-[#C2B299] sm:p-8">
                <h2 className="font-serif text-3xl font-bold tracking-[-0.5px] text-[#C9A24B]">Demander un devis</h2>
                <p className="mt-2 text-sm font-medium text-[#C2B299]">Service : <strong className="font-bold text-[#C9A24B]">{form.service}</strong></p>
                <form onSubmit={submitDevis} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div><label htmlFor="nom">Nom *</label><input id="nom" value={form.name} onChange={update("name")} placeholder="Votre nom" autoComplete="name" required /></div>
                  <div><label htmlFor="tel">Téléphone *</label><input id="tel" value={form.phone} onChange={update("phone")} placeholder="06 00 00 00 00" inputMode="tel" autoComplete="tel" required /></div>
                  <div><label htmlFor="ville">Ville</label><input id="ville" value={form.city} onChange={update("city")} placeholder="Ex. Pontoise" autoComplete="address-level2" /></div>
                  <div><label htmlFor="service">Service</label><select id="service" value={form.service} onChange={update("service")}>{[...services.map(s => s.title), ...offers.map(o => o.title), ...extraOffers.map(o => o.title)].filter((v, i, a) => a.indexOf(v) === i).map(t => <option key={t} value={t}>{t}</option>)}</select></div>
                  <div className="sm:col-span-2"><label htmlFor="message">Message</label><textarea id="message" rows={3} value={form.message} onChange={update("message")} placeholder="Haie, lierre, pelouse…" /></div>
                  <div className="sm:col-span-2"><button type="submit" disabled={saving} className="btn-gold flex w-full items-center justify-center gap-2 py-4 font-bold disabled:opacity-60">{saving ? "Enregistrement…" : "Envoyer"} <ArrowRight className="h-4 w-4" /></button>{formStatus && <p role="status" className="mt-4 border border-[#2E7D32] bg-[#0F1A0F] px-3 py-2.5 text-sm font-medium text-[#C2B299]">{formStatus.text}</p>}<a href={waDevisLink(form)} target="_blank" rel="noopener noreferrer" className="btn-outline mt-3 flex w-full items-center justify-center gap-2 py-3.5 text-center font-bold">Ou envoyer par WhatsApp</a>{apiAvailable === false && <p className="mt-3 text-center text-xs font-medium leading-5 text-[#C2B299]">Enregistrement en ligne indisponible — utilisez WhatsApp ou appelez le {PHONE}.</p>}</div>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-[#2E7D32] bg-[#0F1A0F] text-[#C2B299]"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-6 lg:px-8"><p className="font-serif text-2xl font-bold tracking-[-0.5px] text-[#C9A24B]">LMV <span className="text-[#C9A24B]">SOLUTION</span></p><a href="tel:+33668607586" className="font-bold text-[#C2B299] hover:text-[#C9A24B]">{PHONE}</a></div><div className="border-t border-[#2E7D32] py-5 text-center text-xs font-medium text-[#C2B299]">© {new Date().getFullYear()} LMV SOLUTION — Île-de-France &amp; Oise</div></footer>

      <ChatWidget />
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[rgba(0,0,0,0.35)] bg-[#0F1A0F] p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] sm:hidden"><a href="tel:+33668607586" className="flex min-h-[52px] items-center justify-center gap-2 rounded-full turf-btn py-3 text-sm font-bold text-[#FFF1C9] shadow-[0_10px_24px_rgba(0,0,0,0.45),inset_0_2px_0_rgba(201,162,75,0.22)] transition-transform active:scale-[0.96]"><Phone className="h-4 w-4 text-[#FFF1C9]" /> Appeler</a><button type="button" onClick={() => showPage("devis")} className="flex min-h-[52px] items-center justify-center rounded-full turf-btn py-3 text-sm font-bold text-[#FFF1C9] shadow-[0_10px_24px_rgba(0,0,0,0.45),inset_0_2px_0_rgba(201,162,75,0.22)] transition-transform active:scale-[0.96]">Devis</button></div>
      <div className="bottom-spacer sm:hidden" aria-hidden="true" />
    </div>
  );
}
