type LocaleCopy = Record<string, string>;

export const changelogTitle: LocaleCopy = {
  'pt-BR': 'Registro de alterações — DINX Alpha',
  'pt-PT': 'Registo de alterações — DINX Alpha',
  es: 'Registro de cambios — DINX Alpha',
  en: 'Changelog — DINX Alpha',
};

export const changelogDescription: LocaleCopy = {
  'pt-BR': 'Histórico detalhado das versões da DINX Linux.',
  'pt-PT': 'Histórico detalhado das versões da DINX Linux.',
  es: 'Historial detallado de las versiones de DINX Linux.',
  en: 'Detailed release history for DINX Linux.',
};

export const sectionNew: LocaleCopy = {
  'pt-BR': 'Destaques',
  'pt-PT': 'Destaques',
  es: 'Novedades',
  en: 'Highlights',
};

export const sectionFixes: LocaleCopy = {
  'pt-BR': 'Correções',
  'pt-PT': 'Correções',
  es: 'Correcciones',
  en: 'Fixes',
};

export const sectionChecksums: LocaleCopy = {
  'pt-BR': 'Checksums',
  'pt-PT': 'Somas de verificação',
  es: 'Checksums',
  en: 'Checksums',
};

export type Release = {
  version: string;
  tag: string;
  date: LocaleCopy;
  isoBytes: LocaleCopy;
  sections: Array<{ title: LocaleCopy; items: LocaleCopy[] }>;
};

export const releases: Release[] = [
  {
    version: '0.1.0-alpha.20',
    tag: 'v0.1.0-alpha.20',
    date: {
      'pt-BR': '27 dez 2026',
      'pt-PT': '27 dez 2026',
      es: '27 dic 2026',
      en: '27 Dec 2026',
    },
    isoBytes: {
      'pt-BR': '2 259 271 680 bytes',
      'pt-PT': '2 259 271 680 bytes',
      es: '2 259 271 680 bytes',
      en: '2,259,271,680 bytes',
    },
    sections: [
      {
        title: sectionNew,
        items: [
          {
            'pt-BR': 'Inclui **OBS Studio** e **WaveEdit** na imagem ISO.',
            'pt-PT': 'Inclui **OBS Studio** e **WaveEdit** na imagem ISO.',
            es: 'Incluye **OBS Studio** y **WaveEdit** en la imagen ISO.',
            en: 'Includes **OBS Studio** and **WaveEdit** in the ISO image.',
          },
          {
            'pt-BR': 'Roteia a seleção de idioma pt-BR na primeira execução do **Krita** através do próprio substituidor de idioma do Krita.',
            'pt-PT': 'Roteia a seleção de idioma pt-PT na primeira execução do **Krita** através do próprio substituidor de idioma do Krita.',
            es: 'Enruta la selección de idioma es en la primera ejecución de **Krita** a través del propio substituidor de idioma de Krita.',
            en: "Routes Krita's first-run language selection through Krita's own language override.",
          },
          {
            'pt-BR': 'ISO de **2 259 271 680 bytes**; excede o limite de 2 GiB do GitHub e é publicada em duas partes ordenadas.',
            'pt-PT': 'ISO de **2 259 271 680 bytes**; excede o limite de 2 GiB do GitHub e é publicada em duas partes ordenadas.',
            es: 'ISO de **2 259 271 680 bytes**; supera el límite de 2 GiB de GitHub y se publica en dos partes ordenadas.',
            en: 'ISO of **2,259,271,680 bytes**; exceeds GitHub’s 2 GiB per-asset limit and is published as two ordered parts.',
          },
          {
            'pt-BR': 'Soma de verificação **SHA-512** publicada para a ISO.',
            'pt-PT': 'Soma de verificação **SHA-512** publicada para a ISO.',
            es: 'Suma de verificación **SHA-512** publicada para la ISO.',
            en: '**SHA-512** checksum published for the ISO.',
          },
          {
            'pt-BR': 'Construída pelo fluxo de trabalho 51315598796 a partir do commit `cb664e514`.',
            'pt-PT': 'Construída pelo fluxo de trabalho 51315598796 a partir do commit `cb664e514`.',
            es: 'Construida por el flujo de trabajo 51315598796 a partir del commit `cb664e514`.',
            en: 'Built by workflow 51315598796 from commit `cb664e514`.',
          },
        ],
      },
      {
        title: sectionChecksums,
        items: [
          {
            'pt-BR': 'Baixe a ISO e seu arquivo SHA-512 antes de gravar mídia removível ou inicializá-la.',
            'pt-PT': 'Descarregue a ISO e o seu ficheiro SHA-512 antes de gravar mídia removível ou inicializá-la.',
            es: 'Descarga la ISO y su archivo SHA-512 antes de grabar medios extraíbles o iniciarla.',
            en: 'Download the ISO and its SHA-512 file before writing removable media or booting it.',
          },
        ],
      },
    ],
  },
  {
    version: '0.1.0-alpha.19',
    tag: 'v0.1.0-alpha.19',
    date: {
      'pt-BR': '22 dez 2026',
      'pt-PT': '22 dez 2026',
      es: '22 dic 2026',
      en: '22 Dec 2026',
    },
    isoBytes: {
      'pt-BR': '2 106 384 384 bytes',
      'pt-PT': '2 106 384 384 bytes',
      es: '2 106 384 384 bytes',
      en: '2,106,384,384 bytes',
    },
    sections: [
      {
        title: sectionNew,
        items: [
          {
            'pt-BR': 'Troca o desktop Wayland principal para o **RediWM** e aposenta redbean, dinx-dock, pcmanfm-qt, deetty, unityhub e outros da imagem ISO.',
            'pt-PT': 'Troca o desktop Wayland principal para o **RediWM** e aposenta redbean, dinx-dock, pcmanfm-qt, deetty, unityhub e outros da imagem ISO.',
            es: 'Cambia el escritorio Wayland principal a **RediWM** y retira redbean, dinx-dock, pcmanfm-qt, deetty, unityhub y otros de la imagen ISO.',
            en: 'Switches the main live and installed Wayland desktop to **RediWM** and retires redbean, dinx-dock, pcmanfm-qt, deetty, unityhub and others from the ISO roster.',
          },
          {
            'pt-BR': 'Adiciona **Qhostty**, **Godot**, **Vengi VoxEdit**, **Qtractor**, **htop** e **Tailscale + KTailctl**.',
            'pt-PT': 'Adiciona **Qhostty**, **Godot**, **Vengi VoxEdit**, **Qtractor**, **htop** e **Tailscale + KTailctl**.',
            es: 'Añade **Qhostty**, **Godot**, **Vengi VoxEdit**, **Qtractor**, **htop** y **Tailscale + KTailctl**.',
            en: 'Adds **Qhostty**, **Godot**, **Vengi VoxEdit**, **Qtractor**, **htop** and **Tailscale + KTailctl**.',
          },
          {
            'pt-BR': 'Adiciona traduções **pt-BR, pt-PT e es** ao `dinx-greeter`.',
            'pt-PT': 'Adiciona traduções **pt-PT, pt-BR e es** ao `dinx-greeter`.',
            es: 'Añade traducciones **es, pt-BR y pt-PT** a `dinx-greeter`.',
            en: 'Adds **pt-BR, pt-PT and es** translations to `dinx-greeter`.',
          },
        ],
      },
      {
        title: sectionFixes,
        items: [
          {
            'pt-BR': 'Correções de sincronia de áudio/PipeWire (OBS), Plymouth (hook do initramfs) e polkit sob dinit.',
            'pt-PT': 'Correções de sincronia de áudio/PipeWire (OBS), Plymouth (hook do initramfs) e polkit sob dinit.',
            es: 'Correcciones de sincronía de audio/PipeWire (OBS), Plymouth (hook del initramfs) y polkit bajo dinit.',
            en: 'Audio/PipeWire synchronization fixes (OBS), Plymouth initramfs hook, polkit under dinit.',
          },
          {
            'pt-BR': 'River/KWM/KWIM revertido; RediWM com `rediwm-dm` é o único gerenciador de sessão.',
            'pt-PT': 'River/KWM/KWIM revertido; RediWM com `rediwm-dm` é o único gerenciador de sessão.',
            es: 'River/KWM/KWIM revertido; RediWM con `rediwm-dm` es el único gestor de sesión.',
            en: 'River/KWM/KWIM reverted; RediWM with `rediwm-dm` is the only session manager.',
          },
        ],
      },
      {
        title: sectionChecksums,
        items: [
          {
            'pt-BR': 'Baixe a ISO e verifique o checksum SHA-512 antes de gravar mídia removível.',
            'pt-PT': 'Descarregue a ISO e verifique a soma de verificação SHA-512 antes de gravar mídia removível.',
            es: 'Descarga la ISO y verifica el checksum SHA-512 antes de grabar medios extraíbles.',
            en: 'Download the ISO and verify the SHA-512 checksum before writing removable media.',
          },
        ],
      },
    ],
  },
];
