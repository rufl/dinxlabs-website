type LocaleCopy = Record<string, string>;

export const changelogTitle: LocaleCopy = { 'pt-BR': 'Registro de alterações — DINX Alpha', 'pt-PT': 'Registo de alterações — DINX Alpha', es: 'Registro de cambios — DINX Alpha', en: 'Changelog — DINX Alpha' };

export const changelogDescription: LocaleCopy = { 'pt-BR': 'Histórico detalhado das versões da DINX Linux.', 'pt-PT': 'Histórico detalhado das versões da DINX Linux.', es: 'Historial detallado de las versiones de DINX Linux.', en: 'Detailed release history for DINX Linux.' };

export const sectionNew: LocaleCopy = { 'pt-BR': 'Destaques', 'pt-PT': 'Destaques', es: 'Novedades', en: 'Highlights' };

export const sectionChecksums: LocaleCopy = { 'pt-BR': 'Checksums', 'pt-PT': 'Somas de verificação', es: 'Checksums', en: 'Checksums' };

export type Release = {
  version: string;
  tag: string;
  date: LocaleCopy;
  isoBytes?: LocaleCopy;
  releaseUrl: string;
  isoUrl?: string;
  checksumUrl?: string;
  sections: Array<{ title: LocaleCopy; items: LocaleCopy[] }>;
};

const summary: LocaleCopy = { 'pt-BR': "ISO de validação pública ao vivo para Artix Linux x86_64 com dinit.", 'pt-PT': "ISO de validação pública em direto para Artix Linux x86_64 com dinit.", 'es': "ISO de validación pública en vivo para Artix Linux x86_64 con dinit.", 'en': "Public alpha live-validation ISO for x86_64 Artix Linux with dinit." };
const checksumNote: LocaleCopy = { 'pt-BR': "Baixe a ISO e verifique a soma SHA-512 antes de gravar mídia removível.", 'pt-PT': "Descarregue a ISO e verifique a soma SHA-512 antes de gravar mídia removível.", 'es': "Descarga la ISO y verifica la suma SHA-512 antes de grabar medios extraíbles.", 'en': "Download the ISO and verify the SHA-512 checksum before writing removable media." };

export const releases: Release[] = [
  {
    version: '0.1.0-alpha.20',
    tag: 'v0.1.0-alpha.20',
    date:     { 'pt-BR': "23 dez 2026", 'pt-PT': "23 dez 2026", 'es': "23 dic 2026", 'en': "Dec 23 2026" },
    isoBytes:     { 'pt-BR': "1 960 005 632 bytes", 'pt-PT': "1 960 005 632 bytes", 'es': "1 960 005 632 bytes", 'en': "1,960,005,632 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.20',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.20/dinx-0.1.0-alpha.20-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.20/dinx-0.1.0-alpha.20-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.19',
    tag: 'v0.1.0-alpha.19',
    date:     { 'pt-BR': "22 dez 2026", 'pt-PT': "22 dez 2026", 'es': "22 dic 2026", 'en': "Dec 22 2026" },
    isoBytes:     { 'pt-BR': "2 106 384 384 bytes", 'pt-PT': "2 106 384 384 bytes", 'es': "2 106 384 384 bytes", 'en': "2,106,384,384 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.19',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.19/dinx-0.1.0-alpha.19-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.19/dinx-0.1.0-alpha.19-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.18',
    tag: 'v0.1.0-alpha.18',
    date:     { 'pt-BR': "5 dez 2026", 'pt-PT': "5 dez 2026", 'es': "5 dic 2026", 'en': "Dec 5 2026" },
    isoBytes:     { 'pt-BR': "2 072 649 728 bytes", 'pt-PT': "2 072 649 728 bytes", 'es': "2 072 649 728 bytes", 'en': "2,072,649,728 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.18',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.18/dinx-0.1.0-alpha.18-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.18/dinx-0.1.0-alpha.18-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.17',
    tag: 'v0.1.0-alpha.17',
    date:     { 'pt-BR': "3 dez 2026", 'pt-PT': "3 dez 2026", 'es': "3 dic 2026", 'en': "Dec 3 2026" },
    isoBytes:     { 'pt-BR': "2 114 990 080 bytes", 'pt-PT': "2 114 990 080 bytes", 'es': "2 114 990 080 bytes", 'en': "2,114,990,080 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.17',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.17/dinx-0.1.0-alpha.17-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.17/dinx-0.1.0-alpha.17-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.16',
    tag: 'v0.1.0-alpha.16',
    date:     { 'pt-BR': "17 nov 2026", 'pt-PT': "17 nov 2026", 'es': "17 nov 2026", 'en': "Nov 17 2026" },
    isoBytes:     { 'pt-BR': "2 137 700 352 bytes", 'pt-PT': "2 137 700 352 bytes", 'es': "2 137 700 352 bytes", 'en': "2,137,700,352 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.16',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.16/dinx-0.1.0-alpha.16-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.16/dinx-0.1.0-alpha.16-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.15',
    tag: 'v0.1.0-alpha.15',
    date:     { 'pt-BR': "12 nov 2026", 'pt-PT': "12 nov 2026", 'es': "12 nov 2026", 'en': "Nov 12 2026" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.15',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.15/dinx-0.1.0-alpha.15-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.14',
    tag: 'v0.1.0-alpha.14',
    date:     { 'pt-BR': "12 nov 2026", 'pt-PT': "12 nov 2026", 'es': "12 nov 2026", 'en': "Nov 12 2026" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.14',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.13',
    tag: 'v0.1.0-alpha.13',
    date:     { 'pt-BR': "11 nov 2026", 'pt-PT': "11 nov 2026", 'es': "11 nov 2026", 'en': "Nov 11 2026" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.13',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.13/dinx-0.1.0-alpha.13-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.12',
    tag: 'v0.1.0-alpha.12',
    date:     { 'pt-BR': "31 out 2026", 'pt-PT': "31 out 2026", 'es': "31 oct 2026", 'en': "Oct 31 2026" },
    isoBytes:     { 'pt-BR': "1 836 830 720 bytes", 'pt-PT': "1 836 830 720 bytes", 'es': "1 836 830 720 bytes", 'en': "1,836,830,720 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.12',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.12/dinx-0.1.0-alpha.12-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.12/dinx-0.1.0-alpha.12-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.11',
    tag: 'v0.1.0-alpha.11',
    date:     { 'pt-BR': "31 out 2026", 'pt-PT': "31 out 2026", 'es': "31 oct 2026", 'en': "Oct 31 2026" },
    isoBytes:     { 'pt-BR': "1 836 740 608 bytes", 'pt-PT': "1 836 740 608 bytes", 'es': "1 836 740 608 bytes", 'en': "1,836,740,608 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.11',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.11/dinx-0.1.0-alpha.11-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.11/dinx-0.1.0-alpha.11-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.10',
    tag: 'v0.1.0-alpha.10',
    date:     { 'pt-BR': "29 out 2026", 'pt-PT': "29 out 2026", 'es': "29 oct 2026", 'en': "Oct 29 2026" },
    isoBytes:     { 'pt-BR': "1 862 772 736 bytes", 'pt-PT': "1 862 772 736 bytes", 'es': "1 862 772 736 bytes", 'en': "1,862,772,736 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.10',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.10/dinx-0.1.0-alpha.10-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.10/dinx-0.1.0-alpha.10-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.9',
    tag: 'v0.1.0-alpha.9',
    date:     { 'pt-BR': "23 out 2026", 'pt-PT': "23 out 2026", 'es': "23 oct 2026", 'en': "Oct 23 2026" },
    isoBytes:     { 'pt-BR': "2 008 801 280 bytes", 'pt-PT': "2 008 801 280 bytes", 'es': "2 008 801 280 bytes", 'en': "2,008,801,280 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.9',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.9/dinx-0.1.0-alpha.9-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.9/dinx-0.1.0-alpha.9-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.8',
    tag: 'v0.1.0-alpha.8',
    date:     { 'pt-BR': "21 out 2026", 'pt-PT': "21 out 2026", 'es': "21 oct 2026", 'en': "Oct 21 2026" },
    isoBytes:     { 'pt-BR': "2 056 595 456 bytes", 'pt-PT': "2 056 595 456 bytes", 'es': "2 056 595 456 bytes", 'en': "2,056,595,456 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.8',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.8/dinx-0.1.0-alpha.8-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.8/dinx-0.1.0-alpha.8-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.7',
    tag: 'v0.1.0-alpha.7',
    date:     { 'pt-BR': "19 out 2026", 'pt-PT': "19 out 2026", 'es': "19 oct 2026", 'en': "Oct 19 2026" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.7',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.7/dinx-0.1.0-alpha.7-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.6',
    tag: 'v0.1.0-alpha.6',
    date:     { 'pt-BR': "18 out 2026", 'pt-PT': "18 out 2026", 'es': "18 oct 2026", 'en': "Oct 18 2026" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.6',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.6/dinx-0.1.0-alpha.6-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.5',
    tag: 'v0.1.0-alpha.5',
    date:     { 'pt-BR': "15 out 2026", 'pt-PT': "15 out 2026", 'es': "15 oct 2026", 'en': "Oct 15 2026" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.5',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.5/dinx-0.1.0-alpha.5-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.4',
    tag: 'v0.1.0-alpha.4',
    date:     { 'pt-BR': "14 out 2026", 'pt-PT': "14 out 2026", 'es': "14 oct 2026", 'en': "Oct 14 2026" },
    isoBytes:     { 'pt-BR': "1 975 195 648 bytes", 'pt-PT': "1 975 195 648 bytes", 'es': "1 975 195 648 bytes", 'en': "1,975,195,648 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.4',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.4/dinx-0.1.0-alpha.4-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.4/dinx-0.1.0-alpha.4-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
  {
    version: '0.1.0-alpha.3',
    tag: 'v0.1.0-alpha.3',
    date:     { 'pt-BR': "14 out 2026", 'pt-PT': "14 out 2026", 'es': "14 oct 2026", 'en': "Oct 14 2026" },
    isoBytes:     { 'pt-BR': "1 975 195 648 bytes", 'pt-PT': "1 975 195 648 bytes", 'es': "1 975 195 648 bytes", 'en': "1,975,195,648 bytes" },
    releaseUrl: 'https://github.com/rufl/DINX/releases/tag/v0.1.0-alpha.3',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.3/dinx-0.1.0-alpha.3-x86_64.iso',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.3/dinx-0.1.0-alpha.3-x86_64.iso.sha512',
    sections: [
      { title: sectionNew, items: [summary] },
      { title: sectionChecksums, items: [checksumNote] },
    ],
  },
];
