export type ArchitectureLocale = 'pt-BR' | 'pt-PT' | 'es' | 'en';

type Layer = { index: string; title: string; subtitle: string; detail: string; tags: string[] };
type ArchitectureCopy = {
  title: string; description: string; navLabel: string; eyebrow: string; headline: string; intro: string;
  diagramLabel: string; diagramCaption: string; diagramTopline: string; diagramVersion: string; layersKicker: string; flowKicker: string; decisionsKicker: string; noteKicker: string; layersTitle: string; layersIntro: string;
  layers: Layer[]; flowTitle: string; flowIntro: string; flows: Layer[];
  decisionsTitle: string; decisionsIntro: string; decisions: Layer[];
  boundaryTitle: string; boundary: string; sourceNote: string;
};

const L = (ptBR: ArchitectureCopy, ptPT: ArchitectureCopy, es: ArchitectureCopy, en: ArchitectureCopy): Record<ArchitectureLocale, ArchitectureCopy> => ({ 'pt-BR': ptBR, 'pt-PT': ptPT, es, en });

export const architectureCopy = L(
  {
    title: 'Arquitetura DINX — do boot ao desktop', description: 'Um mapa técnico da DINX: base Artix, dinit, sessão Wayland RediWM, serviços e ferramentas.', navLabel: 'Arquitetura', eyebrow: 'Mapa do sistema · alpha.21', headline: 'Um sistema em camadas.\nUma ideia que flui.', intro: 'DINX junta uma base Artix enxuta, inicialização dinit e uma sessão Wayland própria. O resultado é uma bancada criativa completa sem esconder como as peças se conectam.',
    diagramLabel: 'Diagrama em camadas da arquitetura atual da DINX', diagramCaption: 'Do firmware à sessão gráfica: cada faixa representa uma fronteira de responsabilidade, não uma pilha de processos em proporção.', diagramTopline: 'DINX / MAPA DO SISTEMA', diagramVersion: '0.1.0 · α21', layersKicker: '01 / CAMADAS', flowKicker: '02 / SEQUÊNCIA DE BOOT', decisionsKicker: '03 / INTENÇÃO DE DESIGN', noteKicker: 'NOTA DO SISTEMA', layersTitle: 'A pilha, sem caixas-pretas', layersIntro: 'O caminho principal de uma sessão live, da máquina ao trabalho aberto.',
    layers: [
      { index: '01', title: 'Hardware & firmware', subtitle: 'x86_64 · BIOS / UEFI', detail: 'Imagem live inicializada pelo GRUB do Artix. Firmware AMD, Intel, Broadcom e Realtek acompanha a imagem para ampliar a cobertura de dispositivos.', tags: ['x86_64', 'GRUB live', 'firmware'] },
      { index: '02', title: 'Base Artix', subtitle: 'pacman · rootfs · SquashFS', detail: 'DINX parte do Artix Linux, baseado no Arch. O rootfs reúne pacotes e ferramentas; a ISO live empacota o sistema em SquashFS e inclui Calamares para instalação.', tags: ['Artix Linux', 'pacman', 'Calamares'] },
      { index: '03', title: 'Init & sistema', subtitle: 'dinit · userspawn · metalog', detail: 'dinit coordena serviços sem systemd. Serviços declarados iniciam rede, sessão e dispositivos; metalog recolhe logs e userspawn dá suporte à sessão de utilizador.', tags: ['dinit', 'NetworkManager', 'elogind'] },
      { index: '04', title: 'Sessão gráfica', subtitle: 'Wayland · RediWM', detail: 'RediWM combina compositor Wayland, shell e ferramentas do ambiente. XWayland dá compatibilidade a aplicações X11; Qt 6 Wayland e portais cobrem aplicações nativas e integrações desktop.', tags: ['RediWM', 'XWayland', 'xdg-desktop-portal'] },
      { index: '05', title: 'Serviços de utilizador', subtitle: 'D-Bus · áudio · políticas', detail: 'A sessão usa D-Bus, PipeWire/WirePlumber para áudio, polkit para autorização e NetworkManager para conectividade. Bluetooth e montagem de volumes são serviços integrados.', tags: ['PipeWire', 'WirePlumber', 'BlueZ'] },
      { index: '06', title: 'Ferramentas criativas', subtitle: 'arte · vídeo · áudio · jogos', detail: 'Uma coleção pronta para criar, comunicar, desenvolver e jogar: de Krita, Inkscape e Kdenlive a Godot, Craft Launcher, editores de áudio e utilitários do dia a dia.', tags: ['Krita', 'Kdenlive', 'Godot'] }
    ],
    flowTitle: 'Do power-on ao primeiro pixel', flowIntro: 'Um percurso curto e legível — com serviços explícitos no lugar de uma camada monolítica.',
    flows: [
      { index: 'A', title: 'Boot', subtitle: 'GRUB → kernel → rootfs', detail: 'O firmware entrega o controlo ao GRUB; a imagem inicia o kernel e prepara o sistema live comprimido.', tags: ['BIOS / UEFI', 'SquashFS'] },
      { index: 'B', title: 'Serviços', subtitle: 'dinit → sessão', detail: 'dinit sobe os serviços do sistema, incluindo rede e suporte de sessão. A sessão live entra na conta dinx descartável.', tags: ['dinit', 'seatd', 'elogind'] },
      { index: 'C', title: 'Desktop', subtitle: 'RediWM → apps', detail: 'RediWM abre o desktop Wayland; os serviços de utilizador trazem áudio, integração de ficheiros, portais e aplicações.', tags: ['Wayland', 'D-Bus', 'PipeWire'] }
    ],
    decisionsTitle: 'Escolhas deliberadas', decisionsIntro: 'A arquitetura é uma ferramenta para devolver recursos, clareza e autonomia a quem usa.',
    decisions: [
      { index: '01', title: 'Sem systemd', subtitle: 'dinit como init', detail: 'Um grafo de serviços explícito, orientado a dependências e compatível com a base Artix.', tags: ['serviços visíveis'] },
      { index: '02', title: 'Wayland primeiro', subtitle: 'RediWM como ambiente', detail: 'Compositor, shell e apps integrados num fluxo coeso; XWayland permanece como ponte de compatibilidade.', tags: ['X11 quando precisa'] },
      { index: '03', title: 'Imagem enxuta, uso completo', subtitle: 'live + instalador', detail: 'A sessão live permite experimentar. Calamares trata da instalação; a ISO x86_64 inclui utilitários para arte, multimédia e jogos.', tags: ['experimente antes'] }
    ],
    boundaryTitle: 'Precisão importa', boundary: 'Esta página descreve o perfil da DINX v0.1.0-alpha.21. O perfil inclui firmware AMDGPU, Broadcom, Intel, Radeon e Realtek, mas não fixa a versão exata do pacote do kernel Linux. O hardware suportado depende dos drivers e firmware disponíveis no kernel incluído na imagem.', sourceNote: 'Fonte: perfil ISO DINX e lista de pacotes publicados no repositório. A arquitetura descreve o sistema atual, não versões históricas nem promessas de compatibilidade universal.'
  },
  {
    title: 'Arquitetura DINX — do arranque ao ambiente de trabalho', description: 'Mapa técnico da DINX: base Artix, dinit, sessão Wayland RediWM, serviços e ferramentas.', navLabel: 'Arquitetura', eyebrow: 'Mapa do sistema · alpha.21', headline: 'Um sistema por camadas.\nUma ideia que flui.', intro: 'A DINX combina uma base Artix enxuta, arranque com dinit e uma sessão Wayland própria. O resultado é uma bancada criativa completa, sem esconder como as peças se ligam.',
    diagramLabel: 'Diagrama em camadas da arquitetura atual da DINX', diagramCaption: 'Do firmware à sessão gráfica: cada faixa representa uma fronteira de responsabilidade, não uma pilha de processos em proporção.', diagramTopline: 'DINX / MAPA DO SISTEMA', diagramVersion: '0.1.0 · α21', layersKicker: '01 / CAMADAS', flowKicker: '02 / SEQUÊNCIA DE ARRANQUE', decisionsKicker: '03 / INTENÇÃO DE DESIGN', noteKicker: 'NOTA DO SISTEMA', layersTitle: 'A pilha, sem caixas-pretas', layersIntro: 'O percurso principal de uma sessão live, da máquina ao trabalho aberto.',
    layers: [
      { index: '01', title: 'Hardware e firmware', subtitle: 'x86_64 · BIOS / UEFI', detail: 'Imagem live iniciada pelo GRUB do Artix. Firmware AMD, Intel, Broadcom e Realtek acompanha a imagem para alargar a cobertura de dispositivos.', tags: ['x86_64', 'GRUB live', 'firmware'] },
      { index: '02', title: 'Base Artix', subtitle: 'pacman · rootfs · SquashFS', detail: 'A DINX parte do Artix Linux, baseado no Arch. O rootfs reúne pacotes e ferramentas; a ISO live empacota o sistema em SquashFS e inclui o Calamares para instalação.', tags: ['Artix Linux', 'pacman', 'Calamares'] },
      { index: '03', title: 'Init e sistema', subtitle: 'dinit · userspawn · metalog', detail: 'O dinit coordena serviços sem systemd. Os serviços declarados iniciam rede, sessão e dispositivos; o metalog recolhe registos e o userspawn dá suporte à sessão do utilizador.', tags: ['dinit', 'NetworkManager', 'elogind'] },
      { index: '04', title: 'Sessão gráfica', subtitle: 'Wayland · RediWM', detail: 'O RediWM combina compositor Wayland, shell e ferramentas do ambiente. O XWayland dá compatibilidade a aplicações X11; Qt 6 Wayland e portais cobrem aplicações nativas e integrações desktop.', tags: ['RediWM', 'XWayland', 'xdg-desktop-portal'] },
      { index: '05', title: 'Serviços de utilizador', subtitle: 'D-Bus · áudio · políticas', detail: 'A sessão usa D-Bus, PipeWire/WirePlumber para áudio, polkit para autorização e NetworkManager para conectividade. Bluetooth e montagem de volumes também estão integrados.', tags: ['PipeWire', 'WirePlumber', 'BlueZ'] },
      { index: '06', title: 'Ferramentas criativas', subtitle: 'arte · vídeo · áudio · jogos', detail: 'Uma coleção pronta para criar, comunicar, desenvolver e jogar: de Krita, Inkscape e Kdenlive a Godot, Craft Launcher, editores de áudio e utilitários do dia a dia.', tags: ['Krita', 'Kdenlive', 'Godot'] }
    ],
    flowTitle: 'Do power-on ao primeiro pixel', flowIntro: 'Um percurso curto e legível — com serviços explícitos em vez de uma camada monolítica.',
    flows: [
      { index: 'A', title: 'Arranque', subtitle: 'GRUB → kernel → rootfs', detail: 'O firmware entrega o controlo ao GRUB; a imagem inicia o kernel e prepara o sistema live comprimido.', tags: ['BIOS / UEFI', 'SquashFS'] },
      { index: 'B', title: 'Serviços', subtitle: 'dinit → sessão', detail: 'O dinit inicia os serviços do sistema, incluindo rede e suporte de sessão. A sessão live entra na conta dinx descartável.', tags: ['dinit', 'seatd', 'elogind'] },
      { index: 'C', title: 'Ambiente', subtitle: 'RediWM → apps', detail: 'O RediWM abre o ambiente Wayland; os serviços do utilizador trazem áudio, integração de ficheiros, portais e aplicações.', tags: ['Wayland', 'D-Bus', 'PipeWire'] }
    ],
    decisionsTitle: 'Escolhas deliberadas', decisionsIntro: 'A arquitetura é uma ferramenta para devolver recursos, clareza e autonomia a quem utiliza o sistema.',
    decisions: [
      { index: '01', title: 'Sem systemd', subtitle: 'dinit como init', detail: 'Um grafo de serviços explícito, orientado por dependências e compatível com a base Artix.', tags: ['serviços visíveis'] },
      { index: '02', title: 'Wayland primeiro', subtitle: 'RediWM como ambiente', detail: 'Compositor, shell e aplicações integrados num fluxo coeso; o XWayland mantém a ponte de compatibilidade.', tags: ['X11 quando necessário'] },
      { index: '03', title: 'Imagem enxuta, uso completo', subtitle: 'live + instalador', detail: 'A sessão live permite experimentar. O Calamares trata da instalação; a ISO x86_64 inclui utilitários para arte, multimédia e jogos.', tags: ['experimente antes'] }
    ],
    boundaryTitle: 'Precisão importa', boundary: 'Esta página descreve o perfil DINX v0.1.0-alpha.21. O perfil inclui firmware AMDGPU, Broadcom, Intel, Radeon e Realtek, mas não fixa a versão exata do pacote do kernel Linux. O hardware suportado depende dos controladores e firmware disponíveis no kernel incluído na imagem.', sourceNote: 'Fonte: perfil ISO DINX e lista de pacotes publicados no repositório. A arquitetura descreve o sistema atual, não versões históricas nem promessas de compatibilidade universal.'
  },
  {
    title: 'Arquitectura DINX — del arranque al escritorio', description: 'Mapa técnico de DINX: base Artix, dinit, sesión Wayland RediWM, servicios y herramientas.', navLabel: 'Arquitectura', eyebrow: 'Mapa del sistema · alpha.21', headline: 'Un sistema por capas.\nUna idea que fluye.', intro: 'DINX combina una base Artix ligera, inicio con dinit y una sesión Wayland propia. El resultado es un espacio creativo completo sin ocultar cómo se conectan sus piezas.',
    diagramLabel: 'Diagrama por capas de la arquitectura actual de DINX', diagramCaption: 'Del firmware a la sesión gráfica: cada banda representa un límite de responsabilidad, no una pila de procesos a escala.', diagramTopline: 'DINX / MAPA DEL SISTEMA', diagramVersion: '0.1.0 · α21', layersKicker: '01 / CAPAS', flowKicker: '02 / SECUENCIA DE ARRANQUE', decisionsKicker: '03 / INTENCIÓN DE DISEÑO', noteKicker: 'NOTA DEL SISTEMA', layersTitle: 'La pila, sin cajas negras', layersIntro: 'La ruta principal de una sesión live, desde la máquina hasta el trabajo abierto.',
    layers: [
      { index: '01', title: 'Hardware y firmware', subtitle: 'x86_64 · BIOS / UEFI', detail: 'Imagen live iniciada por GRUB de Artix. La imagen incluye firmware AMD, Intel, Broadcom y Realtek para ampliar la cobertura de dispositivos.', tags: ['x86_64', 'GRUB live', 'firmware'] },
      { index: '02', title: 'Base Artix', subtitle: 'pacman · rootfs · SquashFS', detail: 'DINX parte de Artix Linux, basado en Arch. El rootfs reúne paquetes y herramientas; la ISO live empaqueta el sistema con SquashFS e incluye Calamares para instalar.', tags: ['Artix Linux', 'pacman', 'Calamares'] },
      { index: '03', title: 'Init y sistema', subtitle: 'dinit · userspawn · metalog', detail: 'dinit coordina servicios sin systemd. Los servicios declarados inician red, sesión y dispositivos; metalog recoge registros y userspawn da soporte a la sesión de usuario.', tags: ['dinit', 'NetworkManager', 'elogind'] },
      { index: '04', title: 'Sesión gráfica', subtitle: 'Wayland · RediWM', detail: 'RediWM combina compositor Wayland, shell y herramientas del entorno. XWayland da compatibilidad a aplicaciones X11; Qt 6 Wayland y los portales cubren aplicaciones nativas e integraciones de escritorio.', tags: ['RediWM', 'XWayland', 'xdg-desktop-portal'] },
      { index: '05', title: 'Servicios de usuario', subtitle: 'D-Bus · audio · políticas', detail: 'La sesión usa D-Bus, PipeWire/WirePlumber para audio, polkit para autorización y NetworkManager para conectividad. Bluetooth y montaje de volúmenes también están integrados.', tags: ['PipeWire', 'WirePlumber', 'BlueZ'] },
      { index: '06', title: 'Herramientas creativas', subtitle: 'arte · vídeo · audio · juegos', detail: 'Una colección lista para crear, comunicarse, desarrollar y jugar: de Krita, Inkscape y Kdenlive a Godot, Craft Launcher, editores de audio y utilidades diarias.', tags: ['Krita', 'Kdenlive', 'Godot'] }
    ],
    flowTitle: 'Del encendido al primer píxel', flowIntro: 'Un recorrido breve y legible, con servicios explícitos en lugar de una capa monolítica.',
    flows: [
      { index: 'A', title: 'Arranque', subtitle: 'GRUB → kernel → rootfs', detail: 'El firmware entrega el control a GRUB; la imagen inicia el kernel y prepara el sistema live comprimido.', tags: ['BIOS / UEFI', 'SquashFS'] },
      { index: 'B', title: 'Servicios', subtitle: 'dinit → sesión', detail: 'dinit inicia los servicios del sistema, incluida la red y el soporte de sesión. La sesión live entra en la cuenta temporal dinx.', tags: ['dinit', 'seatd', 'elogind'] },
      { index: 'C', title: 'Escritorio', subtitle: 'RediWM → apps', detail: 'RediWM abre el escritorio Wayland; los servicios de usuario aportan audio, integración de archivos, portales y aplicaciones.', tags: ['Wayland', 'D-Bus', 'PipeWire'] }
    ],
    decisionsTitle: 'Decisiones deliberadas', decisionsIntro: 'La arquitectura devuelve recursos, claridad y autonomía a quien usa el sistema.',
    decisions: [
      { index: '01', title: 'Sin systemd', subtitle: 'dinit como init', detail: 'Un grafo explícito de servicios, orientado a dependencias y compatible con la base Artix.', tags: ['servicios visibles'] },
      { index: '02', title: 'Wayland primero', subtitle: 'RediWM como entorno', detail: 'Compositor, shell y apps integrados en un flujo coherente; XWayland sigue disponible como puente de compatibilidad.', tags: ['X11 cuando hace falta'] },
      { index: '03', title: 'Imagen ligera, uso completo', subtitle: 'live + instalador', detail: 'La sesión live permite probar. Calamares se encarga de instalar; la ISO x86_64 incluye herramientas de arte, multimedia y juegos.', tags: ['prueba antes'] }
    ],
    boundaryTitle: 'La precisión importa', boundary: 'Esta página describe el perfil DINX v0.1.0-alpha.21. El perfil incluye firmware AMDGPU, Broadcom, Intel, Radeon y Realtek, pero no fija la versión exacta del paquete del kernel Linux. El hardware compatible depende de los controladores y firmware disponibles en el kernel incluido en la imagen.', sourceNote: 'Fuente: perfil ISO DINX y lista de paquetes publicada en el repositorio. La arquitectura describe el sistema actual, no versiones históricas ni promesas de compatibilidad universal.'
  },
  {
    title: 'DINX architecture — boot to desktop', description: 'A technical map of DINX: Artix base, dinit, RediWM Wayland session, services, and tools.', navLabel: 'Architecture', eyebrow: 'System map · alpha.21', headline: 'A layered system.\nA creative current.', intro: 'DINX pairs a lean Artix base with dinit startup and a purpose-built Wayland session. The result is a ready-to-create desktop that makes the connections between its parts visible.',
    diagramLabel: 'Layered diagram of the current DINX architecture', diagramCaption: 'From firmware to graphical session: each band marks a responsibility boundary, not a process stack drawn to scale.', diagramTopline: 'DINX / SYSTEM MAP', diagramVersion: '0.1.0 · α21', layersKicker: '01 / LAYERS', flowKicker: '02 / BOOT SEQUENCE', decisionsKicker: '03 / DESIGN INTENT', noteKicker: 'SYSTEM NOTE', layersTitle: 'The stack, without black boxes', layersIntro: 'The main path through a live session, from the machine to work in progress.',
    layers: [
      { index: '01', title: 'Hardware & firmware', subtitle: 'x86_64 · BIOS / UEFI', detail: 'The Artix live GRUB boots the image. AMD, Intel, Broadcom, and Realtek firmware ships in the image to broaden device coverage.', tags: ['x86_64', 'live GRUB', 'firmware'] },
      { index: '02', title: 'Artix base', subtitle: 'pacman · rootfs · SquashFS', detail: 'DINX is built on Artix Linux, itself Arch-based. The root filesystem collects packages and tools; the live ISO packs the system in SquashFS and includes Calamares for installation.', tags: ['Artix Linux', 'pacman', 'Calamares'] },
      { index: '03', title: 'Init & system', subtitle: 'dinit · userspawn · metalog', detail: 'dinit supervises services without systemd. Declared services bring up networking, session support, and devices; metalog collects logs and userspawn supports user sessions.', tags: ['dinit', 'NetworkManager', 'elogind'] },
      { index: '04', title: 'Graphical session', subtitle: 'Wayland · RediWM', detail: 'RediWM combines a Wayland compositor, shell, and desktop tools. XWayland keeps X11 apps available; Qt 6 Wayland and desktop portals connect native apps to desktop services.', tags: ['RediWM', 'XWayland', 'xdg-desktop-portal'] },
      { index: '05', title: 'User services', subtitle: 'D-Bus · audio · policy', detail: 'The session uses D-Bus, PipeWire/WirePlumber for audio, polkit for authorization, and NetworkManager for connectivity. Bluetooth and volume mounting are integrated too.', tags: ['PipeWire', 'WirePlumber', 'BlueZ'] },
      { index: '06', title: 'Creative tools', subtitle: 'art · video · audio · games', detail: 'A ready-to-use collection for making, communicating, building, and playing—from Krita, Inkscape, and Kdenlive to Godot, Craft Launcher, audio editors, and daily utilities.', tags: ['Krita', 'Kdenlive', 'Godot'] }
    ],
    flowTitle: 'From power-on to first pixel', flowIntro: 'A short, legible path—with explicit services instead of one monolithic layer.',
    flows: [
      { index: 'A', title: 'Boot', subtitle: 'GRUB → kernel → rootfs', detail: 'Firmware hands off to GRUB; the image starts the kernel and prepares the compressed live system.', tags: ['BIOS / UEFI', 'SquashFS'] },
      { index: 'B', title: 'Services', subtitle: 'dinit → session', detail: 'dinit starts system services, including networking and session support. The live session enters the disposable dinx account.', tags: ['dinit', 'seatd', 'elogind'] },
      { index: 'C', title: 'Desktop', subtitle: 'RediWM → apps', detail: 'RediWM opens the Wayland desktop; user services bring audio, file integration, portals, and applications online.', tags: ['Wayland', 'D-Bus', 'PipeWire'] }
    ],
    decisionsTitle: 'Deliberate choices', decisionsIntro: 'Architecture is a way to return resources, clarity, and control to the person at the keyboard.',
    decisions: [
      { index: '01', title: 'No systemd', subtitle: 'dinit as init', detail: 'An explicit, dependency-oriented service graph that fits the Artix base.', tags: ['visible services'] },
      { index: '02', title: 'Wayland first', subtitle: 'RediWM as the desktop', detail: 'Compositor, shell, and apps move as one coherent experience; XWayland remains as a compatibility bridge.', tags: ['X11 when needed'] },
      { index: '03', title: 'Lean image, complete use', subtitle: 'live + installer', detail: 'The live session is ready to explore. Calamares handles installation; the x86_64 ISO includes tools for art, media, and games.', tags: ['try before installing'] }
    ],
    boundaryTitle: 'Accuracy matters', boundary: 'This page describes the DINX v0.1.0-alpha.21 profile. It includes AMDGPU, Broadcom, Intel, Radeon, and Realtek firmware, but does not pin an exact Linux kernel package version. Hardware support depends on drivers and firmware available in the kernel shipped in the image.', sourceNote: 'Source: DINX ISO profile and package list published in the repository. This describes the current system, not historical versions or a promise of universal compatibility.'
  }
);
