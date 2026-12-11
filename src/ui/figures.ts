/**
 * Dessins originaux (SVG) quand aucun emoji ne convient ou n'existe sur les vieux PC.
 * Dans le JSON du contenu : "emoji": "svg:molino". Utilisés par les cartes, l'association mot / image et le combat.
 */
const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${body}</svg>`;

const SAILS = (cx: number, cy: number, len: number, w: number) =>
  [45, 135, 225, 315]
    .map(a => `<g transform="rotate(${a} ${cx} ${cy})"><rect x="${cx - w / 2}" y="${cy - len}" width="${w}" height="${len - 3}" fill="#f6ecd2" stroke="#3b2a1a" stroke-width="2"/><path d="M${cx} ${cy - len + 2}V${cy - 4}M${cx - w / 2} ${cy - len / 2}H${cx + w / 2}" stroke="#3b2a1a" stroke-width="1.5"/></g>`)
    .join('');

export const FIGURES: Record<string, { name: string; svg: string }> = {
  molino: {
    name: 'un moulin',
    svg: svg(`<path d="M22 60 26 26h12l4 34z" fill="#f6ecd2" stroke="#3b2a1a" stroke-width="2"/><path d="M23 26 32 15l9 11z" fill="#8a5a2b" stroke="#3b2a1a" stroke-width="2"/><rect x="29" y="46" width="6" height="14" fill="#5a3a1a"/>${SAILS(32, 24, 22, 7)}<circle cx="32" cy="24" r="3" fill="#3b2a1a"/>`),
  },
  gigante: {
    name: 'un géant',
    svg: svg(`${SAILS(32, 20, 20, 7)}<path d="M18 62 22 30h20l4 32z" fill="#c9a46a" stroke="#3b2a1a" stroke-width="2"/><circle cx="32" cy="20" r="11" fill="#e9b98a" stroke="#3b2a1a" stroke-width="2"/><path d="M25 16l5 2M39 16l-5 2" stroke="#3b2a1a" stroke-width="2.5" stroke-linecap="round"/><circle cx="28" cy="20" r="1.8" fill="#3b2a1a"/><circle cx="36" cy="20" r="1.8" fill="#3b2a1a"/><path d="M27 26q5-3 10 0" stroke="#3b2a1a" stroke-width="2" fill="none"/>`),
  },
  lanza: {
    name: 'une lance',
    svg: svg(`<path d="M10 56 50 12" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M50 12 58 4 55 16z" fill="#c8ccd4" stroke="#3b2a1a" stroke-width="2"/><path d="M44 19l8 1-6 6z" fill="#d1495b" stroke="#3b2a1a" stroke-width="1.5"/><path d="M14 50l6 6" stroke="#3b2a1a" stroke-width="4" stroke-linecap="round"/>`),
  },
  caballero: {
    name: 'un chevalier masqué',
    svg: svg(`<path d="M30 6q10-4 14 6-6-3-10 0z" fill="#d1495b" stroke="#3b2a1a" stroke-width="1.5"/><path d="M16 30q0-20 16-20t16 20v16q0 12-16 14Q16 58 16 46z" fill="#9aa3b2" stroke="#3b2a1a" stroke-width="2.5"/><rect x="20" y="28" width="24" height="6" rx="2" fill="#1d1f33"/><path d="M24 40h16M24 46h16M32 34v20" stroke="#3b2a1a" stroke-width="2"/><circle cx="27" cy="31" r="1.5" fill="#f2d16b"/><circle cx="37" cy="31" r="1.5" fill="#f2d16b"/>`),
  },
  mago: {
    name: 'un magicien',
    svg: svg(`<path d="M32 2 46 30H18z" fill="#5b3a9e" stroke="#3b2a1a" stroke-width="2"/><path d="M12 30h40l-4 5H16z" fill="#5b3a9e" stroke="#3b2a1a" stroke-width="2"/><path d="M30 12l1.5 3 3 .4-2.2 2.1.6 3L30 19l-2.9 1.5.6-3-2.2-2.1 3-.4z" fill="#f2d16b"/><path d="M20 35h24v6q0 14-12 14T20 41z" fill="#e9b98a" stroke="#3b2a1a" stroke-width="2"/><path d="M21 38h22v6H21z" fill="#1d1f33"/><circle cx="27" cy="41" r="1.6" fill="#f2d16b"/><circle cx="37" cy="41" r="1.6" fill="#f2d16b"/><path d="M24 50q8 12 16 0v8q-8 6-16 0z" fill="#f6ecd2" stroke="#3b2a1a" stroke-width="1.5"/>`),
  },
};

/* ---------- portraits pour la description physique ----------
 * « svg:retrato-rubio-largo-gafas » : un visage composé de mots-clés (voir RETRATO).
 * « svg:ojos-azules » : les yeux en gros plan. « svg:cuerpo-alto » : une silhouette à côté d'une porte. */
const HAIR: Record<string, [string, string]> = {
  rubio: ['#f2d16b', 'aux cheveux blonds'], moreno: ['#2a1d14', 'aux cheveux bruns'], castano: ['#7a4a22', 'aux cheveux châtains'],
  pelirrojo: ['#d2552a', 'aux cheveux roux'], canoso: ['#e4e4e4', 'aux cheveux blancs'],
};
const EYES: Record<string, [string, string]> = {
  azules: ['#3d7fd1', 'aux yeux bleus'], verdes: ['#3e9a4a', 'aux yeux verts'], marrones: ['#7a4a22', 'aux yeux marron'], negros: ['#1d1f33', 'aux yeux noirs'],
};
/** Mots-clés acceptés dans « retrato-… », avec leur description française. */
export const RETRATO: Record<string, string> = {
  ...Object.fromEntries(Object.entries(HAIR).map(([k, v]) => [k, v[1]])),
  ...Object.fromEntries(Object.entries(EYES).map(([k, v]) => [`ojos${k}`, v[1]])),
  largo: 'cheveux longs', corto: 'cheveux courts', rizado: 'cheveux frisés', calvo: 'chauve',
  gafas: 'avec des lunettes', barba: 'avec une barbe', bigote: 'avec une moustache', nino: 'enfant', mayor: 'âgé',
};

function retrato(tokens: string[]): string {
  const has = (t: string) => tokens.includes(t);
  const [hair] = HAIR[tokens.find(t => HAIR[t]) ?? 'castano'];
  const [eye] = EYES[tokens.find(t => t.startsWith('ojos'))?.slice(4) ?? 'marrones'] ?? EYES.marrones;
  const r = has('nino') ? 12 : 14, cy = has('nino') ? 36 : 32;
  const back = has('calvo') ? '' : has('largo') ? `<path d="M${32 - r - 4} ${cy}q0-${r + 6} ${r + 4}-${r + 6}t${r + 4} ${r + 6}v${24 - (cy - 32)}h-${2 * r + 8}z" fill="${hair}"/>` : '';
  const top = has('calvo')
    ? `<path d="M${32 - r} ${cy + 2}q-2-6 2-8M${32 + r} ${cy + 2}q2-6-2-8" stroke="${hair}" stroke-width="3" fill="none"/>`
    : has('rizado')
      ? [-12, -6, 0, 6, 12].map(dx => `<circle cx="${32 + dx}" cy="${cy - r + 2 + Math.abs(dx) / 3}" r="6" fill="${hair}"/>`).join('')
      : `<path d="M${32 - r - 1} ${cy + 1}q0-${r + 3} ${r + 1}-${r + 3}t${r + 1} ${r + 3}q-6-6-${r + 1}-7q-6 2-${r + 1} 7z" fill="${hair}"/>`;
  const eyes = [-5, 5].map(dx => `<circle cx="${32 + dx}" cy="${cy}" r="2.4" fill="${eye}"/>`).join('');
  const glasses = has('gafas') ? `<g fill="none" stroke="#1d1f33" stroke-width="1.6"><circle cx="27" cy="${cy}" r="4.2"/><circle cx="37" cy="${cy}" r="4.2"/><path d="M31.2 ${cy}h1.6"/></g>` : '';
  const beard = has('barba') ? `<path d="M${32 - r + 2} ${cy + 2}q${r - 2} ${r + 8} ${2 * r - 4} 0q-${r - 2} 6-${2 * r - 4} 0z" fill="${hair}"/>` : '';
  const stache = has('bigote') || has('barba') ? `<path d="M27 ${cy + 7}q5-3 10 0q-5 1-10 0z" fill="${hair}" stroke="#3b2a1a" stroke-width=".6"/>` : '';
  const lines = has('mayor') ? `<path d="M24 ${cy - 6}h5M35 ${cy - 6}h5" stroke="#b88a63" stroke-width="1"/>` : '';
  return svg(`${back}<path d="M14 64q2-14 18-14t18 14z" fill="#2a9d8f"/><circle cx="32" cy="${cy}" r="${r}" fill="#e9b98a" stroke="#3b2a1a" stroke-width="1.5"/>${top}${eyes}${glasses}${lines}${beard}<path d="M28 ${cy + 9}q4 3 8 0" stroke="#3b2a1a" stroke-width="1.5" fill="none"/>${stache}`);
}

function ojos(color: string): string {
  const [c] = EYES[color];
  return svg([16, 48].map(x => `<ellipse cx="${x}" cy="32" rx="13" ry="9" fill="#fff" stroke="#3b2a1a" stroke-width="2"/><circle cx="${x}" cy="32" r="7" fill="${c}"/><circle cx="${x}" cy="32" r="3" fill="#1d1f33"/><circle cx="${x + 2}" cy="30" r="1.4" fill="#fff"/>`).join(''));
}

const CUERPO: Record<string, [number, number, string]> = { alto: [46, 7, 'une personne grande'], bajo: [26, 7, 'une personne petite'], delgado: [38, 5, 'une personne mince'], gordo: [38, 13, 'une personne grosse'] };
function cuerpo(kind: string): string {
  const [h, w] = CUERPO[kind];
  const top = 60 - h;
  return svg(`<rect x="44" y="14" width="14" height="46" fill="#8a5a2b" stroke="#3b2a1a" stroke-width="1.5"/><circle cx="55" cy="38" r="1.3" fill="#f2d16b"/><path d="M4 60h56" stroke="#3b2a1a" stroke-width="2"/><circle cx="22" cy="${top + 5}" r="5" fill="#e9b98a" stroke="#3b2a1a" stroke-width="1.5"/><rect x="${22 - w}" y="${top + 10}" width="${2 * w}" height="${h * 0.5}" rx="${w * 0.6}" fill="#2a9d8f" stroke="#3b2a1a" stroke-width="1.5"/><path d="M${22 - w / 2} ${top + 10 + h * 0.5}V60M${22 + w / 2} ${top + 10 + h * 0.5}V60" stroke="#4a4e6e" stroke-width="${Math.max(3, w / 2)}"/>`);
}

const key = (emoji: string) => (emoji.startsWith('svg:') ? emoji.slice(4) : '');

/** Dessin et description d'un « svg:… » connu (dessin fixe, portrait, yeux, silhouette), sinon null. */
function figure(emoji: string): { name: string; svg: string } | null {
  const k = key(emoji);
  if (FIGURES[k]) return FIGURES[k];
  const [kind, ...rest] = k.split('-');
  if (kind === 'retrato' && rest.length && rest.every(t => RETRATO[t])) return { name: `un portrait ${rest.map(t => RETRATO[t]).join(', ')}`, svg: retrato(rest) };
  if (kind === 'ojos' && rest.length === 1 && EYES[rest[0]]) return { name: `des yeux ${EYES[rest[0]][1].replace('aux yeux ', '')}`, svg: ojos(rest[0]) };
  if (kind === 'cuerpo' && rest.length === 1 && CUERPO[rest[0]]) return { name: CUERPO[rest[0]][2], svg: cuerpo(rest[0]) };
  return null;
}

/** Vrai si « svg:… » désigne un dessin que le jeu sait faire (utilisé par les tests du contenu). */
export const isFigure = (emoji: string) => figure(emoji) !== null;

/** Adresse de l'image (data:) d'un dessin, ou null si ce n'est pas un dessin connu. */
export function figureSrc(emoji: string): string | null {
  const f = figure(emoji);
  return f ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(f.svg)}` : null;
}

/** Nom lisible (lecteurs d'écran) d'un emoji ou d'un dessin. */
export function figureName(emoji: string): string {
  return figure(emoji)?.name ?? emoji;
}
