// Facts from veon/client.json (C-B001, C-B011…C-B015, C-B018). Prices and contacts verbatim.
export const phones = [
  { tel: "+380680266979", text: "+38 068 026 69 79" },
  { tel: "+380966492701", text: "+38 096 649 27 01" },
] as const;

export const email = "bud.ecosip@gmail.com";
export const facebook = "https://www.facebook.com/people/Eco-sip/100063681577689/";
export const address = "46001, Тернопіль, вул. Руська 9";
export const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("вул. Руська 9, Тернопіль, 46001");

export const nav = [
  { id: "sip", label: "Панелі" },
  { id: "beams", label: "Балки" },
  { id: "kits", label: "Домокомплекти" },
  { id: "assembly", label: "Монтаж" },
  { id: "contacts", label: "Контакти" },
] as const;

export interface Panel {
  id: string;
  total: number;
  osb: number;
  core: number;
  price: number;
  egger: boolean;
}

// SIP 2500×1250 мм; ціна за панель (одиниця — уточнити, K-001)
export const panels: Panel[] = [
  { id: "p120", total: 120, osb: 10, core: 100, price: 2350, egger: true },
  { id: "p160", total: 160, osb: 10, core: 140, price: 2550, egger: true },
  { id: "p220", total: 220, osb: 10, core: 200, price: 2850, egger: false },
  { id: "p124", total: 124, osb: 12, core: 100, price: 2600, egger: true },
  { id: "p164", total: 164, osb: 12, core: 140, price: 2800, egger: true },
  { id: "p224", total: 224, osb: 12, core: 200, price: 3100, egger: true },
];

export const beams = [
  { name: "БД20-25", h: 200, size: "2500×200×45 мм", pcs: 525, lm: 210 },
  { name: "БД25-25", h: 250, size: "2500×250×45 мм", pcs: 575, lm: 230 },
  { name: "БД30-25", h: 300, size: "2500×300×45 мм", pcs: 650, lm: 260 },
  { name: "БД40-25", h: 400, size: "2500×400×45 мм", pcs: 725, lm: 290 },
] as const;

export const rate = { min: 1050, max: 1250 } as const;

export const kits = [
  { id: "mk2", name: "MK2", area: 72, img: "kit-mk2" },
  { id: "mk1", name: "MK1", area: 88, img: "kit-mk1" },
  { id: "sm1", name: "SM1", area: 95, img: "kit-sm1" },
] as const;

/** 92400 → «92 400»; four-digit prices stay as the client writes them (2350). */
export const money = (n: number): string =>
  n < 10000 ? String(n) : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
