"use client";

import { openConsentSettings } from "@/lib/consent";

export function ConsentSettingsButton() {
  return (
    <button className="btn-secondary btn-fx" onClick={openConsentSettings} type="button">
      Nastavení cookies
    </button>
  );
}
