const constructionImages = [
  "photo-1503387762-592deb58ef4e", "photo-1541888946425-d81bb19240f5",
  "photo-1581094794329-c8112a89af12", "photo-1532187863486-abf9dbad1b69",
  "photo-1565043666747-69f6646db940", "photo-1582719471384-894fbb16e074",
  "photo-1504307651254-35680f356dfd", "photo-1572981779307-38b8cabb2407",
  "photo-1581092160607-ee22621dd758", "photo-1590381105924-c72589b9ef3f",
  "photo-1581091226825-a6a2a5aee158", "photo-1586864387789-628af9feed72",
  "photo-1578575437130-527eed3abbec", "photo-1586528116311-ad8dd3c8310d",
  "photo-1537462715879-360eeb61a0ad", "photo-1595078475328-1ab05d0a6a0e",
  "photo-1504917595217-d4dc5ebe6122", "photo-1531058020387-3be344556be6",
  "photo-1556761175-b413da4baf72", "photo-1573496359142-b8d87734a5a2",
  "photo-1578328819058-b69f3a3b0f6b", "photo-1582719471384-894fbb16e074",
  "photo-1599707254554-027aeb4deacd", "photo-1600566753086-00f18fb6b3ea",
  "photo-1600607687920-4e2a09cf159d", "photo-1621905252507-b35492cc74b4",
  "photo-1628744448840-55bdb2497bd4", "photo-1486406146926-c627a92ad1ab",
  "photo-1635321593217-40050ad13c74", "photo-1632759145351-1d592919f522",
];

const namedImages = {
  "hero-facility": 0, "about-company": 1, "ceo-portrait": 2,
  "industrial-valves": 4, "process-valve": 7, "pipe-valve-installation": 11,
  "steel-pipes": 12, "stainless-steel-pipes": 13, "pipe-storage": 15,
  "industrial-flanges": 16, "pipe-flange": 23, "flange-stock": 24,
  "pipe-fittings": 11, "steel-couplings": 25, "pipe-elbows": 26,
  "centrifugal-pump": 2, "process-pump": 8, "pump-room": 9,
  "positive-displacement-pump": 6, "dosing-pump": 7, "industrial-pump-skid": 10,
  "rotary-screw-compressor": 5, "air-compressor": 11, "compressor-room": 12,
  "vacuum-pump": 13, "industrial-vacuum-system": 14, "vacuum-equipment": 15,
  "industrial-gearbox": 16, "gear-reducer": 17, "gearbox-installation": 18,
  "industrial-electric-motor": 10, "electric-motor": 11, "motor-drive-system": 12,
  "industrial-bearings": 20, "bearing-stock": 21, "shaft-bearing": 22,
  "industrial-drive-belts": 23, "timing-belt": 24, "belt-drive-system": 25,
  "shaft-coupling": 26, "flexible-coupling": 27, "motor-coupling": 28,
  "steel-sheet-stock": 11, "hot-rolled-steel": 12, "cold-rolled-steel": 13,
  "aluminum-extrusions": 14, "aluminum-profiles": 15, "aluminum-stock": 16,
  "titanium-tubing": 17, "titanium-metal": 18, "specialty-metal-tubes": 19,
  "copper-bars": 20, "copper-anodes": 21, "copper-stock": 22,
  "concrete-batch-materials": 0, "epoxy-cartridge": 2, "epoxy-application": 9,
  "concrete-repair": 7, "cement-floor-hardener": 11, "industrial-floor": 23,
  "floor-finishing": 6, "concrete-densifier": 8, "polished-concrete": 24,
  "floor-sealer": 22, "resin-floor-coating": 25, "epoxy-floor-application": 26,
  "industrial-resin-floor": 23, "repair-mortar-bags": 1, "micro-concrete-repair": 7,
  "mortar-application": 9, "waterproofing-coating": 22, "waterproofing-membrane": 24,
  "waterproofing-injection": 25, "joint-sealant-cartridge": 2, "expansion-joint": 23,
  "joint-filler": 24, "concrete-protective-coating": 25, "curing-compound": 22,
  "chemical-resistant-coating": 26,
  "industrial-electrical-equipment": 28, "substation-equipment": 29, "industrial-compressor": 30,
  "cold-room-equipment": 31, "industrial-refrigeration": 32, "cold-storage-racking": 33,
  "pharmaceutical-equipment": 34, "medical-equipment": 35, "textile-machinery": 36,
  "sustainable-construction-materials": 37, "green-building-materials": 38, "eco-construction": 39,
  "44": 11, "warehouse-dispatch": 11,
  "concrete-mix": 1, "concrete-testing": 8, "precast-concrete": 6,
  "team-site-visit": 2, "site-measurement": 6, "technical-consultation": 9,
  "lab-sample-review": 3, "expo-event": 17, "expo-booth": 18,
  "expo-team": 19, "product-display": 7, "waterproofing-application": 22,
  "surface-preparation": 23, "waterproofing-detail": 24, "application-inspection": 25,
};

const imageForSeed = (seed) => {
  const value = String(seed || "");
  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("/uploads/") ||
    value.startsWith("/assets/") ||
    value.startsWith("data:")
  ) {
    return value;
  }
  const lower = value.toLowerCase();
  if (lower in namedImages) return constructionImages[namedImages[lower]];

  const number = Number.parseInt(lower, 10);
  if (!Number.isNaN(number)) return constructionImages[Math.abs(number - 1) % constructionImages.length];

  let hash = 0;
  for (const character of lower) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  return constructionImages[hash % constructionImages.length];
};

export const photo = (seed, w = 800, h = 600) => {
  const resolved = imageForSeed(seed);
  if (
    resolved.startsWith("http://") ||
    resolved.startsWith("https://") ||
    resolved.startsWith("/uploads/") ||
    resolved.startsWith("/assets/") ||
    resolved.startsWith("data:")
  ) {
    return resolved;
  }
  return `https://images.unsplash.com/${resolved}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
};
