import type { Metadata } from "next";
import { CONTACT_EMAIL, OWNERS } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "../LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Ochrana osobních údajů",
  description: "Jaké osobní údaje KUKIN zpracovává, proč, jak dlouho a jaká máš práva.",
  path: "/ochrana-osobnich-udaju",
});

const sections: LegalSection[] = [
  {
    title: "Kdo za údaje odpovídá",
    text: [
      "Správci údajů jsou:",
      ...OWNERS.map((owner) => `${owner.name}, IČO ${owner.ico}, sídlo ${owner.seat}.`),
      "Poptávky a měření webu spravujeme společně. Žádost vyřídí ten z nás, kdo ji přijme jako první, a dá vědět druhému. Únik dat řeší ten, kdo ho zjistí, a hned informuje druhého. Za informace na tomto webu odpovídáme oba a svá práva můžeš uplatnit u kteréhokoli z nás.",
      `Ve věci osobních údajů nám napiš na ${CONTACT_EMAIL}. Pověřence pro ochranu osobních údajů nemáme.`,
    ],
  },
  {
    title: "Když nám pošleš poptávku",
    text: [
      "Zpracováváme jméno, e-mail, obsah zprávy a to, co vyplníš navíc: firmu, telefon, rozpočet, termín a vybranou službu. Jméno, e-mail a zprávu potřebujeme, abychom mohli odpovědět. Ostatní údaje jsou nepovinné.",
      "Důvodem je jednání o smlouvě na tvou žádost (čl. 6 odst. 1 písm. b) GDPR). Pokud píšeš za firmu, je to náš oprávněný zájem poptávku vyřídit (písm. f)). Souhlas k tomu nepotřebujeme.",
      "Poptávky, ze kterých nevznikne zakázka, mažeme do 12 měsíců od poslední komunikace. Údaje k zakázkám a fakturám uchováváme po dobu, kterou vyžaduje zákon nebo ochrana našich právních nároků.",
    ],
  },
  {
    title: "Když procházíš web",
    list: [
      "Provoz a bezpečnost: hosting zpracovává technické údaje, například IP adresu. U formulářů ji krátce používáme k omezení spamu. Důvodem je oprávněný zájem na bezpečném webu (čl. 6 odst. 1 písm. f) GDPR).",
      "Analytika: Google Analytics spustíme jen s tvým souhlasem (písm. a)). Sledujeme návštěvy a kliknutí, abychom web zlepšili.",
      "Záznam pohybu po webu: Microsoft Clarity spustíme, jen když povolíš analytické i marketingové nástroje (písm. a)). Clarity může zaznamenat průběh návštěvy, obsah formulářů ale skrýváme. Microsoft je u Clarity samostatným správcem a získané údaje používá i pro vlastní účely včetně reklamy (Microsoft Advertising). Podrobnosti najdeš v {prohlášení Microsoftu o soukromí|https://www.microsoft.com/privacy/privacystatement}.",
      "Reklama: Google Ads a Meta Pixel spustíme jen s tvým souhlasem (písm. a)). Vyhodnocujeme reklamy a můžeme je zobrazit lidem, kteří na webu byli. Google a Meta mohou údaje využít k profilování pro reklamu. Za sběr údajů přes Meta Pixel a jejich předání odpovídáme společně se společností Meta Platforms Ireland. Co Meta s údaji dělá a jak u ní uplatnit svá práva, najdeš v jejích {zásadách ochrany soukromí|https://www.facebook.com/privacy/policy} a v {dodatku pro správce|https://www.facebook.com/legal/controller_addendum}. Jak údaje používá Google, popisují jeho {zásady ochrany soukromí|https://policies.google.com/privacy}.",
      "Evidence souhlasů: uložíme náhodný kód, tvou volbu, čas, jazyk a verzi cookie lišty, abychom mohli souhlas doložit (čl. 5 odst. 2 a čl. 7 odst. 1 GDPR). Důvodem je oprávněný zájem (čl. 6 odst. 1 písm. f) GDPR). Jméno, e-mail ani IP adresu do evidence neukládáme. Záznam mažeme po 4 letech: souhlas platí nejvýš 1 rok a další 3 roky záznam potřebujeme pro případ sporu.",
      "Videa z YouTube: přehrávač se načte až po kliknutí na video. Google pak získá technické údaje o tvém zařízení.",
    ],
  },
  {
    title: "Obchodní nabídky",
    text: [
      "Odesláním poptávky se nepřihlašuješ k odběru newsletteru. Nabídky e-mailem posíláme jen s předchozím souhlasem nebo stávajícím zákazníkům k podobným službám, pokud to zákon dovoluje. Odmítnout je můžeš hned při poskytnutí e-mailu i v každé zprávě.",
    ],
  },
  {
    title: "Komu údaje předáváme",
    list: [
      "Vercel: hosting webu.",
      "Upstash: databáze s evidencí souhlasů.",
      "Resend: odeslání poptávky z formuláře do našeho e-mailu.",
      "Cal.com: rezervace pronájmu studia (jméno, e-mail, telefon, termín a poznámka). Rezervace se po našem potvrzení zapíše do našeho kalendáře Google.",
      "WEDOS: naše e-mailová schránka.",
      "Google, Microsoft a Meta: jen nástroje, se kterými souhlasíš. Google také po spuštění videa z YouTube.",
      "Účetní, právníci a úřady, pokud je to potřeba.",
    ],
  },
  {
    title: "Předání mimo EU",
    text: [
      "Vercel, Upstash, Resend, Cal.com, Google, Microsoft a Meta mohou údaje zpracovávat i v USA. Předání se opírá o rozhodnutí Evropské komise o odpovídající ochraně (EU–US Data Privacy Framework), pokud je příjemce certifikovaný, jinak o standardní smluvní doložky. Kopii záruk ti na vyžádání poskytneme.",
    ],
  },
  {
    title: "Jaká máš práva",
    text: ["Můžeš kdykoli:"],
    list: [
      "požádat o přístup ke svým údajům a o jejich kopii,",
      "chtít údaje opravit, vymazat nebo omezit jejich zpracování,",
      "získat údaje, které nám poskytneš, v přenositelném formátu, pokud se zpracovávají automatizovaně na základě souhlasu nebo smlouvy,",
      "vznést námitku proti zpracování na základě oprávněného zájmu a kdykoli i proti přímému marketingu,",
      "odvolat souhlas přes Nastavení cookies v patičce. Dřívější zpracování tím zůstává zákonné.",
    ],
  },
  {
    title: "Jak to vyřešíme",
    text: [
      `Žádost pošli na ${CONTACT_EMAIL}. Odpovíme bez zbytečného odkladu, nejpozději do 1 měsíce. Ve složitých případech můžeme lhůtu prodloužit až o 2 měsíce a dáme ti vědět proč.`,
      "Stížnost můžeš podat u Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, uoou.gov.cz.",
      "Nerozhodujeme o tobě výhradně automatizovaně způsobem, který by pro tebe měl právní nebo podobně významné účinky.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      intro="Stručně a srozumitelně: jaké údaje potřebujeme, proč a co s nimi můžeš dělat. Účinné od 1. prosince 2026."
      sections={sections}
      title="Ochrana osobních údajů"
    />
  );
}
