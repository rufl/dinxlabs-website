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
  items: Note[];
};

const L = (ptBR: string, ptPT: string, es: string, en: string): Localized => ({ 'pt-BR': ptBR, 'pt-PT': ptPT, es, en });

export const changelogTitle: Localized = L('Registro de alterações — DINX Alpha', 'Registo de alterações — DINX Alpha', 'Registro de cambios — DINX Alpha', 'DINX Alpha release history');
export const changelogDescription: Localized = L('Uma visão cronológica das mudanças de produto, instalação e confiabilidade nas versões alpha.', 'Uma visão cronológica das alterações de produto, instalação e fiabilidade nas versões alpha.', 'Un recorrido cronológico por los cambios de producto, instalación y fiabilidad en las versiones alpha.', 'A chronological, commit-linked record of product, installer, and reliability changes across the alpha releases.');

export const changelogUi: Record<string, Localized> = {
  method: L('As notas abaixo resumem mudanças encontradas entre cada tag e a tag alpha anterior. Os links “Commits” mostram as alterações de origem; os links de release e artefato apontam para o que foi publicado.', 'As notas abaixo resumem alterações encontradas entre cada tag e a tag alpha anterior. As ligações “Commits” mostram as alterações de origem; as ligações de release e artefacto apontam para o que foi publicado.', 'Estas notas resumen los cambios entre cada etiqueta y la alpha anterior. Los enlaces «Commits» muestran los cambios de origen; los enlaces de lanzamiento y artefactos apuntan a lo publicado.', 'Notes summarize commits between each tag and the previous alpha. “Commits” links show source changes; release and artifact links point to published files.'),
  boundaries: L('O código-fonte e os arquivos publicados nem sempre vieram do mesmo commit. Quando a metadata do artefato informa outra revisão, ambas são identificadas. Tamanhos são bytes somados dos arquivos ISO publicados; “sem ISO” significa que o release não publicou um arquivo ISO.', 'O código-fonte e os ficheiros publicados nem sempre vieram do mesmo commit. Quando a metadata do artefacto indica outra revisão, ambas são identificadas. Os tamanhos são a soma em bytes dos ficheiros ISO publicados; “sem ISO” significa que o release não publicou um ficheiro ISO.', 'El código fuente y los archivos publicados no siempre proceden del mismo commit. Cuando los metadatos del artefacto indican otra revisión, se muestran ambas. Los tamaños suman en bytes los archivos ISO publicados; «sin ISO» significa que el lanzamiento no publicó un archivo ISO.', 'Source tags and published artifacts do not always point to the same commit. When artifact metadata reports a different revision, both are shown. Sizes are byte totals of published ISO files; “no ISO” means the release published no ISO file.'),
  verification: L('Os commits descrevem implementação e testes adicionados; não são, por si só, prova de que cada teste passou. Consulte a evidência e os logs ligados no GitHub.', 'Os commits descrevem a implementação e os testes adicionados; não são, por si só, prova de que cada teste passou. Consulte as evidências e os registos ligados no GitHub.', 'Los commits describen implementaciones y pruebas añadidas; por sí solos no demuestran que todas las pruebas pasaran. Consulta las evidencias y registros enlazados en GitHub.', 'Commits document implementation and added checks; they do not, by themselves, prove every check passed. Follow the linked GitHub evidence and logs.'),
  jump: L('Ir para uma versão', 'Ir para uma versão', 'Ir a una versión', 'Jump to release'),
  release: L('Release no GitHub', 'Release no GitHub', 'Lanzamiento en GitHub', 'GitHub release'),
  download: L('Baixar ISO', 'Descarregar ISO', 'Descargar ISO', 'Download ISO'),
  parts: L('Arquivos ISO divididos', 'Ficheiros ISO divididos', 'Partes de ISO', 'Split ISO files'),
  noAssets: L('Sem ISO publicado', 'Sem ISO publicado', 'Sin ISO publicado', 'No ISO published'),
  direct: L('ISO completo', 'ISO completo', 'ISO completa', 'Single ISO'),
  split: L('ISO dividido', 'ISO dividido', 'ISO dividida', 'Split ISO'),
  sources: L('Fontes e commits', 'Fontes e commits', 'Fuentes y commits', 'Sources and commits'),
  history: L('Comparar alterações', 'Comparar alterações', 'Comparar cambios', 'Compare changes'),
  metadata: L('Metadata do build', 'Metadados do build', 'Metadatos de compilación', 'Build metadata'),
  commit: L('Commit', 'Commit', 'Commit', 'Commit'),
  rebuilt: L('O artefato publicado foi compilado a partir do commit', 'O artefacto publicado foi compilado a partir do commit', 'El artefacto publicado se compiló desde el commit', 'Published artifact was built from commit'),
};

const releases: Release[] = [
  {
    tag: 'v0.1.0-alpha.21', date: '2026-12-28', isoBytes: 2045747200,
    sourceCommit: 'e39b0cfd0544d4b68ab41edeb527be4529628b14', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.21/dinx-0.1.0-alpha.21-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.21/dinx-0.1.0-alpha.21-x86_64.iso.sha512',
    metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.21/dinx-0.1.0-alpha.21-build-metadata.txt', previousTag: 'v0.1.0-alpha.20',
    items: [
      { commits: ['e39b0cfd', 'f9d8d39d', '220725c4'], text: L('Atualizou aplicativos e wallpapers e acrescentou HopToDesk, FormPortal, Craft Launcher e Fastfetch ao roster da ISO.', 'Atualizou aplicações e wallpapers e acrescentou HopToDesk, FormPortal, Craft Launcher e Fastfetch ao roster da ISO.', 'Actualizó aplicaciones y fondos de pantalla, e incorporó HopToDesk, FormPortal, Craft Launcher y Fastfetch al catálogo de la ISO.', 'Refreshed apps and wallpapers, and added HopToDesk, FormPortal, Craft Launcher, and Fastfetch to the ISO roster.') },
      { commits: ['e39b0cfd'], text: L('A release documenta verificações QEMU do arranque gráfico, menu e sessão, além de instalação de teste em discos BIOS/UEFI descartáveis e arranque MBR legado. A instalação em hardware físico continua sem suporte.', 'A release documenta verificações QEMU do arranque gráfico, menu e sessão, além de instalação de teste em discos BIOS/UEFI descartáveis e arranque MBR legado. A instalação em hardware físico continua sem suporte.', 'El lanzamiento documenta comprobaciones QEMU del arranque gráfico, menú y sesión, además de instalación de prueba en discos BIOS/UEFI desechables y arranque MBR heredado. La instalación en hardware físico sigue sin estar admitida.', 'The release documents QEMU checks for graphical boot, menu, and session, plus installer tests on disposable BIOS/UEFI disks and legacy MBR boot. Physical-hardware installation remains unsupported.') },
      { commits: ['e39b0cfd'], text: L('Incluiu ISO e soma SHA-512, metadata de build, SBOM SPDX e attestations de artefatos; publicou também um pacote experimental para iniciar e validar a ISO no Windows com QEMU.', 'Incluiu ISO e soma SHA-512, metadados de compilação, SBOM SPDX e attestations de artefactos; publicou também um pacote experimental para iniciar e validar a ISO no Windows com QEMU.', 'Incluyó la ISO y su suma SHA-512, metadatos de compilación, SBOM SPDX y attestations de artefactos; también publicó un paquete experimental para arrancar y validar la ISO en Windows con QEMU.', 'Includes the ISO and SHA-512 checksum, build metadata, SPDX SBOM, and artifact attestations; also publishes an experimental Windows package to launch and validate the ISO with QEMU.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.20', date: '2026-12-23', isoBytes: 1960005632,
    sourceCommit: '02442e59c85ca4011432017603dba9f0b3f7283f', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.20/dinx-0.1.0-alpha.20-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.20/dinx-0.1.0-alpha.20-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.20/dinx-0.1.0-alpha.20-build-metadata.txt', previousTag: 'v0.1.0-alpha.19',
    items: [
      { commits: ['90d2606', '15097dd', '6e46de3'], text: L('Atualizou o roster da ISO e os pacotes, adicionou Glass e removeu TailRemote e DeskVNCViewer. Também alinhou catálogos, traduções e verificações com os aplicativos presentes.', 'Atualizou o roster da ISO e os pacotes, adicionou Glass e removeu TailRemote e DeskVNCViewer. Também alinhou catálogos, traduções e verificações com as aplicações presentes.', 'Actualizó el catálogo de la ISO y sus paquetes, añadió Glass y retiró TailRemote y DeskVNCViewer. También alineó catálogos, traducciones y comprobaciones con las aplicaciones incluidas.', 'Refreshed the ISO roster and packages, added Glass, and removed TailRemote and DeskVNCViewer. Catalogs, translations, and checks were aligned with the included apps.') },
      { commits: ['7f701dc', '02442e5', '2f520a5'], text: L('Substituiu Audacity por Tenacity, integrou Tinycorder no lugar do OBS Studio e reforçou o idioma escolhido no primeiro uso dos aplicativos traduzidos.', 'Substituiu Audacity por Tenacity, integrou Tinycorder no lugar do OBS Studio e reforçou o idioma escolhido na primeira utilização das aplicações traduzidas.', 'Sustituyó Audacity por Tenacity, incorporó Tinycorder en lugar de OBS Studio y reforzó el idioma elegido durante la primera ejecución de las aplicaciones traducidas.', 'Replaced Audacity with Tenacity, added Tinycorder in place of OBS Studio, and extended first-run language handling across translated apps.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.19', date: '2026-12-22', isoBytes: 2106384384,
    sourceCommit: '1e4177933b49849ca1da2f4fc578420811bd050f', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.19/dinx-0.1.0-alpha.19-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.19/dinx-0.1.0-alpha.19-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.19/dinx-0.1.0-alpha.19-build-metadata.txt', previousTag: 'v0.1.0-alpha.18',
    items: [
      { commits: ['b23f514', '8465615', 'd31d225'], text: L('Adicionou Ashyterm no lugar de Velocitty, integrou a interface 7-Zip, atualizou o EuroOffice e ajustou o roster e os pins dos pacotes.', 'Adicionou Ashyterm no lugar de Velocitty, integrou a interface 7-Zip, atualizou o EuroOffice e ajustou o roster e as versões fixadas dos pacotes.', 'Añadió Ashyterm en lugar de Velocitty, integró la interfaz de 7-Zip, actualizó EuroOffice y ajustó el catálogo y las versiones fijadas de los paquetes.', 'Added Ashyterm in place of Velocitty, integrated the 7-Zip GUI, updated EuroOffice, and refreshed the package roster and pins.') },
      { commits: ['46f39f6', 'aec7c96', '76019b7'], text: L('Atualizou RediWM para 0.4.1 com padrões de baixo desempenho, simplificou a configuração inicial e ajustou Flameshot, LocalSend e temas para reduzir o tamanho e melhorar a experiência da ISO.', 'Atualizou o RediWM para 0.4.1 com predefinições de baixo desempenho, simplificou a configuração inicial e ajustou Flameshot, LocalSend e temas para reduzir o tamanho e melhorar a experiência da ISO.', 'Actualizó RediWM a 0.4.1 con valores predeterminados de bajo rendimiento, simplificó la configuración inicial y ajustó Flameshot, LocalSend y los temas para reducir el tamaño y mejorar la ISO.', 'Updated RediWM to 0.4.1 with low-performance defaults, simplified first-run setup, and adjusted Flameshot, LocalSend, and themes for a leaner ISO.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.18', date: '2026-12-05', isoBytes: 2072649728,
    sourceCommit: '45ab40c696ee6929c4af5a2aab260593781ddad7', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.18/dinx-0.1.0-alpha.18-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.18/dinx-0.1.0-alpha.18-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.18/dinx-0.1.0-alpha.18-build-metadata.txt', previousTag: 'v0.1.0-alpha.17',
    items: [
      { commits: ['5b9e88a', '776c3a7'], text: L('Migrou a sessão live principal para RediWM, com ajustes de aparência e aplicativos padrão (incluindo qterminal e paint.software), e alinhou o roster da ISO às verificações de pacote.', 'Migrou a sessão live principal para RediWM, com ajustes de aparência e aplicações predefinidas (incluindo qterminal e paint.software), e alinhou o roster da ISO com as verificações de pacotes.', 'Migró la sesión live principal a RediWM, ajustó la apariencia y las aplicaciones predeterminadas (incluidos qterminal y paint.software) y alineó el catálogo de la ISO con las comprobaciones de paquetes.', 'Moved the primary live session to RediWM, updated appearance and default apps (including qterminal and paint.software), and aligned the ISO roster with package checks.') },
      { commits: ['45ab40c', 'f4dfbc5', '6706329'], text: L('Restaurou a persistência das configurações do RediWM e migrou arquivos de configuração legados incompatíveis; corrigiu inicialização e popovers em máquinas virtuais.', 'Restaurou a persistência das definições do RediWM e migrou ficheiros de configuração legados incompatíveis; corrigiu o arranque e os popovers em máquinas virtuais.', 'Restauró la persistencia de ajustes de RediWM y migró configuraciones antiguas incompatibles; corrigió el inicio y los popovers en máquinas virtuales.', 'Restored RediWM settings persistence, migrated incompatible legacy configs, and fixed startup and popovers in virtual machines.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.17', date: '2026-12-03', isoBytes: 2114990080,
    sourceCommit: '8840af3ef7d8cc22896fc556e096e5c90085118c', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.17/dinx-0.1.0-alpha.17-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.17/dinx-0.1.0-alpha.17-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.17/dinx-0.1.0-alpha.17-build-metadata.txt', previousTag: 'v0.1.0-alpha.16',
    items: [
      { commits: ['ef25640', '7b37251', '6ea01b1'], text: L('Trocou o desktop principal para RediWM e removeu componentes redundantes da sessão anterior. Renovou o conjunto de mídia e criação com Qtractor, PipeWire-JACK, Top Player, Vengi VoxEdit, Godot e Patchy; substituiu Haruna/Gapless por Mydia/Rufin.', 'Trocou o ambiente de trabalho principal para RediWM e removeu componentes redundantes da sessão anterior. Renovou o conjunto de multimédia e criação com Qtractor, PipeWire-JACK, Top Player, Vengi VoxEdit, Godot e Patchy; substituiu Haruna/Gapless por Mydia/Rufin.', 'Cambió el escritorio principal a RediWM y retiró componentes redundantes de la sesión anterior. Renovó el conjunto multimedia y creativo con Qtractor, PipeWire-JACK, Top Player, Vengi VoxEdit, Godot y Patchy; sustituyó Haruna/Gapless por Mydia/Rufin.', 'Switched the primary desktop to RediWM and removed redundant parts of the previous session. Refreshed media and creative apps with Qtractor, PipeWire-JACK, Top Player, Vengi VoxEdit, Godot, and Patchy; replaced Haruna/Gapless with Mydia/Rufin.') },
      { commits: ['f203833', '1109857', '8840af3'], text: L('Adicionou RapidRAW empacotado do DEB oficial, reduziu o peso de ART e outros pacotes, acelerou animações em VMs e ampliou a cobertura de localização dos aplicativos.', 'Adicionou RapidRAW empacotado a partir do DEB oficial, reduziu o peso de ART e de outros pacotes, acelerou animações em VMs e ampliou a localização das aplicações.', 'Añadió RapidRAW empaquetado desde el DEB oficial, redujo el tamaño de ART y otros paquetes, aceleró las animaciones en máquinas virtuales y amplió la localización de las aplicaciones.', 'Added RapidRAW repackaged from its official DEB, trimmed ART and other packages, reduced VM animation overhead, and expanded app localization.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.16', date: '2026-11-17', isoBytes: 2137700352,
    sourceCommit: '431735411861b9cd337904b6d4f6cf160b260874', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.16/dinx-0.1.0-alpha.16-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.16/dinx-0.1.0-alpha.16-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.16/dinx-0.1.0-alpha.16-build-metadata.txt', previousTag: 'v0.1.0-alpha.15',
    items: [
      { commits: ['4317354', '4586d38', '98a26ce'], text: L('Acrescentou arranque BIOS/MBR e modos de vídeo seguro e verboso para hardware legado; incluiu firmware Radeon para ampliar a compatibilidade de GPUs antigas.', 'Acrescentou arranque BIOS/MBR e modos de vídeo seguro e verboso para hardware legado; incluiu firmware Radeon para ampliar a compatibilidade com GPUs antigas.', 'Añadió arranque BIOS/MBR y modos gráficos seguro y detallado para equipos antiguos; incluyó firmware Radeon para ampliar la compatibilidad con GPU antiguas.', 'Added legacy BIOS/MBR boot and safe-graphics/verbose modes, plus Radeon firmware for older GPUs.') },
      { commits: ['714c64f', '38ed6ef', '98a26ce'], text: L('Reduziu o tamanho da imagem removendo metadados de build e conteúdo não utilizado, voltou a xz+BCJ com blocos de 1 MiB para caber no limite de 2 GiB e integrou EuroOffice ao pacote.', 'Reduziu o tamanho da imagem removendo metadados de compilação e conteúdo não utilizado, voltou a xz+BCJ com blocos de 1 MiB para respeitar o limite de 2 GiB e integrou o EuroOffice.', 'Redujo la imagen al retirar metadatos de compilación y contenido sin uso; volvió a xz+BCJ con bloques de 1 MiB para cumplir el límite de 2 GiB e integró EuroOffice.', 'Trimmed build metadata and unused payload, returned to xz+BCJ with 1 MiB blocks to meet the 2 GiB ceiling, and integrated EuroOffice.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.15', date: '2026-11-12', isoBytes: 2450771968,
    sourceCommit: 'af04fc4079c6091a9759816d07138f798860b159', assetCommit: null,
    isoUrl: null, partsUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.15/dinx-0.1.0-alpha.15-x86_64.iso.parts.json',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.15/dinx-0.1.0-alpha.15-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.15/dinx-0.1.0-alpha.15-build-metadata.txt', previousTag: 'v0.1.0-alpha.14',
    items: [
      { commits: ['c9a1fac', '79a7445', 'af04fc4'], text: L('Mudou a compressão da ISO para zstd nível 19 e ampliou a limpeza de documentação e arquivos de build. Ajustou launchers e dependências para que o roster e as verificações descrevessem o conteúdo real.', 'Mudou a compressão da ISO para zstd nível 19 e ampliou a limpeza de documentação e ficheiros de compilação. Ajustou launchers e dependências para que o roster e as verificações descrevessem o conteúdo real.', 'Cambió la compresión de la ISO a zstd nivel 19 y amplió la limpieza de documentación y archivos de compilación. Ajustó lanzadores y dependencias para que el catálogo y las comprobaciones reflejaran el contenido real.', 'Switched ISO compression to zstd level 19 and expanded documentation/build-file pruning. Updated launchers and dependencies so the roster and checks matched the image contents.') },
      { commits: ['5be17e0', '86a4394', 'ed824e1'], text: L('Tornou as operações do instalador com pacman modulares e corrigiu contratos de conteúdo após a poda da imagem. O release publicou a ISO em partes, com 2.450.771.968 bytes somados.', 'Tornou modulares as operações do instalador com pacman e corrigiu os contratos de conteúdo após a limpeza da imagem. O release publicou a ISO dividida, com 2.450.771.968 bytes no total.', 'Hizo modulares las operaciones de pacman del instalador y corrigió los contratos de contenido tras depurar la imagen. El lanzamiento publicó la ISO dividida, con 2.450.771.968 bytes en total.', 'Made installer pacman operations modular and fixed content contracts after image pruning. The release shipped split ISO files totaling 2,450,771,968 bytes.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.14', date: '2026-11-12', isoBytes: null,
    sourceCommit: 'a2bb5723382aad979cb9140a662431f42a5fc3da', assetCommit: null,
    isoUrl: null, partsUrl: null, checksumUrl: null, metadataUrl: null, previousTag: 'v0.1.0-alpha.13',
    items: [
      { commits: ['b29b707', '7909e4a'], text: L('O terminal Deetty mantém o modo dropdown ao ser aberto sozinho e abre em janela ao receber comandos ou argumentos. Um wrapper passou a encaminhar aplicativos de terminal para esse modo de janela.', 'O terminal Deetty mantém o modo dropdown quando é aberto sozinho e abre numa janela ao receber comandos ou argumentos. Um wrapper passou a encaminhar aplicações de terminal para esse modo de janela.', 'Deetty mantiene el modo desplegable al abrirse solo y usa una ventana al recibir comandos o argumentos. Un wrapper dirige las aplicaciones de terminal a ese modo de ventana.', 'Deetty stays in dropdown mode when opened alone and uses a window for commands or arguments. A wrapper launches terminal applications in that windowed mode.') },
      { commits: ['9736d49', 'fa9c1a4', '8de18cc'], text: L('Uniformizou o tema escuro e as molduras GTK/Qt, removeu prompts de senha desnecessários para tarefas administrativas no live e desativou o módulo Calamares que dependia de systemd-machine-id-setup.', 'Uniformizou o tema escuro e as molduras GTK/Qt, removeu pedidos de palavra-passe desnecessários para tarefas administrativas no live e desativou o módulo Calamares que dependia de systemd-machine-id-setup.', 'Unificó el tema oscuro y los bordes GTK/Qt, eliminó solicitudes de contraseña innecesarias para tareas administrativas en la sesión live y desactivó el módulo de Calamares que dependía de systemd-machine-id-setup.', 'Unified dark styling and GTK/Qt window frames, removed unnecessary password prompts for live administrative tools, and disabled the Calamares module requiring systemd-machine-id-setup.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.13', date: '2026-11-11', isoBytes: 2463039488,
    sourceCommit: '157617c950e4865a39e403aa89e3d1a63d95548e', assetCommit: null,
    isoUrl: null, partsUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.13/dinx-0.1.0-alpha.13-x86_64.iso.parts.json',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.13/dinx-0.1.0-alpha.13-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.13/dinx-0.1.0-alpha.13-build-metadata.txt', previousTag: 'v0.1.0-alpha.12',
    items: [
      { commits: ['1e7fb3f', 'a3bfedc'], text: L('Introduziu cache de pacotes DINX pré-compilados com sincronização incremental e tornou a inicialização QEMU mais determinística. A smoke de instalação também passou a reproduzir o journal ext4 antes de montar o disco instalado.', 'Introduziu cache de pacotes DINX pré-compilados com sincronização incremental e tornou o arranque QEMU mais determinístico. O smoke de instalação também passou a reproduzir o journal ext4 antes de montar o disco instalado.', 'Introdujo caché de paquetes DINX precompilados con sincronización incremental y determinó el arranque en QEMU. La prueba de instalación reproduce ahora el journal ext4 antes de montar el disco instalado.', 'Added a cache of precompiled DINX packages with incremental synchronization and made QEMU boot deterministic. The install smoke also replays the ext4 journal before mounting the installed disk.') },
      { commits: ['04de6eb', '5bca9d7', 'ffae958'], text: L('Passou a iniciar a sessão live diretamente sob dinit, aguardando o socket seatd antes do greetd e removendo diagnósticos temporários e documentação não essencial da imagem.', 'Passou a iniciar a sessão live diretamente sob dinit, aguardando o socket seatd antes do greetd e removendo diagnósticos temporários e documentação não essencial da imagem.', 'Empezó a iniciar la sesión live directamente bajo dinit, esperando el socket de seatd antes de greetd y retirando diagnósticos temporales y documentación no esencial de la imagen.', 'Started the live session directly under dinit, waited for the seatd socket before greetd, and removed temporary diagnostics and nonessential documentation from the image.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.12', date: '2026-10-31', isoBytes: 1836830720,
    sourceCommit: '56a814575e33bfae6215993972784f11b7dae215', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.12/dinx-0.1.0-alpha.12-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.12/dinx-0.1.0-alpha.12-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.12/dinx-0.1.0-alpha.12-build-metadata.txt', previousTag: 'v0.1.0-alpha.11',
    items: [
      { commits: ['ee37bfb', 'fc0d0a3'], text: L('Recuperou e integrou fontes públicas do desktop, habilitou GLES2 e removeu dependências de fontes privadas no CI. Atualizou Shelly e utilitários enquanto retirava fontes antigas do painel de controle.', 'Recuperou e integrou fontes públicas do ambiente de trabalho, ativou GLES2 e removeu dependências de fontes privadas no CI. Atualizou Shelly e utilitários enquanto retirava fontes antigas do painel de controlo.', 'Recuperó e integró fuentes públicas del escritorio, habilitó GLES2 y eliminó dependencias de fuentes privadas del CI. Actualizó Shelly y utilidades y retiró fuentes antiguas del panel de control.', 'Recovered and integrated public desktop sources, enabled GLES2, and removed private-source CI dependencies. Refreshed Shelly and utilities while removing obsolete control-panel sources.') },
      { commits: ['fa70f3d', '56a8145'], text: L('Reparou o alias de download rolling e tornou a publicação do alias mais resiliente ao atraso de visibilidade da API do GitHub.', 'Reparou o alias de transferência rolling e tornou a sua publicação mais resiliente ao atraso de visibilidade da API do GitHub.', 'Reparó el alias rolling de descarga y su publicación para tolerar retrasos de visibilidad en la API de GitHub.', 'Repaired the rolling download alias and made its publication resilient to GitHub API visibility delays.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.11', date: '2026-10-31', isoBytes: 1836740608,
    sourceCommit: '370135fca522a649f0dc8ab2ed4a4b4a96c5e1cc', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.11/dinx-0.1.0-alpha.11-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.11/dinx-0.1.0-alpha.11-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.11/dinx-0.1.0-alpha.11-build-metadata.txt', previousTag: 'v0.1.0-alpha.10',
    items: [
      { commits: ['db03708', '350d4d4'], text: L('Renovou o desktop e definiu Deetty como terminal principal, com fontes públicas fixadas e compiladas localmente. Reduziu workspaces iniciais em VMs e adicionou perfis gráficos para máquinas virtuais.', 'Renovou o ambiente de trabalho e definiu Deetty como terminal principal, com fontes públicas fixadas e compiladas localmente. Reduziu os espaços de trabalho iniciais em VMs e adicionou perfis gráficos para máquinas virtuais.', 'Renovó el escritorio y estableció Deetty como terminal principal, con fuentes públicas fijadas y compiladas localmente. Redujo los espacios de trabajo iniciales en máquinas virtuales y añadió perfiles gráficos para ellas.', 'Refreshed the desktop and made Deetty the primary terminal, using pinned public sources built locally. Reduced initial VM workspaces and added virtual-machine graphics profiles.') },
      { commits: ['6ed00f7', '370135f', '51936ed'], text: L('Acrescentou builds ISO locais com o builder Artix compartilhado e corrigiu compatibilidade do smoke com rótulos do Calamares e módulos gráficos virtuais.', 'Acrescentou compilações ISO locais com o builder Artix partilhado e corrigiu a compatibilidade do smoke com rótulos do Calamares e módulos gráficos virtuais.', 'Añadió compilaciones ISO locales con el builder Artix compartido y corrigió la compatibilidad de las pruebas con etiquetas de Calamares y módulos gráficos virtuales.', 'Added local ISO builds using the shared Artix builder and fixed smoke compatibility with Calamares labels and virtual GPU module names.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.10', date: '2026-10-29', isoBytes: 1862772736,
    sourceCommit: '3fd3cd036cab7e8fb553e6e5c244b02429f1a18e', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.10/dinx-0.1.0-alpha.10-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.10/dinx-0.1.0-alpha.10-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.10/dinx-0.1.0-alpha.10-build-metadata.txt', previousTag: 'v0.1.0-alpha.9',
    items: [
      { commits: ['a64408f', '2279ee8', 'd047e61'], text: L('Introduziu uma sessão direta Aqueous/Pearl sem fricção de login e tornou Aqueous nativo em dinit. O build também fixou toolchains Zig e ajustes para Seafoam e ZLS.', 'Introduziu uma sessão direta Aqueous/Pearl sem fricção de início de sessão e tornou Aqueous nativo em dinit. A compilação também fixou toolchains Zig e ajustes para Seafoam e ZLS.', 'Introdujo una sesión directa Aqueous/Pearl sin fricción de inicio de sesión y adaptó Aqueous a dinit. La compilación también fijó toolchains Zig y ajustes para Seafoam y ZLS.', 'Introduced a direct Aqueous/Pearl session with less login friction and made Aqueous dinit-native. The build also pinned Zig toolchains and refined Seafoam and ZLS integration.') },
      { commits: ['e361d17', 'f37fb16', '1f44900'], text: L('Ajustou aplicativos Zig e a renderização QEMU, estabilizou a inicialização live e o smoke de primeira inicialização instalada, e documentou caminhos de instalação/Calamares.', 'Ajustou aplicações Zig e a renderização QEMU, estabilizou o arranque live e o smoke da primeira inicialização instalada, e documentou os percursos de instalação/Calamares.', 'Ajustó aplicaciones Zig y la renderización en QEMU, estabilizó el inicio live y la prueba del primer arranque instalado, y documentó los flujos de instalación/Calamares.', 'Adjusted Zig apps and QEMU rendering, stabilized live boot and installed first-boot smoke checks, and clarified installation and Calamares guidance.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.9', date: '2026-10-23', isoBytes: 2008801280,
    sourceCommit: '0d1698a462d5d5486871a7aa17e9b97352ee9404', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.9/dinx-0.1.0-alpha.9-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.9/dinx-0.1.0-alpha.9-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.9/dinx-0.1.0-alpha.9-build-metadata.txt', previousTag: 'v0.1.0-alpha.8',
    items: [
      { commits: ['592b3ca', '74ba802', 'c072866'], text: L('Compactou a ISO para distribuição em um único arquivo, removendo payload genérico e cabeçalhos de build e ajustando opções do SquashFS para xz. O artefato de .9 é menor que o de .8.', 'Compactou a ISO para distribuição num único ficheiro, removendo payload genérico e cabeçalhos de compilação e ajustando as opções do SquashFS para xz. O artefacto da .9 é menor do que o da .8.', 'Compactó la ISO para distribuirla como un solo archivo, retiró contenido genérico y encabezados de compilación y ajustó las opciones de SquashFS para xz. El artefacto de .9 es menor que el de .8.', 'Compacted the ISO into a single downloadable file, pruning generic payload and build headers and fixing SquashFS xz options. The .9 artifact is smaller than .8.') },
      { commits: ['0d1698a', 'f3ebdb8', '0734725'], text: L('Ajustou a montagem da sessão e a ordem de build de dinxpanel/shikane, removendo uma dependência de greeter que não estava disponível.', 'Ajustou a montagem da sessão e a ordem de compilação de dinxpanel/shikane, removendo uma dependência de greeter indisponível.', 'Ajustó la sesión y el orden de compilación de dinxpanel/shikane, y eliminó una dependencia de greeter que no estaba disponible.', 'Adjusted session assembly and dinxpanel/shikane build ordering, and removed an unavailable greeter dependency.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.8', date: '2026-10-21', isoBytes: 2056595456,
    sourceCommit: 'eea66acc83ca26c971ad5407d26dbd32f67d567f', assetCommit: 'c072866777f1d591a25af6cf16ffffd2976ac204',
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.8/dinx-0.1.0-alpha.8-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.8/dinx-0.1.0-alpha.8-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.8/dinx-0.1.0-alpha.8-build-metadata.txt', previousTag: 'v0.1.0-alpha.7',
    items: [
      { commits: ['c1b2468', '9d3b00de', '7993d74'], text: L('Ampliou a qualificação do sistema, integrou assinatura de pacotes e gates de ciclo de vida e passou a registrar snapshots do repositório e metadados do build.', 'Ampliou a qualificação do sistema, integrou assinatura de pacotes e gates do ciclo de vida e passou a registar snapshots do repositório e metadados de compilação.', 'Amplió la cualificación del sistema, integró firma de paquetes y controles del ciclo de vida, y empezó a registrar snapshots del repositorio y metadatos de compilación.', 'Expanded system qualification, added package-signing and lifecycle gates, and recorded repository snapshots and build metadata.') },
      { commits: ['831860a', 'e298d50', 'eea66ac'], text: L('Adicionou firmware de scanner e um editor de imagens, endureceu o tratamento de erros do perfil gaming e completou contratos de checksum para os pacotes e suas fontes.', 'Adicionou firmware de scanner e um editor de imagens, reforçou o tratamento de erros do perfil gaming e completou contratos de checksum para pacotes e respetivas fontes.', 'Añadió firmware de escáner y un editor de imágenes, endureció el manejo de errores del perfil gaming y completó contratos de checksum para paquetes y fuentes.', 'Added scanner firmware and an image editor, hardened gaming-profile error handling, and completed checksum metadata contracts for packages and sources.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.7', date: '2026-10-19', isoBytes: 2770315264,
    sourceCommit: '2d75c880dc05fd25411cbdf39104da0c645050b5', assetCommit: null,
    isoUrl: null, partsUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.7/dinx-0.1.0-alpha.7-x86_64.iso.parts.json',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.7/dinx-0.1.0-alpha.7-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.7/dinx-0.1.0-alpha.7-build-metadata.txt', previousTag: 'v0.1.0-alpha.6',
    items: [
      { commits: ['7565625', '28ea9a9', '051ed6c'], text: L('Endureceu o contrato de particionamento do Calamares, preservando subvolumes Btrfs e oferecendo caminho de instalação lado a lado com Windows, inclusive redução da partição em testes.', 'Reforçou o contrato de particionamento do Calamares, preservando subvolumes Btrfs e oferecendo instalação lado a lado com Windows, incluindo a redução da partição nos testes.', 'Endureció el contrato de particionado de Calamares, conservó subvolúmenes Btrfs y añadió el flujo de instalación junto a Windows, incluida la reducción de particiones en pruebas.', 'Hardened Calamares partitioning, preserved existing Btrfs subvolumes, and added a Windows side-by-side install path including partition shrinking in tests.') },
      { commits: ['7c14891', 'b66db2e', 'b995e19'], text: L('Qualificou a instalação persistente UEFI e corrigiu GRUB para carregar a configuração pelo ESP; acrescentou orientação de hardware e diagnósticos de VA-API ao desktop.', 'Qualificou a instalação persistente UEFI e corrigiu o GRUB para carregar a configuração pelo ESP; acrescentou orientação de hardware e diagnósticos VA-API ao ambiente de trabalho.', 'Cualificó la instalación persistente UEFI y corrigió GRUB para cargar la configuración desde el ESP; añadió orientación de hardware y diagnósticos VA-API al escritorio.', 'Qualified persistent UEFI installation, fixed GRUB to load configuration from the ESP, and added hardware guidance and VA-API diagnostics.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.6', date: '2026-10-18', isoBytes: 2722734080,
    sourceCommit: 'f7bf0448f52dc333f8792cb98ff019d7d57e532b', assetCommit: null,
    isoUrl: null, partsUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.6/dinx-0.1.0-alpha.6-x86_64.iso.parts.json',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.6/dinx-0.1.0-alpha.6-x86_64.iso.sha512', metadataUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.6/dinx-0.1.0-alpha.6-build-metadata.txt', previousTag: 'v0.1.0-alpha.5',
    items: [
      { commits: ['a4e2d88', 'efe73ca', 'f69d12f'], text: L('Adicionou Noctty, um terminal DINX próprio, com Ghostty VT, compatibilidade PTY e verificações de execução, sessão e TUI.', 'Adicionou Noctty, um terminal DINX próprio, com Ghostty VT, compatibilidade PTY e verificações de execução, sessão e TUI.', 'Añadió Noctty, un terminal propio de DINX, con Ghostty VT, compatibilidad PTY y comprobaciones de ejecución, sesión y TUI.', 'Added Noctty, DINX’s own terminal, with Ghostty VT, PTY compatibility, and runtime, session, and TUI qualification.') },
      { commits: ['6bd3d79', '86edd35', 'bc75f16'], text: L('Introduziu uma sessão gaming com repositório lib32 do Artix e reforçou testes de GTK/ícones e contratos de pacotes para o editor NoctEd.', 'Introduziu uma sessão gaming com o repositório lib32 do Artix e reforçou testes GTK/ícones e contratos de pacotes para o editor NoctEd.', 'Introdujo una sesión gaming con el repositorio lib32 de Artix y reforzó las pruebas GTK/iconos y contratos de paquetes del editor NoctEd.', 'Added a gaming session using Artix’s lib32 repository and strengthened GTK/icon and package-contract checks for NoctEd.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.5', date: '2026-10-15', isoBytes: 2332299264,
    sourceCommit: '19534575a23be246c6a6cec3a7beccd969d6b5b4', assetCommit: null,
    isoUrl: null, partsUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.5/dinx-0.1.0-alpha.5-x86_64.iso.parts.json',
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.5/dinx-0.1.0-alpha.5-x86_64.iso.sha512', metadataUrl: null, previousTag: 'v0.1.0-alpha.4',
    items: [
      { commits: ['188c0a2', '3c738ad', '3642708'], text: L('Adicionou MangoWM e BC-250 Control Center e definiu Firefox como navegador padrão, bloqueando sugestões patrocinadas.', 'Adicionou MangoWM e BC-250 Control Center e definiu o Firefox como navegador predefinido, bloqueando sugestões patrocinadas.', 'Añadió MangoWM y BC-250 Control Center y estableció Firefox como navegador predeterminado, bloqueando sugerencias patrocinadas.', 'Added MangoWM and BC-250 Control Center, and made Firefox the default browser with sponsored suggestions disabled.') },
      { commits: ['607b9ac', '59975bb', '10f55d8'], text: L('Ampliou o desktop com VLC, Strawberry, gerenciador de arquivos compactados, Nano e suporte a mídias removíveis; dividiu a ISO em arquivos para publicação.', 'Ampliou o ambiente de trabalho com VLC, Strawberry, gestor de arquivos compactados, Nano e suporte a mídias removíveis; dividiu a ISO em ficheiros para publicação.', 'Amplió el escritorio con VLC, Strawberry, gestor de archivos comprimidos, Nano y soporte para medios extraíbles; dividió la ISO para publicarla.', 'Expanded the desktop with VLC, Strawberry, an archive manager, Nano, and removable-media support; split the ISO into downloadable parts.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.4', date: '2026-10-14', isoBytes: 1975195648,
    sourceCommit: '17c5e76cb375fa60ae9d96cc9b3696a89f45cf70', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.4/dinx-0.1.0-alpha.4-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.4/dinx-0.1.0-alpha.4-x86_64.iso.sha512', metadataUrl: null, previousTag: 'v0.1.0-alpha.3',
    items: [
      { commits: ['5461f8a', 'b9d91d4', 'ead005e'], text: L('Tornou Mango a única sessão live e ocultou sessões Plasma não suportadas do greeter; reduziu movimento e workspaces iniciais para uma experiência mais simples.', 'Tornou Mango a única sessão live e ocultou do greeter as sessões Plasma não suportadas; reduziu movimento e espaços de trabalho iniciais para uma experiência mais simples.', 'Dejó Mango como única sesión live y ocultó del greeter las sesiones Plasma no compatibles; redujo movimiento y espacios de trabajo iniciales para simplificar la experiencia.', 'Made Mango the only live session and hid unsupported Plasma sessions from the greeter; reduced motion and initial workspaces for a simpler first session.') },
      { commits: ['17c5e76', '0fd03c3'], text: L('Corrigiu o launcher de QEMU para localizar PowerShell em instalações Windows e fixou o workflow de release nessa revisão.', 'Corrigiu o launcher QEMU para localizar o PowerShell em instalações Windows e fixou o workflow de release nessa revisão.', 'Corrigió el lanzador de QEMU para localizar PowerShell en instalaciones de Windows y fijó el workflow de publicación a esa revisión.', 'Fixed the QEMU launcher to locate PowerShell on Windows and pinned the release workflow to that revision.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.3', date: '2026-10-14', isoBytes: 1975195648,
    sourceCommit: 'fef2de8eb88739c397ee83ce8e9a82582e911a17', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.3/dinx-0.1.0-alpha.3-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.3/dinx-0.1.0-alpha.3-x86_64.iso.sha512', metadataUrl: null, previousTag: 'v0.1.0-alpha.2',
    items: [
      { commits: ['6bfb9c8', '57f12f2'], text: L('Incluiu um instalador Calamares experimental e acrescentou o KDE Partition Manager à ISO. O release foi fixado ao workflow com instalador.', 'Incluiu um instalador Calamares experimental e acrescentou o KDE Partition Manager à ISO. O release foi fixado ao workflow com instalador.', 'Incluyó un instalador experimental Calamares y KDE Partition Manager en la ISO. El lanzamiento quedó fijado al workflow con instalador.', 'Added an experimental Calamares installer and KDE Partition Manager to the ISO; pinned the release workflow to the installer-enabled build.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.2', date: '2026-10-14', isoBytes: 1497237504,
    sourceCommit: '866cb664d6f1d525c2156ee01d64157fc37cb5ed', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.2/dinx-0.1.0-alpha.2-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.2/dinx-0.1.0-alpha.2-x86_64.iso.sha512', metadataUrl: null, previousTag: 'v0.1.0-alpha.1',
    items: [
      { commits: ['6abd631', '26122d6'], text: L('Corrigiu a evidência do menu de boot: removeu um painel GRUB opaco e passou a capturar o menu de boot em QEMU.', 'Corrigiu a evidência do menu de arranque: removeu um painel GRUB opaco e passou a capturar o menu de arranque em QEMU.', 'Corrigió la evidencia del menú de arranque: retiró un panel GRUB opaco y añadió la captura del menú en QEMU.', 'Fixed boot-menu evidence by removing an opaque GRUB panel and capturing the GRUB menu in QEMU.') },
    ],
  },
  {
    tag: 'v0.1.0-alpha.1', date: '2026-10-14', isoBytes: 1497237504,
    sourceCommit: '42d2b546c85e0baecb01f065cc79f3c80cc16024', assetCommit: null,
    isoUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.1/dinx-0.1.0-alpha.1-x86_64.iso', partsUrl: null,
    checksumUrl: 'https://github.com/rufl/DINX/releases/download/v0.1.0-alpha.1/dinx-0.1.0-alpha.1-x86_64.iso.sha512', metadataUrl: null, previousTag: null,
    items: [
      { commits: ['15db2f7', 'f9058d9', '2440118'], text: L('Lançou a base Artix x86_64 com dinit, perfil DINX, localização inicial em português brasileiro, apps de primeira parte e automação para empacotar ISOs alpha.', 'Lançou a base Artix x86_64 com dinit, perfil DINX, localização inicial em português do Brasil, aplicações próprias e automação para empacotar ISOs alpha.', 'Estableció la base Artix x86_64 con dinit, perfil DINX, localización inicial en portugués brasileño, aplicaciones propias y automatización para empaquetar ISOs alpha.', 'Established the Artix x86_64 base with dinit, a DINX profile, initial Brazilian Portuguese localization, first-party apps, and automated alpha ISO packaging.') },
      { commits: ['19d3ec1', 'e73e29f', '6834cf4'], text: L('Adicionou validação gráfica em QEMU, captura do menu e da sessão live e probes para login do greeter e recuperação do dinit.', 'Adicionou validação gráfica em QEMU, captura do menu e da sessão live e verificações de início de sessão do greeter e recuperação do dinit.', 'Añadió validación gráfica en QEMU, capturas del menú y la sesión live, y comprobaciones de acceso del greeter y recuperación de dinit.', 'Added graphical QEMU validation, boot-menu and live-session captures, and probes for greeter login and dinit recovery.') },
    ],
  },
];

export { releases };
