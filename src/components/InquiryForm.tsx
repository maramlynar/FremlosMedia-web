"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { track } from "@/lib/tracking";

// Inquiry form for the service pages (podcast, studio rental, video and
// photo production). It posts to the same /api/contact route as the
// homepage form, so every inquiry arrives in the same inbox.
//
// Buttons elsewhere on the page link to "#poptat-<option>" (for example
// "#poptat-pilot"). The form then preselects that option and scrolls into
// view, so choosing a package takes one click.

export type InquiryOption = {
  id: string;
  label: string;
  // Placeholder of the message field, a nudge on what to write.
  hint: string;
};

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  option: "",
  date: "",
  time: "",
  length: "hodiny",
  hours: "2",
  message: "",
  website: "",
};

// Start times every 15 minutes while the studio is open, 8:00 to 20:00. A
// select instead of the browser's time picker, which in Chrome offers minutes
// counted from the current time (12, 27, 42…).
const TIMES = Array.from({ length: 49 }, (_, index) => {
  const minutes = 8 * 60 + index * 15;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
});

// Studio rental: the studio is open 8:00–20:00. For a rental by the hour the
// form offers whole-hour slots that end by 20:00, for half a day a morning or
// an afternoon, and for a whole day no time at all.
const OPEN_FROM = 8;
const OPEN_TO = 20;
const RENTAL_HOURS = [2, 3, 4, 5, 6];
const HALF_DAYS = ["Dopoledne 8:00–12:00", "Odpoledne 13:00–17:00"];

function hourSlots(hours: number) {
  return Array.from({ length: OPEN_TO - hours - OPEN_FROM + 1 }, (_, index) => {
    const start = OPEN_FROM + index;
    return `${start}:00–${start + hours}:00`;
  });
}

function rentalWhen(length: string, hours: string, time: string) {
  if (length === "den") return "celý den (8 hodin)";
  if (length === "pulden") return ["půl dne", time].filter(Boolean).join(", ");
  return [`${hours} hod.`, time].filter(Boolean).join(", ");
}

// "2026-12-16" and "14:00" become "16. 12. 2026 14:00" in the inquiry e-mail.
function formatWhen(date: string, time: string) {
  const match = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const day = match ? `${Number(match[3])}. ${Number(match[2])}. ${match[1]}` : date;
  return [day, time].filter(Boolean).join(" ");
}

export function InquiryForm({
  options,
  formId,
  categoryPrefix,
  optionLabel = "Co chceš natočit",
  showTime = true,
  rental = false,
}: {
  options: InquiryOption[];
  // Name of the form in measurement (GA4, Meta) and the first part of the
  // e-mail subject, e.g. "Podcast: Pilot".
  formId: string;
  categoryPrefix: string;
  optionLabel?: string;
  // The start time matters for the studio, not for a shoot on location.
  showTime?: boolean;
  // Studio rental: length of the booking and a matching time slot.
  rental?: boolean;
}) {
  const [data, setData] = useState({ ...EMPTY, option: options[0].id });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const pick = (hash: string) => {
      const match = hash.match(/^#poptat-(.+)$/);
      const option = options.find((item) => item.id === match?.[1]);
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
    // A link from another page, e.g. /podcast#poptat-serie.
    pick(window.location.hash);
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
    };
  }, [options]);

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

    const option = options.find((item) => item.id === data.option) ?? options[0];
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: "",
          category: `${categoryPrefix}: ${option.label.replace(/\u00a0/g, " ")}`,
          budget: "",
          deadline: rental
            ? [formatWhen(data.date, ""), rentalWhen(data.length, data.hours, data.time)].filter(Boolean).join(", ")
            : formatWhen(data.date, data.time),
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
      if (!data.website) track("generate_lead", { form_id: formId, service: data.option });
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
      data-track-form={formId}
      id="poptavka"
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <p className="text-sm tracking-[0.18em] text-zinc-300 uppercase">Poptávkový formulář</p>
      <p className="mt-2 text-zinc-300">Vyplň pár řádků a&nbsp;ozveme se do&nbsp;24&nbsp;hodin.</p>

      <label className="mt-6">
        {optionLabel}
        <select onChange={setField("option")} value={data.option}>
          {options.map((item) => (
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

      {rental ? (
        <>
          <div className="form-row">
            <label>
              Na&nbsp;jak dlouho
              <select
                onChange={(event) => setData((prev) => ({ ...prev, length: event.target.value, time: "" }))}
                value={data.length}
              >
                <option value="hodiny">Na&nbsp;hodiny (800&nbsp;Kč / hod)</option>
                <option value="pulden">Půl dne, 4&nbsp;hodiny (2&nbsp;500&nbsp;Kč)</option>
                <option value="den">Celý den, 8&nbsp;hodin (3&nbsp;900&nbsp;Kč)</option>
              </select>
            </label>
            {data.length === "hodiny" ? (
              <label>
                Počet hodin
                <select
                  onChange={(event) => setData((prev) => ({ ...prev, hours: event.target.value, time: "" }))}
                  value={data.hours}
                >
                  {RENTAL_HOURS.map((hours) => (
                    <option key={hours} value={hours}>
                      {hours}&nbsp;{hours > 4 ? "hodin" : "hodiny"}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </div>
          <div className="form-row">
            <label>
              Den <span className="studio-form-optional">(nepovinné)</span>
              <input onChange={setField("date")} type="date" value={data.date} />
            </label>
            {data.length !== "den" ? (
              <label>
                Čas <span className="studio-form-optional">(nepovinné)</span>
                <select onChange={setField("time")} value={data.time}>
                  <option value="">Vyber čas</option>
                  {(data.length === "pulden" ? HALF_DAYS : hourSlots(Number(data.hours))).map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </div>
        </>
      ) : (
        <div className="form-row">
          <label>
            {showTime ? "Den" : "Termín"} <span className="studio-form-optional">(nepovinné)</span>
            <input onChange={setField("date")} type="date" value={data.date} />
          </label>
          {showTime ? (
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
          ) : null}
        </div>
      )}

      <label>
        Zpráva <span className="studio-form-optional">(nepovinné)</span>
        <textarea
          onChange={setField("message")}
          placeholder={options.find((item) => item.id === data.option)?.hint}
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
