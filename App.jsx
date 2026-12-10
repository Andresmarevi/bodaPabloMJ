import { useEffect, useRef, useState } from "react";
import { CONFIG as C, T } from "./content";

const NAV = ["when", "how", "schedule", "rsvp", "stay", "faq", "gallery", "gifts"];
const enc = encodeURIComponent;
const gmaps = (a) => `https://www.google.com/maps/search/?api=1&query=${enc(a)}`;
const waze = (a) => `https://waze.com/ul?q=${enc(a)}&navigate=yes`;
const Icon = ({ name, size = 18 }) => {
  const paths = {
    arrow: <><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    music: <><path d="M9 18V5l10-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
};

/* Cuenta atrás hasta C.date */
function useCountdown() {
  const calc = () => C.date ? Math.max(0, new Date(C.date) - new Date()) : null;
  const [ms, setMs] = useState(calc);
  useEffect(() => { const i = setInterval(() => setMs(calc()), 1000); return () => clearInterval(i); }, []);
  return ms === null ? null : { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
}

const Section = ({ id, title, children, tone = "" }) => (
  <section id={id} className={`scroll-mt-16 px-5 py-20 sm:py-28 ${tone}`}>
    <div className="mx-auto max-w-5xl">
      <div className="section-heading">
        <span className="section-line" />
        <h2 className="font-display text-4xl font-light sm:text-5xl">{title}</h2>
        <span className="section-line" />
      </div>
      {children}
    </div>
  </section>
);
const Btn = ({ href, onClick, children, solid }) => {
  const cls = `inline-flex items-center gap-2 justify-center rounded-full px-6 py-3 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-blue ${solid ? "bg-midnight text-ivory hover:-translate-y-0.5 hover:bg-dusty-blue hover:text-midnight" : "border border-midnight/20 bg-transparent hover:-translate-y-0.5 hover:border-dusty-blue hover:text-dusty-blue"}`;
  return href ? <a href={href} target="_blank" rel="noreferrer" className={cls}>{children}<Icon name="arrow" size={16} /></a> : <button type="button" onClick={onClick} className={cls}>{children}</button>;
};
const input = "w-full rounded-lg border border-midnight/20 bg-ivory px-4 py-3 text-base focus:border-dusty-blue focus:outline-2 focus:outline-dusty-blue/30";
const goToSection = (id) => (event) => {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function App() {
  const [lang, setLang] = useState("es");
  const [open, setOpen] = useState(false);
  const t = T[lang];
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const names = C.names.join(" & ");

  return (
    <>
      {/* ── NAVEGACIÓN + selector de idioma ── */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-midnight/10 bg-ivory/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
          <a href="#top" onClick={goToSection("top")} className="font-display text-lg tracking-wide">{C.names.map((n) => n.trim().split(/\s+/).map((part) => part[0]).join("")).join(" & ")}<span className="text-butter">.</span></a>
          <ul className="hidden gap-6 text-sm lg:flex">
            {NAV.map((k) => <li key={k}><a href={`#${k}`} onClick={goToSection(k)} className="hover:underline decoration-dusty-blue underline-offset-4">{t.nav[k]}</a></li>)}
          </ul>
          <div className="flex items-center gap-3">
            <div className="flex rounded-full border border-midnight/20 text-sm" role="group" aria-label="Language">
              {["es", "en"].map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                  className={`px-3 py-1 rounded-full ${lang === l ? "bg-midnight text-ivory" : ""}`}>{l.toUpperCase()}</button>
              ))}
            </div>
            <button className="lg:hidden rounded-full p-2 hover:bg-midnight/5" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button>
          </div>
        </nav>
        {open && (
          <ul className="lg:hidden grid gap-1 border-t border-midnight/10 bg-ivory px-5 py-3">
            {NAV.map((k) => <li key={k}><a href={`#${k}`} onClick={(event) => { setOpen(false); goToSection(k)(event); }} className="block py-2">{t.nav[k]}</a></li>)}
          </ul>
        )}
      </header>

      <main id="top">
        <Hero t={t} names={names} />
        <When t={t} />
        <How t={t} />
        <Schedule t={t} />
        <Rsvp t={t} />
        <Stay t={t} />
        <Faq t={t} />
        <Gallery t={t} />
        <Gifts t={t} />
      </main>
      <footer className="py-12 text-center font-display text-xl">{t.footer}{names}</footer>
      <Music />
    </>
  );
}

/* ── HERO ── */
function Hero({ t, names }) {
  const cd = useCountdown();
  return (
    <section className="relative flex min-h-screen items-center justify-center px-5 pt-14 text-center text-white">
      {C.photos[0] ? <img src={C.photos[0]} alt="" className="absolute inset-0 h-full w-full object-cover" /> : <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#8d9fb5,#1d2b48_65%)]" />}
      <div className="absolute inset-0 bg-midnight/55" />
      <div className="relative">
        <p className="eyebrow mb-5 text-white/80">{t.hero.kicker}</p>
        <h1 className="font-display text-6xl font-light italic leading-none tracking-tight sm:text-8xl">{names}</h1>
        <p className="mt-6 text-lg tracking-wide text-white/90 sm:text-xl">{t.hero.dateText}</p>
        {cd && <div className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-2 sm:gap-3">
          {["d", "h", "m", "s"].map((k) => (
            <div key={k} className="rounded-xl border border-white/30 bg-white/10 py-4 backdrop-blur-sm">
              <div className="font-display text-3xl sm:text-4xl tabular-nums">{String(cd[k]).padStart(2, "0")}</div>
              <div className="text-xs opacity-80">{t.hero[k]}</div>
            </div>
          ))}
        </div>}
        <a href="#rsvp" onClick={goToSection("rsvp")} className="mt-10 inline-flex items-center gap-2 rounded-full bg-butter px-8 py-3 font-medium text-midnight shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:bg-ivory">{t.hero.cta}<Icon name="arrow" size={17} /></a>
      </div>
    </section>
  );
}

/* ── CUÁNDO Y DÓNDE ── */
function When({ t }) {
  const cards = [[t.when.ceremony, C.ceremony, t.when.time], [t.when.banquet, C.banquet, t.when.time2]];
  return (
    <Section id="when" title={t.when.title}>
      <p className="mb-8 text-center text-lg text-midnight">{t.when.date}</p>
      <div className="grid gap-6 sm:grid-cols-2">
        {cards.map(([label, v, time]) => (
          <article key={label} className="card group rounded-2xl bg-champagne/20 p-7 sm:p-9">
            <div className="mb-6 flex items-center justify-between"><span className="eyebrow text-midnight">{label}</span><Icon name="pin" size={20} /></div>
            {time && <p className="font-display text-3xl">{time}</p>}
            <p className={`${time ? "mt-4" : "mt-2"} font-medium`}>{v.name || t.when.pending}</p>
            <p className="text-midnight/60">{v.address || C.location}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ── CÓMO LLEGAR ── */
function How({ t }) {
  return (
    <Section id="how" title={t.how.title} tone="bg-dusty-blue/30">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="card rounded-2xl bg-ivory p-7"><span className="eyebrow text-midnight">01</span><h3 className="mt-4 font-display text-2xl">{t.how.car}</h3><p className="mt-2 text-midnight/70">{t.how.carText}</p></div>
        <div className="card rounded-2xl bg-ivory p-7"><span className="eyebrow text-midnight">02</span><h3 className="mt-4 font-display text-2xl">{t.how.bus}</h3><p className="mt-2 text-midnight/70">{t.how.busText}</p></div>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {C.banquet.address && <><Btn solid href={gmaps(C.banquet.address)}>{t.how.gmaps}</Btn><Btn href={waze(C.banquet.address)}>{t.how.waze}</Btn></>}
      </div>
    </Section>
  );
}

/* ── PROGRAMA (timeline) ── */
function Schedule({ t }) {
  return (
    <Section id="schedule" title={t.schedule.title}>
      {t.schedule.items.length ? <ol className="relative mx-auto max-w-xl border-l border-dusty-blue/50 pl-8">
        {t.schedule.items.map((i) => (
          <li key={i.t} className="relative mb-10 last:mb-0">
            <span className="absolute -left-[38px] top-1 h-3 w-3 rounded-full border-4 border-ivory bg-butter ring-1 ring-soft-gold/50" />
            <p className="eyebrow text-midnight">{i.t}</p>
            <h3 className="font-display text-2xl">{i.n}</h3>
            <p className="text-midnight/70">{i.d}</p>
          </li>
        ))}
      </ol> : <p className="text-center text-midnight/60">{t.schedule.pending}</p>}
    </Section>
  );
}

/* ── RSVP (por unidad familiar) ── */
const emptyGuest = { name: "", role: "none", roleDetails: "", kidsMenu: false, allergyStatus: "none", diet: "" };
const relationOptions = [
  ["none", "roleNone"],
  ["partner", "rolePartner"],
  ["child", "roleChild"],
  ["other", "roleOther"],
];
const busReturnOptions = [
  ["22:00", "busReturn22"],
  ["00:00", "busReturn00"],
];
function Rsvp({ t }) {
  const r = t.rsvp;
  const [f, setF] = useState({ contact: "", email: "", attending: "yes", busOut: false, busBack: false, busBackTime: "", msg: "", songs: "" });
  const [guests, setGuests] = useState([{ ...emptyGuest }]);
  const [status, setStatus] = useState("idle");
  const upd = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const updG = (i, k, v) => setGuests((g) => g.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const updBusBack = (time) => setF((p) => ({ ...p, busBack: Boolean(time), busBackTime: time }));

  const submit = async (e) => {
    e.preventDefault();
    if (!f.contact.trim() || !f.email.trim()) return setStatus("required");
    if (C.formEndpoint.includes("XXXXXXXX")) return setStatus("err");
    setStatus("sending");
    const payload = {
      ...f, attendees: guests.length, guests,
      guests_text: guests.map((g, i) => `${i + 1}. ${g.name} (${g.role === "other" ? g.roleDetails || r.roleOther : r[g.role === "none" ? "roleNone" : g.role === "partner" ? "rolePartner" : "roleChild"]}) – ${r.kidsMenu}: ${g.kidsMenu ? r.kidsMenuYes : r.kidsMenuNo}; ${r.diet}: ${g.allergyStatus === "none" ? r.noAllergies : g.diet || "-"}`).join("\n"),
      ...(C.web3formsKey && { access_key: C.web3formsKey, subject: "Nuevo RSVP" }),
    };
    try {
      const res = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
      const result = await res.json().catch(() => null);
      setStatus(res.ok && result?.success !== false ? "ok" : "err");
    } catch { setStatus("err"); }
  };

  return (
    <Section id="rsvp" title={r.title} tone="bg-midnight text-ivory">
      {status === "ok" ? <p className="text-center font-display text-2xl">{r.ok}</p> : (
        <>
          <p className="mx-auto mb-10 max-w-2xl text-center text-ivory/75">
            {r.intro}{C.rsvpDeadline ? ` ${C.rsvpDeadline}` : ""}
          </p>
          <form onSubmit={submit} className="rsvp-form mx-auto grid max-w-2xl gap-6 text-midnight">
          <label className="field-label">{r.contact}<input required className={input} placeholder={r.contact} value={f.contact} onChange={(e) => upd("contact", e.target.value)} /></label>
          <label className="field-label">{r.email}<input required type="email" className={input} placeholder={r.email} value={f.email} onChange={(e) => upd("email", e.target.value)} /></label>
          <fieldset className="grid gap-2 text-ivory">
            <legend className="mb-2">{r.attending}</legend>
            <div className="choice-grid">
              {["yes", "no"].map((v) => (
                <label key={v} className={`choice-card min-h-16 px-4 py-4 text-base ${f.attending === v ? "is-selected" : ""}`}>
                  <input type="radio" name="att" checked={f.attending === v} onChange={() => upd("attending", v)} />
                  <span>{r[v]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {f.attending === "yes" && (<>
            <div className="grid gap-4">
              <h3 className="font-display text-2xl text-ivory">{r.guests} ({guests.length})</h3>
              {guests.map((g, i) => (
                <div key={i} className="guest-card grid gap-4 rounded-2xl bg-ivory p-5">
                  <div className="flex items-center justify-between"><span className="font-display text-xl">{r.guest} {i + 1}</span>
                    {i > 0 && <button type="button" className="underline" onClick={() => setGuests(guests.filter((_, j) => j !== i))}>{r.remove}</button>}</div>
                  <label className="field-label">{r.name}<input required={i === 0} className={input} placeholder={r.name} value={g.name} onChange={(e) => updG(i, "name", e.target.value)} /></label>
                  <fieldset className="grid gap-2">
                    <legend className="field-label">{r.role}</legend>
                    <div className="choice-grid">
                      {relationOptions.map(([value, label]) => (
                        <label key={value} className={`choice-card ${g.role === value ? "is-selected" : ""}`}>
                          <input type="radio" name={`role-${i}`} value={value} checked={g.role === value} onChange={(e) => setGuests((current) => current.map((guest, j) => j === i ? { ...guest, role: e.target.value, roleDetails: e.target.value === "other" ? guest.roleDetails : "" } : guest))} />
                          <span>{r[label]}</span>
                        </label>
                      ))}
                    </div>
                    {g.role === "other" && <input required className={input} placeholder={r.roleDetails} value={g.roleDetails} onChange={(e) => updG(i, "roleDetails", e.target.value)} />}
                  </fieldset>
                  <fieldset className="grid gap-2">
                    <legend className="field-label">{r.kidsMenu}</legend>
                    <div className="choice-grid choice-grid--small">
                      <label className={`choice-card ${!g.kidsMenu ? "is-selected" : ""}`}>
                        <input type="radio" name={`kids-menu-${i}`} checked={!g.kidsMenu} onChange={() => updG(i, "kidsMenu", false)} />
                        <span>{r.kidsMenuNo}</span>
                      </label>
                      <label className={`choice-card ${g.kidsMenu ? "is-selected" : ""}`}>
                        <input type="radio" name={`kids-menu-${i}`} checked={g.kidsMenu} onChange={() => updG(i, "kidsMenu", true)} />
                        <span>{r.kidsMenuYes}</span>
                      </label>
                    </div>
                  </fieldset>
                  <fieldset className="grid gap-2">
                    <legend className="field-label">{r.diet}</legend>
                    <div className="choice-grid choice-grid--small">
                      <label className={`choice-card ${g.allergyStatus === "none" ? "is-selected" : ""}`}>
                        <input type="radio" name={`allergy-${i}`} checked={g.allergyStatus === "none"} onChange={() => setGuests((current) => current.map((guest, j) => j === i ? { ...guest, allergyStatus: "none", diet: "" } : guest))} />
                        <span>{r.noAllergies}</span>
                      </label>
                      <label className={`choice-card ${g.allergyStatus === "yes" ? "is-selected" : ""}`}>
                        <input type="radio" name={`allergy-${i}`} checked={g.allergyStatus === "yes"} onChange={() => updG(i, "allergyStatus", "yes")} />
                        <span>{r.hasAllergies}</span>
                      </label>
                    </div>
                    {g.allergyStatus === "yes" && <input required className={input} placeholder={r.dietDetails} value={g.diet} onChange={(e) => updG(i, "diet", e.target.value)} />}
                  </fieldset>
                </div>
              ))}
              <button type="button" onClick={() => setGuests([...guests, { ...emptyGuest }])} className="rounded-full border border-ivory/40 py-3 text-ivory hover:bg-ivory/10">+ {r.add}</button>
            </div>
            <fieldset className="grid gap-2 text-ivory">
              <legend className="mb-2">{r.bus}</legend>
              <div className="grid grid-cols-2 gap-3">
                <label className={`choice-card min-h-16 px-4 py-4 text-base ${f.busOut ? "is-selected" : ""}`}>
                  <input type="checkbox" checked={f.busOut} onChange={(e) => upd("busOut", e.target.checked)} />
                  <span>{r.busOut}</span>
                </label>
                <label className={`choice-card min-h-16 px-4 py-4 text-base ${!f.busBack ? "is-selected" : ""}`}>
                  <input type="radio" name="bus-return" checked={!f.busBack} onChange={() => updBusBack("")} />
                  <span>{r.busReturnNone}</span>
                </label>
                {busReturnOptions.map(([time, label]) => (
                  <label key={time} className={`choice-card min-h-16 px-4 py-4 text-base ${f.busBackTime === time ? "is-selected" : ""}`}>
                    <input type="radio" name="bus-return" value={time} checked={f.busBackTime === time} onChange={() => updBusBack(time)} />
                    <span>{r[label]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>)}
          <label className="field-label">{r.msg}<textarea rows={3} className={input} placeholder={r.msg} value={f.msg} onChange={(e) => upd("msg", e.target.value)} /></label>
          <label className="field-label">{r.songs}<textarea rows={2} className={input} placeholder={r.songsPlaceholder} value={f.songs} onChange={(e) => upd("songs", e.target.value)} /></label>
          <button disabled={status === "sending"} className="rounded-full bg-butter py-3 font-medium text-midnight hover:bg-soft-gold disabled:opacity-60">{status === "sending" ? r.sending : r.send}</button>
          {(status === "err" || status === "required") && <p role="alert" className="text-center text-butter">{status === "err" ? r.err : r.required}</p>}
          </form>
        </>
      )}
    </Section>
  );
}

/* ── ALOJAMIENTOS ── */
function Stay({ t }) {
  return (
    <Section id="stay" title={t.stay.title}>
      {C.hotels.length ? <div className="grid gap-6 sm:grid-cols-2">
        {C.hotels.map((h) => (
          <article key={h.name} className="card flex flex-col rounded-2xl border border-midnight/10 bg-champagne/20 p-6">
            <h3 className="font-display text-2xl">{h.name}</h3>
            <p className="mt-2 text-midnight/70">{h.dist} {t.stay.dist}</p>
            <p className="text-midnight">{h.price}</p>
            <a href={h.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 font-medium underline underline-offset-4 decoration-dusty-blue">{t.stay.visit}<Icon name="arrow" size={15} /></a>
          </article>
        ))}
      </div> : <p className="text-center text-midnight/60">{t.stay.pending}</p>}
    </Section>
  );
}

/* ── FAQ (acordeón nativo, accesible) ── */
function Faq({ t }) {
  return (
    <Section id="faq" title={t.faq.title} tone="bg-champagne/25">
      <div className="mx-auto max-w-2xl divide-y divide-midnight/15 border-y border-midnight/15">
        {t.faq.items.map((i) => (
          <details key={i.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl">
              {i.q}<span className="text-2xl transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-midnight/75">{i.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/* ── GALERÍA ── */
function Gallery({ t }) {
  return (
    <Section id="gallery" title={t.gallery.title}>
      {C.photos.length ? <div className="columns-2 gap-3 sm:columns-3 [&>img]:mb-3">
        {C.photos.map((src, i) => <img key={src} src={src} alt={`${C.names.join(" y ")} - ${t.gallery.title} ${i + 1}`} loading="lazy" className={`gallery-image w-full object-cover ${i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"}`} />)}
      </div> : <p className="text-center text-midnight/60">{t.gallery.pending}</p>}
    </Section>
  );
}

/* ── REGALOS ── */
function Gifts({ t }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(C.iban.replace(/\s/g, "")); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} };
  return (
    <Section id="gifts" title={t.gifts.title}>
      <div className="mx-auto max-w-xl text-center">
        <p className="text-lg text-midnight/80">{t.gifts.text}</p>
        {(C.iban || C.bizum || C.giftListUrl) ? <div className="mt-8 rounded-2xl bg-champagne/20 p-6">
          <p className="font-mono text-sm sm:text-base break-all">{C.iban}</p>
          <p className="mt-1 text-sm text-midnight/60">Bizum: {C.bizum}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Btn solid onClick={copy}>{copied ? t.gifts.copied : t.gifts.copy}</Btn>
            {C.giftListUrl && <Btn href={C.giftListUrl}>{t.gifts.list}</Btn>}
          </div></div> : <p className="mt-8 text-midnight/60">{t.gifts.pending}</p>}
      </div>
    </Section>
  );
}

/* ── MÚSICA ── */
function Music() {
  const a = useRef(null);
  const playing = useRef(false);
  const [on, setOn] = useState(false);
  const [error, setError] = useState(false);
  const musicSrc = `${import.meta.env.BASE_URL}${encodeURIComponent(C.music).replace(/%2F/g, "/")}`;
  useEffect(() => {
    const el = a.current;
    if (!el) return;
    let active = true;
    const removeInteractionListeners = () => {
      window.removeEventListener("click", startOnInteraction);
      window.removeEventListener("keydown", startOnInteraction);
    };
    const startAudio = async () => {
      if (!active || playing.current) return;
      try {
        await el.play();
        if (!active) return;
        playing.current = true;
        setOn(true);
        removeInteractionListeners();
      } catch {
        // El navegador puede requerir una interacción explícita antes de permitir audio.
      }
    };
    const startOnInteraction = () => startAudio();
    window.addEventListener("click", startOnInteraction);
    window.addEventListener("keydown", startOnInteraction);
    startAudio();
    return () => {
      active = false;
      removeInteractionListeners();
    };
  }, []);
  const toggle = async () => {
    const el = a.current;
    if (!el) return;
    if (on) {
      el.pause();
      playing.current = false;
      setOn(false);
      return;
    }
    try {
      setError(false);
      await el.play();
      playing.current = true;
      setOn(true);
    } catch {
      playing.current = false;
      setError(true);
      setOn(false);
    }
  };
  return (
    <>
      <audio ref={a} autoPlay loop preload="auto" src={musicSrc} onError={() => { setError(true); setOn(false); }} />
      <button onClick={toggle} aria-label={error ? "Music unavailable" : on ? "Pause music" : "Play music"} aria-pressed={on}
        className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-midnight text-ivory shadow-lg transition hover:-translate-y-0.5 hover:bg-dusty-blue hover:text-midnight">{on ? "❚❚" : <Icon name="music" />}</button>
      {error && <p role="status" className="fixed bottom-[4.5rem] right-5 z-40 max-w-[14rem] rounded-lg bg-midnight px-3 py-2 text-right text-xs text-ivory shadow-lg">No se ha podido cargar la música. Comprueba que el archivo esté en la carpeta <strong>public</strong>.</p>}
    </>
  );
}
