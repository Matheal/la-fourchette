// Passer son profil d'un appareil à l'autre, sans serveur : un fichier complet, ou un code sans les parties.
import { S, games, replace } from './store.js';
const pipe = async (b, T, k) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new T(k))).arrayBuffer());
export async function toCode(p = S) { const o = structuredClone(p); o.puz.seen = o.puz.seen.slice(-500); o.plan = null; const z = await pipe(new TextEncoder().encode(JSON.stringify(o)), CompressionStream, 'gzip'); let t = ''; for (const c of z) t += String.fromCharCode(c); return 'LF1.' + btoa(t) }
/** Retire les « < » : aucun texte importé ne peut devenir du HTML */
const clean = t => JSON.parse(t.replace(/</g, '').replace(/\\u003c/gi, '')), valid = p => { if (!p?.puz || typeof p.puz.r !== 'number' || !Array.isArray(p.errs)) throw new Error('illisible'); return p };
export async function fromCode(t) { const m = /^LF1\.([A-Za-z0-9+/=]+)$/.exec(t.replace(/\s+/g, '')); if (!m) throw new Error('illisible'); return { profil: valid(clean(new TextDecoder().decode(await pipe(Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)), DecompressionStream, 'gzip')))), parties: [] } }
export const file = async name => new File([JSON.stringify({ app: 'la-fourchette', profil: S, parties: await games.all().catch(() => []) })], name, { type: 'application/json' });
export function fromFile(t) { const o = clean(t); if (o.app !== 'la-fourchette' || !Array.isArray(o.parties)) throw new Error('illisible'); valid(o.profil); return o }
export async function apply(o) { replace(o.profil); for (const g of o.parties) if (g?.id && Array.isArray(g.ms)) await games.put(g) }
