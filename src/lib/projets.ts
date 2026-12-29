import { getCollection, type CollectionEntry } from 'astro:content';
import { getRepos, type Repo } from './github';

export type Fiche = CollectionEntry<'projets'>;

/** Une ligne du schéma : une fiche (avec ou sans dépôt public), ou un dépôt sans fiche. */
export interface Ligne {
  cle: string;
  nom: string;
  href: string;            // fiche si elle existe, sinon le dépôt GitHub
  externe: boolean;
  description: string;
  ouvert: boolean;         // sectionneur ouvert : projet en pause ou archivé
  statut: string;
  vedette: boolean;
  langage: string | null;
  etoiles: number;
  maj: string | null;
  sujets: string[];
  demo: string | null;
  depot: string | null;    // lien vers le code, si public
  prive: boolean;          // fiche sans dépôt public
}

export async function getFiches() {
  return (await getCollection('projets', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'fr'),
  );
}

const statutDepot = (r: Repo) => (r.archived ? 'Archivé' : 'Actif');
const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export async function getLignes() {
  const [{ repos, source }, fiches] = await Promise.all([getRepos(), getFiches()]);
  const parNom = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
  const pris = new Set<string>();

  const lignesFiches: Ligne[] = fiches.map((f) => {
    const r = f.data.repo ? parNom.get(f.data.repo.toLowerCase()) : undefined;
    if (r) pris.add(r.name.toLowerCase());
    return {
      cle: f.id,
      nom: f.data.title,
      href: `/projets/${f.id}/`,
      externe: false,
      description: f.data.summary,
      ouvert: f.data.status !== 'actif',
      statut: majuscule(f.data.status),
      vedette: true,
      langage: f.data.stack.length ? null : r?.language ?? null,
      etoiles: r?.stars ?? 0,
      maj: f.data.updated?.toISOString() ?? r?.updatedAt ?? null,
      sujets: f.data.stack.length ? f.data.stack : r?.topics ?? [],
      demo: f.data.demo ?? r?.homepage ?? null,
      depot: r?.url ?? null,
      prive: !r,
    };
  });

  const lignesDepots: Ligne[] = repos
    .filter((r) => !pris.has(r.name.toLowerCase()))
    .map((r) => ({
      cle: r.name,
      nom: r.name,
      href: r.url,
      externe: true,
      description: r.description,
      ouvert: r.archived,
      statut: statutDepot(r),
      vedette: r.featured,
      langage: r.language,
      etoiles: r.stars,
      maj: r.updatedAt,
      sujets: r.topics,
      demo: r.homepage,
      depot: null,
      prive: false,
    }));

  return { lignes: [...lignesFiches, ...lignesDepots], source, nbFiches: lignesFiches.length };
}
