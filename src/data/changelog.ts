import changelog from '../content/changelog.json';

type Localized = Record<'pt-BR' | 'pt-PT' | 'es' | 'en', string>;
type Note = { text: Localized; commits: string[] };
type Release = {
  tag: string;
  date: string;
  isoBytes: number | null;
  sourceCommit: string;
  assetCommit: string | null;
  isoUrl: string | null;
  partsUrl: string | null;
  checksumUrl: string | null;
  metadataUrl: string | null;
  previousTag: string | null;
  context: Localized;
  stack: string;
  items: Note[];
};

const data = JSON.parse(changelog.content) as {
  title: Localized;
  description: Localized;
  ui: Record<string, Localized>;
  releases: Release[];
};

export const changelogTitle = data.title;
export const changelogDescription = data.description;
export const changelogUi = data.ui;
export const releases = data.releases;
