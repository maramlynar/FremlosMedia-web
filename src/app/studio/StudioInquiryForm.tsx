"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { track } from "@/lib/tracking";

// Inquiry form for the studio page. It posts to the same /api/contact route
// as the homepage form, so studio inquiries arrive in the same inbox.
//
// Buttons elsewhere on the page link to "#poptat-<option>" (for example
// "#poptat-pilot"). The form then preselects that option and scrolls into
// view, so choosing a package takes one click.

export const STUDIO_OPTIONS = [
  { id: "pilot", label: "Podcast – Pilot (4 990 Kč)" },
  { id: "serie", label: "Podcast – Série (14 990 Kč / měsíc)" },
  { id: "dil", label: "Podcast – Jeden díl (9 990 Kč)" },
  { id: "pronajem", label: "Pronájem studia" },
  { id: "talking-head", label: "Talking head videa" },
  { id: "portrety", label: "Firemní portréty a medailonky" },
  { id: "foceni", label: "Kreativní a produktové focení" },
  { id: "jine", label: "Něco jiného" },
] as const;

type OptionId = (typeof STUDIO_OPTIONS)[number]["id"];

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  option: "pilot" as OptionId,
  date: "",
  time: "",
  message: "",
  website: "",
};

const MESSAGE_HINT: Record<OptionId, string> = {
  pilot: "O čem bude podcast, kolik lidí bude mluvit…",
  serie: "O čem bude podcast, kolik lidí bude mluvit, jak často chcete točit…",
  dil: "O čem bude díl, kolik lidí bude mluvit…",
  pronajem: "Co budete točit nebo fotit a na jak dlouho…",
  "talking-head": "Pro koho jsou videa a kolik jich potřebujete…",
  portrety: "Kolik lidí budeme fotit nebo natáčet…",
  foceni: "Co budeme fotit a kde fotky použijete…",
  jine: "Napiš, co máš v hlavě…",
};

// Start times every 15 minutes while the studio is open, 8:00 to 20:00. A
// select instead of the browser's time picker, which in Chrome offers minutes
// counted from the current time (12, 27, 42…).
const TIMES = Array.from({ length: 49 }, (_, index) => {
  const minutes = 8 * 60 + index * 15;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
});

// "2026-12-16" and "14:00" become "16. 12. 2026 14:00" in the inquiry e-mail.
function formatWhen(date: string, time: string) {
  const match = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const day = match ? `${Number(match[3])}. ${Number(match[2])}. ${match[1]}` : date;
  return [day, time].filter(Boolean).join(" ");
}

export function StudioInquiryForm() {
  const [data, setData] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const pick = (hash: string) => {
      const match = hash.match(/^#poptat-(.+)$/);
      const option = STUDIO_OPTIONS.find((item) => item.id === match?.[1]);
      if (!option) return false;
      setData((prev) => ({ ...prev, option: option.id }));
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      // Put the cursor in the first field once the page has scrolled there.
      window.setTimeout(() => formRef.current?.querySelector("input")?.focus({ preventScroll: true }), 900);
      return true;
    };
    // Clicks are caught directly, so pressing the same button twice still
    // scrolls to the form (the hash would not change the second time).
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href^="#poptat-"]');
      if (!link) return;
      const hash = link.getAttribute("href") ?? "";
      if (pick(hash)) {
        event.preventDefault();
        history.replaceState(null, "", hash);
      }
    };
    // A link from another page, e.g. /studio#poptat-pronajem.
    pick(window.location.hash);
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
    };
  }, []);

  const setField =
    (field: keyof typeof EMPTY) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setData((prev) => ({ ...prev, [field]: value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const option = STUDIO_OPTIONS.find((item) => item.id === data.option)!;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: "",
          category: `Studio: ${option.label.replace(/ /g, " ")}`,
          budget: "",
          deadline: formatWhen(data.date, data.time),
          message: data.message,
          website: data.website,
        }),
      });
      let payload: { ok?: boolean; message?: string } = {};
      try {
        payload = (await response.json()) as typeof payload;
      } catch {
        payload = {};
      }
      if (!response.ok || !payload.ok) {
        throw new Error("send failed");
      }
      // The API also says OK to bots caught by the hidden field.
      if (!data.website) track("generate_lead", { form_id: "studio", service: data.option });
      setStatus("success");
      setFeedback("Díky, poptávku máme. Ozveme se do 24 hodin.");
      setData({ ...EMPTY, option: data.option });
    } catch {
      setStatus("error");
      setFeedback("Odeslání se nepovedlo. Zkus to znovu, nebo nám zavolej či napiš na info@fremlosmedia.cz.");
    }
  };

  return (
    <form
      className="contact-form studio-form"
      data-clarity-mask="true"
      data-track-form="studio"
      id="poptavka"
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <p className="text-sm tracking-[0.18em] text-zinc-300 uppercase">Poptávkový formulář</p>
      <p className="mt-2 text-zinc-300">Vyplň pár řádků a&nbsp;ozveme se do&nbsp;24&nbsp;hodin.</p>

      <label className="mt-6">
        Co chceš natočit
        <select onChange={setField("option")} value={data.option}>
          {STUDIO_OPTIONS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Jméno
        <input autoComplete="name" onChange={setField("name")} required type="text" value={data.name} />
      </label>

      <div className="form-row">
        <label>
          E-mail
          <input
            autoComplete="email"
            onChange={setField("email")}
            required={!data.phone.trim()}
            type="email"
            value={data.email}
          />
        </label>
        <label>
          Telefon
          <input
            autoComplete="tel"
            onChange={setField("phone")}
            required={!data.email.trim()}
            type="tel"
            value={data.phone}
          />
        </label>
      </div>
      <p className="form-hint">Stačí e-mail nebo&nbsp;telefon, ať se&nbsp;ti můžeme ozvat.</p>

      <div className="form-row">
        <label>
          Den <span className="studio-form-optional">(nepovinné)</span>
          <input onChange={setField("date")} type="date" value={data.date} />
        </label>
        <label>
          Čas začátku <span className="studio-form-optional">(nepovinné)</span>
          <select onChange={setField("time")} value={data.time}>
            <option value="">Vyber čas</option>
            {TIMES.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Zpráva <span className="studio-form-optional">(nepovinné)</span>
        <textarea
          onChange={setField("message")}
          placeholder={MESSAGE_HINT[data.option]}
          rows={4}
          value={data.message}
        />
      </label>

      <input
        aria-hidden
        autoComplete="off"
        className="honeypot"
        onChange={setField("website")}
        tabIndex={-1}
        type="text"
        value={data.website}
      />

      {status === "success" || status === "error" ? (
        <p aria-live="polite" className={`form-feedback mt-5 ${status === "success" ? "is-success" : "is-error"}`}>
          {feedback}
        </p>
      ) : null}

      <button className="btn-primary btn-fx mt-5" disabled={status === "submitting"} type="submit">
        {status === "submitting" ? "Odesílám…" : "Odeslat poptávku"}
        <span aria-hidden>↗</span>
      </button>
      <p className="form-privacy">
        Údaje použijeme k&nbsp;vyřízení poptávky.{" "}
        <Link href="/ochrana-osobnich-udaju">Jak s&nbsp;nimi zacházíme</Link>
      </p>
    </form>
  );
}
