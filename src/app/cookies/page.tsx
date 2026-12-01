import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { cz, LegalPage, type LegalSection } from "../LegalPage";
import { ConsentSettingsButton } from "./ConsentSettingsButton";

export const metadata: Metadata = pageMetadata({
  title: "Cookies",
  description: "Jaké cookies web KUKIN používá, k čemu slouží, jak dlouho platí a jak změnit souhlas.",
  path: "/cookies",
});

const cookies = [
  ["kukin-consent", "KUKIN", "Nezbytné", "Uloží tvou volbu v prohlížeči (localStorage).", "12 měsíců po souhlasu, 6 měsíců po odmítnutí"],
  ["_ga, _ga_*", "Google Analytics", "Analytické", "Rozliší návštěvníky a návštěvy.", "až 2 roky"],
  ["_clck", "Microsoft Clarity", "Analytické i marketingové", "Rozliší návštěvníky.", "1 rok"],
  ["_clsk", "Microsoft Clarity", "Analytické i marketingové", "Spojí zobrazené stránky do jedné návštěvy.", "1 den"],
  ["_cltk", "Microsoft Clarity", "Analytické i marketingové", "Pomáhá rozlišit návštěvu (sessionStorage).", "do zavření karty"],
  ["CLID, MUID, SM, MR, ANONCHK", "Microsoft (cizí domény)", "Analytické i marketingové", "Clarity a Microsoft: rozlišení prohlížeče a technické příznaky. Nemusí se uložit všechny.", "určuje Microsoft"],
  ["_gcl_*", "Google Ads", "Marketingové", "Přiřadí poptávku k reklamě.", "90 dní"],
  ["_fbp, _fbc", "Meta", "Marketingové", "Měří a cílí reklamy na Facebooku a Instagramu.", "90 dní"],
  ["lastExternalReferrer, lastExternalReferrerTime", "Meta", "Marketingové", "Uloží, odkud a kdy návštěvník přišel (localStorage).", "do smazání nebo odvolání souhlasu"],
];

const sections: LegalSection[] = [
  {
    title: "Kdy se co načte",
    text: [
      "Nezbytné uložení tvé volby souhlas nevyžaduje. Kopii bez jména, e-mailu a IP adresy si ukládáme do evidence souhlasů. Analytické a marketingové nástroje se načtou až po souhlasu s daným účelem a jeho uložení do naší evidence. Microsoft Clarity potřebuje oba souhlasy. Některé nástroje z tabulky nemusí být právě zapnuté. Když je odmítneš, web bude fungovat stejně.",
      "Google, Microsoft a Meta mohou po souhlasu používat i cookies na vlastních doménách. Tabulka vychází z dostupných informací o těchto službách. Skutečná platnost se může lišit podle prohlížeče a změn na jejich straně.",
    ],
  },
  {
    title: "Videa z YouTube",
    text: [
      "Před kliknutím se k YouTube nepřipojíš. Po spuštění videa v režimu youtube-nocookie.com získá Google technické údaje, například IP adresu, a může ukládat data v tvém prohlížeči.",
    ],
  },
  {
    title: "Jak souhlas změnit",
    text: [
      "Použij tlačítko výše nebo Nastavení cookies v patičce. Po odvolání souhlasu stránku znovu načteme bez daných nástrojů a smažeme jejich cookies uložené na naší doméně. Cookies na cizích doménách můžeš smazat v nastavení prohlížeče.",
      "Kdo údaje spravuje, komu je předáváme a jaká máš práva, najdeš na stránce Ochrana osobních údajů v patičce.",
    ],
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      intro="Cookies a podobná úložiště jsou malá data uložená v prohlížeči. Tady najdeš, která používáme a proč."
      sections={sections}
      title="Cookies"
    >
      <ConsentSettingsButton />
      <div className="legal-table">
        <table>
          <thead>
            <tr>
              <th>Název</th>
              <th>Služba</th>
              <th>Typ</th>
              <th>K&nbsp;čemu slouží</th>
              <th>Platnost</th>
            </tr>
          </thead>
          <tbody>
            {cookies.map((row) => (
              <tr key={row[0]}>
                {row.map((cell) => (
                  <td key={cell}>{cz(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </LegalPage>
  );
}
