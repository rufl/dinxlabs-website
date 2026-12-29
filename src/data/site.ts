export const locales = [
  { slug: 'pt-br', code: 'pt-BR' },
  { slug: 'pt-pt', code: 'pt-PT' },
  { slug: 'es', code: 'es' },
  { slug: 'en-us', code: 'en' }
] as const;

export const languages = [
  { code: 'pt-BR', label: 'PT-BR', href: '/pt-br/' },
  { code: 'pt-PT', label: 'PT-PT', href: '/pt-pt/' },
  { code: 'es', label: 'ES', href: '/es/' },
  { code: 'en', label: 'EN-US', href: '/en-us/' }
];


type LocaleCopy = Partial<Record<'pt-BR' | 'pt-PT' | 'es' | 'en', string>>;

const localized = (ptBR: string, ptPT: string, es: string, en: string): LocaleCopy => ({
  'pt-BR': ptBR,
  'pt-PT': ptPT,
  es,
  en
});

export const tools: Array<{
  name: string;
  category: string | string[];
  tag: string;
  mark: string;
  logo: string;
  description?: LocaleCopy;
}> = [
  {
    name: 'HopToDesk',
    category: ['Workflow', 'Web'],
    tag: 'tools',
    mark: 'H',
    logo: '/hoptodesk-icon.png',
    description: localized('Aplicativo de acesso remoto e suporte para conectar-se a outros computadores.', 'Aplicação de acesso remoto e suporte para ligar a outros computadores.', 'Aplicación de acceso remoto y soporte para conectarse a otros equipos.', 'Remote desktop access and support client for connecting to other computers.')
  },
  {
    name: 'FormPortal',
    category: ['Workflow', 'Desktop & Tools'],
    tag: 'tools',
    mark: 'F',
    logo: '/formportal-icon.png',
    description: localized('Instale, abra, atualize e reverta aplicativos da família Form.', 'Instale, abra, atualize e reverta aplicações da família Form.', 'Instala, abre, actualiza y revierte aplicaciones de la familia Form.', 'Install, open, update and roll back Form family apps.')
  },
  {
    name: 'Craft Launcher',
    category: ['3D', 'Criação'],
    tag: 'create',
    mark: 'C',
    logo: '/craft-launcher-icon.svg',
    description: localized('Launcher ArtCraft para instalar e iniciar aplicativos do conjunto Craft App Suite.', 'Launcher ArtCraft para instalar e iniciar aplicações do conjunto Craft App Suite.', 'Lanzador ArtCraft para instalar e iniciar aplicaciones de Craft App Suite.', 'ArtCraft Launcher for installing and launching Craft App Suite applications.')
  },
  {
    name: 'GParted',
    category: ['Desktop & Tools', 'Workflow'],
    tag: 'tools',
    mark: 'G',
    logo: '/gparted-icon.svg',
    description: localized('Editor gráfico de partições para criar, reorganizar e redimensionar partições de disco.', 'Editor gráfico de partições para criar, reorganizar e redimensionar partições de disco.', 'Editor gráfico de particiones para crear, reorganizar y redimensionar particiones de disco.', 'Graphical partition editor for creating, reorganizing and resizing disk partitions.')
  },
  {
    name: 'Octopi',
    category: ['Desktop & Tools', 'Workflow'],
    tag: 'tools',
    mark: 'O',
    logo: '/octopi-icon.svg',
    description: localized('Gestor gráfico de pacotes para sistemas Arch Linux e derivados.', 'Gestor gráfico de pacotes para sistemas Arch Linux e derivados.', 'Gestor gráfico de paquetes para sistemas Arch Linux y derivados.', 'Graphical package manager for Arch Linux systems and derivatives.')
  },
  {
    name: 'Firewall Config',
    category: ['Desktop & Tools', 'Workflow'],
    tag: 'tools',
    mark: 'F',
    logo: '/firewall-config-icon.svg',
    description: localized('Interface gráfica para configurar o firewalld e gerir zonas e serviços de rede.', 'Interface gráfica para configurar o firewalld e gerir zonas e serviços de rede.', 'Interfaz gráfica para configurar firewalld y gestionar zonas y servicios de red.', 'Graphical interface for configuring firewalld and managing network zones and services.')
  },
  {
    name: 'RediWM',
    category: 'Desktop & Tools',
    tag: 'shell',
    mark: 'R',
    logo: '/rediwm-logo.svg',
    description: {
      'pt-BR': 'Compositor Wayland escrito em Zig, com shell e apps do dia a dia no mesmo processo.',
      'pt-PT': 'Compositor Wayland escrito em Zig, com shell e aplicações do dia a dia no mesmo processo.',
      es: 'Compositor Wayland escrito en Zig, con shell y apps cotidianas en el mismo proceso.',
      en: 'Wayland compositor written in Zig, with a shell and everyday apps built into one process.'
    }
  },
  { name: 'RediWM Files', category: ['Desktop & Tools', 'Arquivos'], tag: 'tools', mark: 'F', logo: '/rediwm-files.png', description: localized('Gerenciador de arquivos do RediWM para navegar e organizar arquivos e pastas; vem integrado ao desktop.', 'Gestor de ficheiros do RediWM para explorar e organizar ficheiros e pastas; vem integrado no desktop.', 'Gestor de archivos de RediWM para explorar y organizar archivos y carpetas; viene integrado en el escritorio.', 'RediWM file manager for browsing and organizing files and folders; bundled with the desktop.') },
  { name: 'RediTerm', category: ['Desktop & Tools', 'Workflow'], tag: 'tools', mark: 'T', logo: '/rediwm-terminal.png', description: localized('Terminal do RediWM para executar comandos e aplicativos de texto; vem integrado ao desktop.', 'Terminal do RediWM para executar comandos e aplicações de texto; vem integrado no desktop.', 'Terminal de RediWM para ejecutar comandos y aplicaciones de texto; viene integrado en el escritorio.', 'RediWM terminal for commands and text-based apps; bundled with the desktop.') },
  { name: 'Atlas', category: 'Desktop & Tools', tag: 'tools', mark: 'A', logo: '/atlas-logo.svg', description: localized('Gestor gráfico de pacotes focado em Arch que audita PKGBUILDs do AUR, permissões do Flatpak, ficheiros .pacnew e segurança dos mirrors.', 'Gestor gráfico de pacotes focado em Arch que audita PKGBUILDs do AUR, permissões do Flatpak, ficheiros .pacnew e segurança dos mirrors.', 'Gestor gráfico de paquetes centrado en Arch que audita PKGBUILD del AUR, permisos de Flatpak, archivos .pacnew y seguridad de los mirrors.', 'Arch-focused GUI package manager that audits AUR PKGBUILDs, Flatpak permissions, .pacnew files and mirror safety.') },
  { name: 'Ibis Office', category: 'Office', tag: 'work', mark: 'I', logo: '/ibis-office-icon.svg', description: localized('Suite de escritório de código aberto, escrita em Rust e GPUI, para abrir, editar e salvar DOCX, XLSX e PPTX, além de visualizar e editar desenhos do Visio (.vsdx).', 'Suite de escritório de código aberto, escrita em Rust e GPUI, para abrir, editar e guardar DOCX, XLSX e PPTX, além de visualizar e editar desenhos do Visio (.vsdx).', 'Suite ofimática de código abierto, escrita en Rust y GPUI, para abrir, editar y guardar DOCX, XLSX y PPTX, además de visualizar y editar dibujos de Visio (.vsdx).', 'Open-source office suite built with Rust and GPUI for opening, editing and saving DOCX, XLSX and PPTX, plus viewing and editing Visio drawings (.vsdx).') },
  {
    name: 'Godot',
    category: ['Criação', '3D'],
    tag: 'create',
    mark: 'G',
    logo: 'https://cdn.simpleicons.org/godotengine',
    description: {
      'pt-BR': 'Motor de jogos 2D e 3D livre e de código aberto, com cenas, scripts e exportação multiplataforma.',
      'pt-PT': 'Motor de jogos 2D e 3D livre e de código aberto, com cenas, scripts e exportação multiplataforma.',
      es: 'Motor de juegos 2D y 3D libre y de código abierto, con escenas, scripts y exportación multiplataforma.',
      en: 'Free and open-source 2D and 3D game engine with scenes, scripting and cross-platform export.'
    }
  },
  {
    name: 'Pixelorama',
    category: ['Arte', 'Criação'],
    tag: 'create',
    mark: 'P',
    logo: '/pixelorama-favicon.ico',
    description: {
      'pt-BR': 'Editor de sprites e pixel art livre e de código aberto, com animação, camadas e ferramentas de tiles.',
      'pt-PT': 'Editor de sprites e pixel art livre e de código aberto, com animação, camadas e ferramentas de tiles.',
      es: 'Editor de sprites y pixel art libre y de código abierto, con animación, capas y herramientas de tiles.',
      en: 'Free and open-source pixel art sprite editor with animation, layers and tile tools.'
    }
  },
  {
    name: 'Vengi VoxEdit',
    category: ['3D', 'Criação'],
    tag: 'create',
    mark: 'V',
    logo: '/vengi-voxedit-icon.png',
    description: {
      'pt-BR': 'Ferramentas voxel livres para editar, animar, capturar e converter assets em vários formatos.',
      'pt-PT': 'Ferramentas voxel livres para editar, animar, capturar e converter assets em vários formatos.',
      es: 'Herramientas voxel libres para editar, animar, capturar y convertir assets en varios formatos.',
      en: 'Free voxel tools for editing, animating, capturing and converting assets across formats.'
    }
  },
  {
    name: 'LibreWolf',
    category: 'Web',
    tag: 'everyday',
    mark: 'L',
    logo: 'https://cdn.simpleicons.org/librewolf',
    description: {
      'pt-BR': 'Navegador baseado no Firefox, com foco em privacidade, menos telemetria e padrões de segurança endurecidos.',
      'pt-PT': 'Navegador baseado no Firefox, com foco na privacidade, menos telemetria e padrões de segurança reforçados.',
      es: 'Navegador basado en Firefox, centrado en privacidad, menos telemetría y ajustes de seguridad reforzados.',
      en: 'Firefox-based browser focused on privacy, reduced telemetry and hardened security defaults.'
    }
  },
  { name: 'BeeModel', category: '3D', tag: 'create', mark: 'B', logo: '/beemodel-icon.png', description: localized('Ferramenta de modelagem 3D enxuta, escrita inteiramente em assembly x86-64, para fluxos de trabalho diretos e de baixo nível.', 'Ferramenta de modelação 3D enxuta, escrita inteiramente em assembly x86-64, para fluxos de trabalho diretos e de baixo nível.', 'Herramienta de modelado 3D ligera, escrita completamente en ensamblador x86-64, para flujos de trabajo directos y de bajo nivel.', 'Lean 3D modeling tool written entirely in x86-64 assembly for direct, low-level workflows.') },
  {     name: 'Krita',
    category: ['Arte', 'Criação'], tag: 'create', mark: 'K', logo: 'https://cdn.simpleicons.org/krita', description: localized('Programa de pintura digital livre e de código aberto, com pincéis, camadas, animação e gestão de recursos.', 'Aplicação de pintura digital livre e de código aberto, com pincéis, camadas, animação e gestão de recursos.', 'Programa de pintura digital libre y de código abierto, con pinceles, capas, animación y gestión de recursos.', 'Free and open-source digital painting program with brushes, layers, animation and resource management.') },
  { name: 'Patchy', category: 'Arte', tag: 'tools', mark: 'P', logo: '/patchy-logo-folded.svg', description: localized('Editor de imagens de código aberto focado em compatibilidade com PSD e fluxos de trabalho familiares aos usuários do Adobe Photoshop.', 'Editor de imagens de código aberto focado na compatibilidade com PSD e em fluxos de trabalho familiares aos utilizadores do Adobe Photoshop.', 'Editor de imágenes de código abierto centrado en la compatibilidad con PSD y en flujos de trabajo familiares para usuarios de Adobe Photoshop.', 'Open-source image editor focused on PSD compatibility and workflows familiar to Adobe Photoshop users.') },
  { name: 'Paint.software', category: 'Arte', tag: 'create', mark: 'P', logo: '/paint-software-logo.png', description: localized('Clone de código aberto do Paint.NET para Linux, construído com C++ e Qt6, com camadas, efeitos e ajustes.', 'Clone de código aberto do Paint.NET para Linux, construído com C++ e Qt6, com camadas, efeitos e ajustes.', 'Clon de código abierto de Paint.NET para Linux, construido con C++ y Qt6, con capas, efectos y ajustes.', 'Open-source Paint.NET clone for Linux, built with C++ and Qt6, with layers, effects and adjustments.') },
  { name: 'Amberol', category: 'Áudio', tag: 'sound', mark: 'A', logo: '/amberol-logo.svg', description: localized('Leitor de música simples para ficheiros locais, com interface adaptativa, fila por arrastar e largar, aleatório, repetição e integração MPRIS.', 'Leitor de música simples para ficheiros locais, com interface adaptativa, fila por arrastar e largar, aleatório, repetição e integração MPRIS.', 'Reproductor de música sencillo para archivos locales, con interfaz adaptable, cola mediante arrastrar y soltar, aleatorio, repetición e integración MPRIS.', 'Simple music player for local files with an adaptive UI, drag-and-drop queueing, shuffle, repeat and MPRIS integration.') },
  {     name: 'Tinycorder',
    category: ['Vídeo', 'Captura'], tag: 'media', mark: 'T', logo: '/tinycorder-icon.svg', description: localized('Software livre para gravação e transmissão ao vivo, com cenas, fontes, mixer e controle de produção.', 'Software livre para gravação e transmissão em direto, com cenas, fontes, mixer e controlo de produção.', 'Software libre para grabación y transmisión en directo, con escenas, fontes, mezclador y control de producción.', 'Free and open-source recording and live streaming software with scenes, sources, mixer and production controls.') },
  { name: 'Open Audio Editor', category: 'Áudio', tag: 'sound', mark: 'O', logo: 'https://raw.githubusercontent.com/glenwrhodes/open-audio-editor/main/resources/icon-512.png', description: localized('Editor de áudio gratuito e de código aberto para Windows, macOS e Linux. Interface minimalista, edição em waveform e espectro, 31 efeitos, gravação e exportação em diversos formatos (WAV, FLAC, MP3, AAC, Ogg Vorbis, Opus).', 'Éditeur audio gratuit et open-source pour Windows, macOS et Linux. Interface minimaliste, édition en waveform et spectre, 31 effets, enregistrement et exportation dans divers formats (WAV, FLAC, MP3, AAC, Ogg Vorbis, Opus).', 'Editor de audio gratuito y de código abierto para Windows, macOS y Linux. Interfaz minimalista, edición en waveform y espectro, 31 efectos, grabación y exportación en diversos formatos (WAV, FLAC, MP3, AAC, Ogg Vorbis, Opus).', 'Free and open-source audio editor for Windows, macOS and Linux. Minimalist interface, waveform and spectral editing, 31 effects, recording and export to various formats (WAV, FLAC, MP3, AAC, Ogg Vorbis, Opus).') },
  { name: 'FaderFrame', category: ['Áudio', 'Criação'], tag: 'sound', mark: 'F', logo: 'https://raw.githubusercontent.com/BurningTreeC/faderframe/main/packaging/icons/io.github.BurningTreeC.FaderFrame.svg', description: localized('DAW multifaixa para gravação, edição, mixagem e masterização, com MIDI, instrumentos virtuais e suporte a plugins.', 'DAW multifaixa para gravação, edição, mistura e masterização, com MIDI, instrumentos virtuais e suporte a plugins.', 'DAW multipista para grabar, editar, mezclar y masterizar, con MIDI, instrumentos virtuales y compatibilidad con plugins.', 'Multitrack DAW for recording, editing, mixing and mastering, with MIDI, virtual instruments and plugin support.') },
  {     name: 'Kdenlive',
    category: ['Vídeo', 'Criação'], tag: 'media', mark: 'K', logo: 'https://cdn.simpleicons.org/kdenlive', description: localized('Editor de vídeo não linear livre, com múltiplas faixas, efeitos, transições, proxies e titulação.', 'Editor de vídeo não linear livre, com múltiplas faixas, efeitos, transições, proxies e titulação.', 'Editor de vídeo no lineal libre, con varias pistas, efectos, transiciones, proxies y títulos.', 'Free non-linear video editor with multi-track timelines, effects, transitions, proxies and titles.') },
  {     name: 'Inkscape',
    category: ['Arte', 'Criação'], tag: 'create', mark: 'I', logo: 'https://cdn.simpleicons.org/inkscape', description: localized('Editor vetorial livre para criar ilustrações, logótipos, diagramas, ícones e tipografia em SVG.', 'Editor vetorial livre para criar ilustrações, logótipos, diagramas, ícones e tipografia em SVG.', 'Editor vectorial libre para crear ilustraciones, logotipos, diagramas, iconos y tipografía en SVG.', 'Free vector graphics editor for SVG illustration, logos, diagrams, icons and typography.') },
  { name: 'Video Trimmer', category: 'Vídeo', tag: 'media', mark: 'V', logo: '/video-trimmer-icon.svg', description: localized('Aplicação simples para cortar vídeos rapidamente, sem reencodificar o arquivo inteiro.', 'Aplicação simples para cortar vídeos rapidamente, sem recodificar o ficheiro inteiro.', 'Aplicación sencilla para recortar vídeos rápidamente sin recodificar el archivo completo.', 'Simple video trimmer for cutting clips quickly without re-encoding the entire file.') },
  { name: 'qBittorrent', category: 'Workflow', tag: 'tools', mark: 'q', logo: 'https://cdn.simpleicons.org/qbittorrent', description: localized('Cliente BitTorrent livre e de código aberto, escrito em C++ e Qt, com busca, gestão de torrents, RSS, controlo remoto e sem anúncios.', 'Cliente BitTorrent livre e de código aberto, escrito em C++ e Qt, com pesquisa, gestão de torrents, RSS, controlo remoto e sem anúncios.', 'Cliente BitTorrent libre y de código abierto, escrito en C++ y Qt, con búsqueda, gestión de torrents, RSS, control remoto y sin anuncios.', 'Free and open-source BitTorrent client written in C++ and Qt, with search, torrent management, RSS, remote control and no ads.') },
  { name: 'Cine', category: 'Vídeo', tag: 'media', mark: 'C', logo: '/cine-logo.svg', description: localized('Leitor de vídeo com interface limpa e motor de alto desempenho baseado em MPV, com controlo de áudio, legendas, brilho, contraste e zoom.', 'Leitor de vídeo com interface limpa e motor de alto desempenho baseado em MPV, com controlo de áudio, legendas, brilho, contraste e zoom.', 'Reproductor de vídeo con interfaz limpia y motor de alto rendimiento basado en MPV, con controles de audio, subtítulos, brillo, contraste y zoom.', 'Video player with a clean interface and high-performance MPV-based engine, with audio, subtitle, brightness, contrast and zoom controls.') },
  { name: 'OxyBrush', category: '3D', tag: 'create', mark: 'O', logo: '/oxybrush-icon.svg', description: localized('Estúdio leve e responsivo de escultura 3D orgânica para desktop, criado para velocidade e estabilidade. Multirresolução densa e 17 ferramentas dedicadas.', 'Estúdio leve e responsivo de escultura 3D orgânica para desktop, criado para velocidade e estabilidade. Multirresolução densa e 17 ferramentas dedicadas.', 'Estudio ligero y responsivo de escultura 3D orgánica para escritorio, creado para ofrecer velocidad y estabilidad. Multirresolución densa y 17 herramientas dedicadas.', 'Lightweight, responsive desktop studio for organic 3D sculpting, built for speed and stability. Dense multiresolution and 17 dedicated tools.') },
  { name: 'Greycard', category: 'Arte', tag: 'create', mark: 'G', logo: '/greycard-logo.svg', description: localized('Um editor RAW gratuito e de código aberto que funciona como a câmera captou. Sem assinatura, sem conta.', 'Um editor RAW gratuito e de código aberto que funciona como a câmara captou. Sem subscrição, sem conta.', 'Un editor RAW gratuito y de código abierto que funciona tal como lo captó la cámara. Sin suscripción, sin cuenta.', 'A free, open-source raw editor that works on light as the camera caught it. No subscription, no account needed.') },
  { name: '7zipl', category: 'Arquivos', tag: 'tools', mark: '7', logo: '/7zipl-logo.svg', description: localized('Gestor de arquivos Linux em GTK 4 para navegar, criar, extrair e editar arquivos, usando a biblioteca 7-Zip do sistema.', 'Gestor de ficheiros Linux em GTK 4 para navegar, criar, extrair e editar ficheiros, usando a biblioteca 7-Zip do sistema.', 'Gestor de archivos para Linux en GTK 4 para explorar, crear, extraer y editar archivos, usando la biblioteca 7-Zip del sistema.', 'GTK 4 Linux file manager for browsing, creating, extracting and editing archives through the 7-Zip library provided by the system.') },
  { name: 'Notepad Studio', category: 'Desktop & Tools', tag: 'work', mark: 'N', logo: '/notepad-studio-icon.png', description: localized('Editor de texto multiplataforma inspirado no Notepad++, escrito em Rust - rápido, baixo consumo de memória, IA opcional e sem bloat.', 'Editor de texto multiplataforma inspirado no Notepad++, escrito em Rust - rápido, baixo consumo de memória, IA opcional e sem bloat.', 'Editor de texto multiplataforma inspirado en Notepad++, escrito en Rust: rápido, bajo consumo de memoria, IA opcional y sin bloat.', 'Cross-platform Notepad++-inspired text editor written in Rust - fast, low memory use, optional AI and no bloat.') },
  { name: 'Pragtical', category: ['Editor', 'Desktop & Tools'], tag: 'work', mark: 'P', logo: 'https://raw.githubusercontent.com/pragtical/pragtical/v3.16.0/resources/icons/logo.svg', description: localized('Editor de código leve e pragmático, com extensões e temas em Lua.', 'Editor de código leve e pragmático, com extensões e temas em Lua.', 'Editor de código ligero y pragmático, con extensiones y temas en Lua.', 'Lightweight, pragmatic code editor with Lua plugins and themes.') },
  { name: 'PiG', category: ['AI', 'Workflow'], tag: 'tools', mark: 'P', logo: 'https://pi-in-go.dev/pig-favicon.svg', description: localized('Agente de programação para terminal, port do Pi em Go e distribuído como binário nativo sem exigir Node.js.', 'Agente de programação para terminal, port do Pi em Go e distribuído como binário nativo sem exigir Node.js.', 'Agente de programación para terminal, port de Pi en Go y distribuido como binario nativo sin requerir Node.js.', 'Terminal coding agent: a Go port of Pi distributed as a native binary without requiring Node.js.') },
  { name: 'Splay', category: ['Coding', 'Workflow'], tag: 'work', mark: 'S', logo: 'https://raw.githubusercontent.com/splay-sh/splay/main/assets/icons/com.penberg.splay.ui.svg', description: localized('Gestor de workspaces para executar agentes de programação em paralelo, com worktrees Git isoladas e sessões de terminal persistentes em GTK 4 ou pela linha de comando.', 'Gestor de workspaces para executar agentes de programação em paralelo, com worktrees Git isoladas e sessões de terminal persistentes em GTK 4 ou pela linha de comandos.', 'Gestor de espacios de trabajo para ejecutar agentes de programación en paralelo, con worktrees Git aislados y sesiones de terminal persistentes desde GTK 4 o la línea de comandos.', 'Workspace manager for running coding agents in parallel, with isolated Git worktrees and persistent terminal sessions in GTK 4 or the command line.') },
  { name: 'Sessions', category: 'Workflow', tag: 'tools', mark: 'S', logo: '/sessions-logo.svg', description: localized('O Sessions é um temporizador visual simples, criado especificamente para a técnica Pomodoro, ajudando você a manter a produtividade com sessões focadas e pausas regulares.', 'O Sessions é um temporizador visual simples, criado especificamente para a técnica Pomodoro, ajudando a manter a produtividade com sessões focadas e pausas regulares.', 'Sessions es un temporizador visual sencillo, diseñado específicamente para la técnica Pomodoro, que ayuda a mantener la productividad con sesiones enfocadas y descansos regulares.', 'Sessions is a simple visual timer application designed specifically for the pomodoro technique, helping you stay productive by breaking work into focused sessions with regular breaks.') },
  { name: 'LocalSend', category: 'Workflow', tag: 'tools', mark: 'L', logo: 'https://cdn.simpleicons.org/localsend', description: localized('Compartilhamento de arquivos livre e multiplataforma na rede local, sem conta, nuvem ou servidor central.', 'Partilha de ficheiros livre e multiplataforma na rede local, sem conta, nuvem ou servidor central.', 'Compartición de archivos libre y multiplataforma en la red local, sin cuenta, nube ni servidor central.', 'Free cross-platform file sharing over the local network, with no account, cloud or central server.') },
   { name: 'Arandu', category: 'AI', tag: 'tools', mark: 'A', logo: '/arandu-logo.png', description: localized('Aplicativo para gerenciar modelos GGUF e iniciar o llama.cpp, com integração ao Hugging Face, monitor de hardware, chat nativo e presets de execução.', 'Aplicação para gerir modelos GGUF e iniciar o llama.cpp, com integração com o Hugging Face, monitorização de hardware, chat nativo e predefinições de execução.', 'Aplicación para gestionar modelos GGUF e iniciar llama.cpp, con integración con Hugging Face, monitorización de hardware, chat nativo y ajustes predefinidos de ejecución.', 'Desktop app for managing GGUF models and launching llama.cpp, with Hugging Face integration, hardware monitoring, native chat and launch presets.') },
  { name: 'Por-AI', category: 'AI', tag: 'tools', mark: 'P', logo: '/por-ai-logo.svg', description: localized('Aplicativo GTK4 para conversar com modelos do OpenRouter e da Maritaca AI, com histórico local, streaming, anexos, multimodalidade e busca na web.', 'Aplicação GTK4 para conversar com modelos do OpenRouter e da Maritaca AI, com histórico local, streaming, anexos, multimodalidade e pesquisa na web.', 'Aplicación GTK4 para chatear con modelos de OpenRouter y Maritaca AI, con historial local, streaming, archivos adjuntos, multimodalidad y búsqueda web.', 'GTK4 app for chatting with OpenRouter and Maritaca AI models, with local history, streaming, attachments, multimodal input and web search.') },
  {     name: 'Atrium',
    category: ['Web', 'Workflow'], tag: 'tools', mark: 'T', logo: 'https://github.com/dfuchss/atrium/raw/main/app/src-tauri/icons/src/atrium.svg', description: localized('Agregador de mensagens para desktop, feito com Tauri 2, com serviços isolados, workspaces, notificações e modo local sem conta ou sincronização opcional com servidor Ferdium.', 'Agregador de mensagens para desktop, feito com Tauri 2, com serviços isolados, workspaces, notificações e modo local sem conta ou sincronização opcional com servidor Ferdium.', 'Agregador de mensajes para escritorio, creado con Tauri 2, con servicios aislados, espacios de trabajo, notificaciones, modo local sin cuenta y sincronización opcional con un servidor Ferdium.', 'Lightweight messenger aggregator for desktop, built with Tauri 2, with isolated services, workspaces, notifications, accountless local mode and optional Ferdium server sync.') },
  { name: 'Pori', category: 'Desktop & Tools', tag: 'tools', mark: 'P', logo: '/pori-logo.webp', description: localized('Ferramenta desktop Linux que cria e ativa unidades systemd .mount para montar discos locais de forma persistente, sem editar manualmente o /etc/fstab.', 'Ferramenta desktop Linux que cria e ativa unidades systemd .mount para montar discos locais de forma persistente, sem editar manualmente o /etc/fstab.', 'Herramienta de escritorio Linux que crea y activa unidades systemd .mount para montar discos locales de forma persistente, sin editar manualmente /etc/fstab.', 'Linux desktop tool that creates and enables systemd .mount units for persistent local-disk mounts without manually editing /etc/fstab.') }
];

// Curated everyday-first order; this is a presentation choice, not usage telemetry.
const appUsageOrder = [
  'RediWM',
  'RediWM Files',
  'RediTerm',
  'LibreWolf',
  'Ibis Office',
  'FormPortal',
  'Octopi',
  'Atlas',
  'Pori',
  'GParted',
  '7zipl',
  'LocalSend',
  'qBittorrent',
  'Atrium',
  'Sessions',
  'HopToDesk',
  'Firewall Config',
  'Amberol',
  'Cine',
  'Video Trimmer',
  'Kdenlive',
  'Tinycorder',
  'Open Audio Editor',
  'FaderFrame',
  'Notepad Studio',
  'Pragtical',
  'Splay',
  'Inkscape',
  'Krita',
  'Pixelorama',
  'Paint.software',
  'Patchy',
  'Greycard',
  'Godot',
  'Craft Launcher',
  'BeeModel',
  'Vengi VoxEdit',
  'OxyBrush',
  'Arandu',
  'Por-AI',
  'PiG'
] as const;
const appUsageRank = new Map(appUsageOrder.map((name, index) => [name, index]));
tools.sort((a, b) => appUsageRank.get(a.name)! - appUsageRank.get(b.name)!);

export const toolFormats = [
  { format: 'DOCX', tool: 'Ibis Office', tone: 'blue' },
  { format: 'XLSX', tool: 'Ibis Office', tone: 'green' },
  { format: 'PPTX', tool: 'Ibis Office', tone: 'orange' },
  { format: 'VSDX', tool: 'Ibis Office', tone: 'violet' },
  { format: 'DOCM', tool: 'Ibis Office', tone: 'blue' },
  { format: 'XLSM', tool: 'Ibis Office', tone: 'green' },
  { format: 'PPTM', tool: 'Ibis Office', tone: 'orange' },
  { format: 'CSV', tool: 'Ibis Office', tone: 'slate' },
  { format: 'PSD', tool: 'Patchy', tone: 'blue' },
  { format: 'KRA', tool: 'Krita', tone: 'violet' },
  { format: 'ORA', tool: 'Krita', tone: 'green' },
  { format: 'TIFF', tool: 'Krita', tone: 'slate' },
  { format: 'WEBP', tool: 'Krita', tone: 'orange' },
  { format: 'PDN', tool: 'Paint.software', tone: 'blue' },
  { format: 'PSW', tool: 'Paint.software', tone: 'violet' },
  { format: 'SVG', tool: 'Inkscape', tone: 'green' },
  { format: 'SVGZ', tool: 'Inkscape', tone: 'slate' },
  { format: 'EPS', tool: 'Inkscape', tone: 'orange' },
  { format: 'PDF', tool: 'Inkscape', tone: 'violet' },
  { format: 'AI', tool: 'Inkscape', tone: 'blue' },
  { format: 'VSD', tool: 'Inkscape', tone: 'green' },
  { format: 'RAW', tool: 'Greycard', tone: 'slate' },
  { format: '7Z', tool: '7zipl', tone: 'orange' },
  { format: 'ZIP', tool: '7zipl', tone: 'blue' },
  { format: 'TAR', tool: '7zipl', tone: 'green' },
  { format: 'RAR', tool: '7zipl', tone: 'violet' },
  { format: 'ISO', tool: '7zipl', tone: 'slate' },
  { format: 'MP4', tool: 'Cine', tone: 'violet' },
  { format: 'MKV', tool: 'Kdenlive', tone: 'blue' },
  { format: 'MOV', tool: 'Kdenlive', tone: 'green' },
  { format: 'WEBM', tool: 'Kdenlive', tone: 'orange' },
  { format: 'KDENLIVE', tool: 'Kdenlive', tone: 'slate' },
  { format: 'PNG', tool: 'Pixelorama', tone: 'green' },
  { format: 'GIF', tool: 'Pixelorama', tone: 'orange' },
  { format: 'APNG', tool: 'Pixelorama', tone: 'violet' },
  { format: 'VOX', tool: 'Vengi VoxEdit', tone: 'orange' },
  { format: 'QBT', tool: 'Vengi VoxEdit', tone: 'blue' },
  { format: 'VXM', tool: 'Vengi VoxEdit', tone: 'green' },
  { format: 'KVX', tool: 'Vengi VoxEdit', tone: 'slate' },
  { format: 'BEES', tool: 'BeeModel', tone: 'violet' },
  { format: 'GD', tool: 'Godot', tone: 'blue' },
  { format: 'TSCN', tool: 'Godot', tone: 'green' },
  { format: 'TRES', tool: 'Godot', tone: 'orange' },
  { format: 'GODOT', tool: 'Godot', tone: 'slate' },
  { format: 'TXT', tool: 'Notepad Studio', tone: 'blue' },
  { format: 'MD', tool: 'Notepad Studio', tone: 'green' },
  { format: 'JSON', tool: 'Notepad Studio', tone: 'orange' },
  { format: 'YAML', tool: 'Notepad Studio', tone: 'violet' },
  { format: 'TOML', tool: 'Notepad Studio', tone: 'slate' },
  { format: 'XML', tool: 'Notepad Studio', tone: 'blue' },
  { format: 'HTML', tool: 'Notepad Studio', tone: 'green' },
  { format: 'CSS', tool: 'Notepad Studio', tone: 'orange' },
  { format: 'JS', tool: 'Notepad Studio', tone: 'violet' },
  { format: 'TS', tool: 'Notepad Studio', tone: 'slate' },
  { format: 'RS', tool: 'Notepad Studio', tone: 'blue' },
  { format: 'PY', tool: 'Notepad Studio', tone: 'green' },
  { format: 'SH', tool: 'Notepad Studio', tone: 'orange' },
  { format: 'INI', tool: 'Notepad Studio', tone: 'violet' },
  { format: 'JPEG', tool: 'Krita', tone: 'blue' },
  { format: 'BMP', tool: 'Krita', tone: 'green' },
  { format: 'EXR', tool: 'Krita', tone: 'orange' },
  { format: 'TGA', tool: 'Krita', tone: 'slate' },
  { format: 'AVI', tool: 'Kdenlive', tone: 'green' },
  { format: 'MTS', tool: 'Kdenlive', tone: 'orange' },
  { format: 'OGV', tool: 'Kdenlive', tone: 'violet' },
  { format: 'M4V', tool: 'Kdenlive', tone: 'slate' },
  { format: 'GZ', tool: '7zipl', tone: 'blue' },
  { format: 'BZ2', tool: '7zipl', tone: 'green' },
  { format: 'XZ', tool: '7zipl', tone: 'orange' },
  { format: 'WIM', tool: '7zipl', tone: 'violet' },
  { format: 'TORRENT', tool: 'qBittorrent', tone: 'blue' }
] as const;

export const toolCategories = [...new Set(tools.flatMap((tool) => Array.isArray(tool.category) ? tool.category : [tool.category]))];

export const toolCategoryLabels: Record<string, Record<'pt-BR' | 'pt-PT' | 'es' | 'en', string>> = {
  'Desktop & Tools': { 'pt-BR': 'Desktop & Ferramentas', 'pt-PT': 'Desktop & Ferramentas', es: 'Escritorio y herramientas', en: 'Desktop & Tools' },
  Office: { 'pt-BR': 'Escritório', 'pt-PT': 'Escritório', es: 'Ofimática', en: 'Office' },
  'Criação': { 'pt-BR': 'Criação', 'pt-PT': 'Criação', es: 'Creación', en: 'Creation' },
  Arte: { 'pt-BR': 'Arte', 'pt-PT': 'Arte', es: 'Arte', en: 'Art' },
  '3D': { 'pt-BR': '3D', 'pt-PT': '3D', es: '3D', en: '3D' },
  Web: { 'pt-BR': 'Web', 'pt-PT': 'Web', es: 'Web', en: 'Web' },
  'Áudio': { 'pt-BR': 'Áudio', 'pt-PT': 'Áudio', es: 'Audio', en: 'Audio' },
  'Vídeo': { 'pt-BR': 'Vídeo', 'pt-PT': 'Vídeo', es: 'Vídeo', en: 'Video' },
  Captura: { 'pt-BR': 'Captura', 'pt-PT': 'Captura', es: 'Capturas', en: 'Capture' },
  Arquivos: { 'pt-BR': 'Arquivos', 'pt-PT': 'Ficheiros', es: 'Archivos', en: 'Files' },
  Editor: { 'pt-BR': 'Editor', 'pt-PT': 'Editor', es: 'Editor', en: 'Editor' },
  Coding: { 'pt-BR': 'Programação', 'pt-PT': 'Programação', es: 'Programación', en: 'Coding' },
  AI: { 'pt-BR': 'IA', 'pt-PT': 'IA', es: 'IA', en: 'AI' },
  Workflow: { 'pt-BR': 'Fluxo de trabalho', 'pt-PT': 'Fluxo de trabalho', es: 'Flujo de trabajo', en: 'Workflow' },
  Cloud: { 'pt-BR': 'Nuvem', 'pt-PT': 'Nuvem', es: 'Nube', en: 'Cloud' }
};

export const toolTagLabels: Record<string, Record<'pt-BR' | 'pt-PT' | 'es' | 'en', string>> = {
  shell: { 'pt-BR': 'shell', 'pt-PT': 'shell', es: 'shell', en: 'shell' },
  tools: { 'pt-BR': 'ferramentas', 'pt-PT': 'ferramentas', es: 'herramientas', en: 'tools' },
  create: { 'pt-BR': 'criar', 'pt-PT': 'criar', es: 'crear', en: 'create' },
  everyday: { 'pt-BR': 'dia a dia', 'pt-PT': 'dia a dia', es: 'uso diario', en: 'everyday' },
  work: { 'pt-BR': 'trabalho', 'pt-PT': 'trabalho', es: 'trabajo', en: 'work' },
  sound: { 'pt-BR': 'áudio', 'pt-PT': 'áudio', es: 'audio', en: 'sound' },
  media: { 'pt-BR': 'mídia', 'pt-PT': 'média', es: 'medios', en: 'media' }
};

export const toolOrigins: Record<string, { code: string; label: string }> = {
  HopToDesk: { code: 'globe', label: 'HopToDesk — origem internacional' },
  FormPortal: { code: 'globe', label: 'nodemode-dev — país não declarado' },
  'Craft Launcher': { code: 'globe', label: 'storytold — país não declarado' },
  GParted: { code: 'globe', label: 'Projeto internacional — país não declarado' },
  Octopi: { code: 'globe', label: 'Projeto internacional — país não declarado' },
  'Firewall Config': { code: 'globe', label: 'Projeto firewalld — país não declarado' },

  RediWM: { code: 'nz', label: 'Nova Zelândia — Auckland' },
  Godot: { code: 'ar', label: 'Argentina' },
  Pixelorama: { code: 'gr', label: 'Grécia — Orama Interactive' },
  'Vengi VoxEdit': { code: 'de', label: 'Alemanha — Martin Gerhardy' },
  LibreWolf: { code: 'globe', label: 'Comunidade europeia/internacional — país não declarado' },
  BeeModel: { code: 'globe', label: 'bartbeecoders — país não declarado' },
  Krita: { code: 'nl', label: 'Países Baixos — Krita Foundation' },
  Patchy: { code: 'jp', label: 'Japão — Seth Robinson' },
  'Paint.software': { code: 'globe', label: 'Univers4craft — país não declarado' },
  Amberol: { code: 'gb', label: 'Reino Unido — GNOME / Emmanuele Bassi' },
  Kdenlive: { code: 'de', label: 'Alemanha — KDE' },
  Inkscape: { code: 'us', label: 'Estados Unidos — fundadores do projeto' },
  'Video Trimmer': { code: 'ru', label: 'Rússia — Ivan Molodetskikh' },
  qBittorrent: { code: 'fr', label: 'França — projeto iniciado por Christophe Dumez' },
  Cine: { code: 'br', label: 'Brasil — Diego Povliuk' },
  OxyBrush: { code: 'globe', label: 'crisprintsstuff / Oxytocin Labs — país não declarado' },
  Greycard: { code: 'us', label: 'Estados Unidos — Jess Olmstead' },
  'Ibis Office': { code: 'jp', label: 'Japão — ibis inc.' },
  '7zipl': { code: 'sk', label: 'Eslováquia — Adam Mladý' },
  Atlas: { code: 'globe', label: 'Vatteck — país não declarado' },
  'RediWM Files': { code: 'nz', label: 'Nova Zelândia — Auckland' },
  RediTerm: { code: 'nz', label: 'Nova Zelândia — Auckland' },
  'Notepad Studio': { code: 'globe', label: 'Ale S. (alesloa) — país não declarado' },
  Pragtical: { code: 'globe', label: 'Projeto internacional — país não declarado' },
  FaderFrame: { code: 'globe', label: 'BurningTreeC — origem não declarada' },
  Splay: { code: 'globe', label: 'penberg — origem não declarada' },
  PiG: { code: 'globe', label: 'Pi-in-Go — país não declarado' },
  Sessions: { code: 'gb', label: 'Reino Unido — GNOME / Emmanuele Bassi' },
  LocalSend: { code: 'de', label: 'Alemanha' },
  Arandu: { code: 'br', label: 'Brasil' },
  'Por-AI': { code: 'br', label: 'Brasil' },
  Atrium: { code: 'de', label: 'Alemanha — Dominik Fuchß' },
  Tinycorder: { code: 'us', label: 'Estados Unidos — 25Dark25' },
  'Open Audio Editor': { code: 'us', label: 'Estados Unidos — glenwrhodes' },
  Pori: { code: 'globe', label: 'Seafoam Labs — país não declarado' }
};

export const toolRepositories: Record<string, string> = {
  HopToDesk: 'https://github.com/hoptodesk/hoptodesk',
  FormPortal: 'https://github.com/nodemode-dev/formportal',
  'Craft Launcher': 'https://github.com/storytold/craft-launcher',
  GParted: 'https://gparted.org/',
  Octopi: 'https://github.com/aarnt/octopi',
  'Firewall Config': 'https://github.com/firewalld/firewall-config',
  RediWM: 'https://github.com/oxydizer/rediwm',
  'RediWM Files': 'https://github.com/oxydizer/rediwm',
  RediTerm: 'https://github.com/oxydizer/rediwm',
  Godot: 'https://github.com/godotengine/godot',
  Pixelorama: 'https://github.com/Orama-Interactive/Pixelorama',
  'Vengi VoxEdit': 'https://github.com/vengi-voxel/vengi',
  LibreWolf: 'https://librewolf.dev/librewolf/source',
  BeeModel: 'https://github.com/bartbeecoders/beemodelzig',
  Krita: 'https://github.com/KDE/krita',
  Patchy: 'https://github.com/SethRobinson/Patchy',
  'Paint.software': 'https://github.com/Univers4craft/paint.software',
  Amberol: 'https://gitlab.gnome.org/World/amberol',
  'Tinycorder': 'https://github.com/25Dark25/Tinycorder',
  Kdenlive: 'https://github.com/KDE/kdenlive',
  Inkscape: 'https://github.com/inkscape/inkscape',
  'Video Trimmer': 'https://gitlab.gnome.org/YaLTeR/video-trimmer',
  qBittorrent: 'https://github.com/qbittorrent/qBittorrent',
  Cine: 'https://github.com/diegopvlk/Cine',
  OxyBrush: 'https://github.com/crisprintsstuff/OxyBrush',
  Greycard: 'https://github.com/jessolmstead/greycard',
  'Ibis Office': 'https://github.com/ibisjp/ibis-office',
  '7zipl': 'https://github.com/TheElevatedOne/7zipl',
  Atlas: 'https://github.com/Vatteck/Atlas',
  'Notepad Studio': 'https://github.com/alesloa/notepad-studio',
  Pragtical: 'https://github.com/pragtical/pragtical',
  FaderFrame: 'https://github.com/BurningTreeC/faderframe',
  Splay: 'https://github.com/splay-sh/splay',
  PiG: 'https://github.com/Pi-in-Go/PiG',
  Sessions: 'https://github.com/pojntfx/sessions',
  LocalSend: 'https://github.com/localsend/localsend',
  Arandu: 'https://github.com/fredconex/Arandu',
  'Por-AI': 'https://github.com/narayanls/por-ai',
  Atrium: 'https://github.com/dfuchss/atrium',
  Pori: 'https://github.com/Seafoam-Labs/Pori',
  'Open Audio Editor': 'https://github.com/glenwrhodes/open-audio-editor'
};

export const copy = {
  'pt-BR': {
    lang: 'pt-BR',
    title: 'DINX Linux — uma distro pequena para ideias grandes',
    description: 'DINX é um Linux enxuto para criar, jogar e dar uma segunda vida a computadores que ainda têm muito para oferecer.',
    nav: { tools: 'Ferramentas', screenshots: 'Por dentro', about: 'Por que DINX', changelog: 'Changelog', architecture: 'Arquitetura', download: 'Baixar DINX' },
    brandHomeLabel: 'DINX Linux — início',
    primaryNavLabel: 'Navegação principal',
    languagePickerLabel: 'Escolha o idioma',
    themeToggleLabel: 'Alternar tema',
    themeLightLabel: 'Usar tema claro',
    themeDarkLabel: 'Usar tema escuro',
    menuOpenLabel: 'Abrir menu',
    mobileNavLabel: 'Navegação móvel',
    releaseDetailsLabel: 'Abrir detalhes da versão',
    metricsLabel: 'Resumo da DINX',
    originLabel: 'Origem',
    toolsGroupLabel: 'Catálogo de ferramentas',
    toolsFullSuite: 'catálogo completo',
    toolsPreviousLabel: 'Ferramentas anteriores',
    toolsNextLabel: 'Próximas ferramentas',
    heroLabelTop: 'ARTIX + DINIT',
    heroLabelBottom: 'FEITA PARA SEGUNDAS VIDAS',
    eyebrow: 'Linux para quem faz',
    heroTitle: 'Menos sistema.\nMais espaço para criar.',
    heroText: 'DINX é uma distro pequena e rápida, construída sobre o Artix Linux — uma distribuição baseada no Arch Linux — com dinit no lugar do systemd. Sem tralha, sem menus infinitos, sem transformar seu computador em depósito.',
    heroScreenshotAlt: 'Captura de tela da DINX com RediWM e um terminal aberto.',
    primaryCta: 'Baixar a ISO',
    secondaryCta: 'Conhecer as ferramentas',
    releaseLabel: 'Alpha mais recente',
    releaseVersion: '0.1.0-alpha.22',
    releaseDate: '28 dez 2026',
    releaseSize: '1.9 GiB · x86_64',
    releaseNote: 'Artix · dinit · RediWM · BIOS/UEFI',
    releaseCta: 'Baixar diretamente',
    checksumCta: 'Ver SHA-512',
    trust: ['Tudo de código aberto e gratuito', 'Sem freemium ou assinatura', 'Feita para durar', 'NTFS: leitura e escrita por padrão'],
    statement: 'Um computador antigo não é lixo eletrônico. É matéria-prima.',
    statementText: 'DINX nasceu para provar que hardware esquecido ainda pode abrir espaço para uma vida criativa — com uma experiência simples para quem vem do macOS ou do Windows.',
    metrics: [
      { value: '01', label: 'desktop coeso, sem camadas sobrando' },
      { value: 'dinit', label: 'init simples e controlável' },
      { value: '∞', label: 'segunda vida para o seu hardware' }
    ],
    toolsEyebrow: 'A caixa de ferramentas',
    toolsTitle: 'Tudo que você precisa.\nNada que só ocupa espaço.',
    toolsText: 'Cada aplicativo entra porque resolve um problema de verdade. Interfaces simples, pacotes bem escolhidos e um ambiente de trabalho que não pede que você reaprenda a usar um computador.',
    toolsAvailabilityLabel: 'Sem freemium ou assinatura', toolsAvailability: 'Nenhum software do catálogo é freemium: todos são de código aberto, gratuitos e sem assinatura. O catálogo inteiro está incluído na transferência de 2 GB e pode ser usado sem instalar a DINX.', toolsFormatsEyebrow: 'Encontre pelo formato', toolsFormatsTitle: 'Abra um arquivo. Encontre a ferramenta.', toolsFormatsText: 'Clique em uma extensão para destacar a ferramenta correspondente no catálogo.', toolsFormatsActionLabel: 'Mostrar ferramenta para',
    toolsCta: 'Ver todas as ferramentas',
    galleryEyebrow: 'Por dentro da DINX',
    galleryTitle: 'Uma área de trabalho que deixa você trabalhar.',
    galleryText: 'RediWM reúne compositor, shell e ferramentas essenciais num fluxo só. Menos uso de memória, interface enxuta, mais recursos para foco na sua atividade.',
    galleryLabels: ['Arquivos', 'Terminal', 'Configurações', 'Área de trabalho'],
    galleryTitles: ['Files, sem labirinto', 'Terminal, com espaço', 'Configurações, legíveis', 'Tudo à vista, nada sobrando'],
    galleryAlts: ['Gestor de arquivos RediWM com navegação por migalhas e barra lateral de locais', 'Terminal do RediWM com várias abas', 'Tela de configurações do RediWM com categorias e controles deslizantes vermelhos', 'Área de trabalho DINX com RediWM, terminal e aplicações abertas'],
    originEyebrow: 'A ideia por trás',
    originTitle: 'Antibloat não é uma estética.\nÉ respeito.',
    originText: 'Respeito pelo tempo de quem usa. Pela memória de máquinas modestas. Pelos arquivos que ficam no seu computador. Pela curiosidade de quem quer abrir uma ferramenta e entender o que ela faz.',
    originList: ['Base Arch Linux (Artix) + dinit', 'Wayland direto ao ponto', 'Ferramentas para arte, áudio e jogos', 'Experiência traduzida para PT-BR, PT-PT e ES'],
    finalEyebrow: 'Pronto para testar?',
    finalTitle: 'Dê uma segunda vida\nao seu computador.',
    finalText: 'Baixe a ISO, verifique o SHA-512 e grave-a em um pendrive com Rufus ou Ventoy para experimentar a DINX em modo live antes de instalar.',
    finalCta: 'Baixar DINX Alpha',
    finalLink: 'Ler o guia de instalação',
    footerBrand: 'Linux para uma segunda vida.',
    footerCuratedBefore: 'Curado com carinho por um',
    footerCuratedBetween: 'em',
    footerFlagBrazil: 'Brasil',
    footerFlagPortugal: 'Portugal',
    footerGithubLabel: 'GitHub de rufl',
    footerNote: 'Software alpha público. Faça backup antes de testar.',
    footerLinks: ['GitHub', 'Lançamentos', 'Documentação']
  },
  'pt-PT': {
    lang: 'pt-PT', title: 'DINX Linux — uma distro pequena para ideias grandes', description: 'DINX é um Linux enxuto para criar, jogar e dar uma segunda vida a computadores que ainda têm muito para oferecer.',
    nav: { tools: 'Ferramentas', screenshots: 'Por dentro', about: 'Porquê DINX', changelog: 'Changelog', architecture: 'Arquitetura', download: 'Descarregar DINX' }, brandHomeLabel: 'DINX Linux — início', primaryNavLabel: 'Navegação principal', languagePickerLabel: 'Escolha o idioma', themeToggleLabel: 'Alternar tema', themeLightLabel: 'Usar tema claro', themeDarkLabel: 'Usar tema escuro', menuOpenLabel: 'Abrir menu', mobileNavLabel: 'Navegação móvel', releaseDetailsLabel: 'Abrir detalhes da versão', metricsLabel: 'Resumo da DINX', originLabel: 'Origem', toolsGroupLabel: 'Catálogo de ferramentas', toolsFullSuite: 'catálogo completo', toolsPreviousLabel: 'Ferramentas anteriores', toolsNextLabel: 'Próximas ferramentas', heroLabelTop: 'ARTIX + DINIT', heroLabelBottom: 'FEITA PARA SEGUNDAS VIDAS', eyebrow: 'Linux para quem cria', heroTitle: 'Menos sistema.\nMais espaço para criar.', heroText: 'DINX é uma distro pequena e rápida, construída sobre o Artix Linux — uma distribuição baseada no Arch Linux — com dinit no lugar do systemd. Sem tralha, sem menus infinitos, sem transformar o computador num depósito.', heroScreenshotAlt: 'Captura de ecrã da DINX com RediWM e um terminal aberto.', primaryCta: 'Descarregar a ISO', secondaryCta: 'Conhecer as ferramentas',     releaseLabel: 'Alpha mais recente', releaseVersion: '0.1.0-alpha.22', releaseDate: '28 dez 2026', releaseSize: '1.9 GiB · x86_64', releaseNote: 'Artix · dinit · RediWM · BIOS/UEFI', releaseCta: 'Descarregar diretamente', checksumCta: 'Ver SHA-512',
    trust: ['Tudo de código aberto e gratuito', 'Sem freemium ou subscrição', 'Feita para durar', 'NTFS: leitura e escrita por predefinição'],
    statement: 'Um computador antigo não é lixo electrónico. É matéria-prima.', statementText: 'DINX nasceu para provar que hardware esquecido ainda pode abrir espaço para uma vida criativa — com uma experiência simples para quem vem do macOS ou do Windows.', metrics: [{ value: '01', label: 'desktop coeso, sem camadas sobrando' }, { value: 'dinit', label: 'init simples e controlável' }, { value: '∞', label: 'segunda vida para o seu hardware' }], toolsEyebrow: 'A caixa de ferramentas', toolsTitle: 'Tudo o que precisa.\nNada que só ocupa espaço.', toolsText: 'Cada aplicação entra porque resolve um problema real. Interfaces simples, pacotes bem escolhidos e um ambiente de trabalho que não exige reaprender a usar um computador.', toolsAvailabilityLabel: 'Sem freemium ou subscrição', toolsAvailability: 'Nenhum software do catálogo é freemium: todos são de código aberto, gratuitos e sem subscrição. O catálogo inteiro está incluído na transferência de 2 GB e pode ser usado sem instalar a DINX.', toolsFormatsEyebrow: 'Encontre pelo formato', toolsFormatsTitle: 'Abra um ficheiro. Encontre a ferramenta.', toolsFormatsText: 'Clique numa extensão para destacar a ferramenta correspondente no catálogo.', toolsFormatsActionLabel: 'Mostrar ferramenta para', toolsCta: 'Ver todas as ferramentas', galleryEyebrow: 'Por dentro da DINX', galleryTitle: 'Uma área de trabalho que deixa trabalhar.', galleryText: 'RediWM reúne compositor, shell e ferramentas essenciais num só fluxo. Menor consumo de memória, interface enxuta, mais recursos para se concentrar na sua atividade.', galleryLabels: ['Ficheiros', 'Terminal', 'Definições', 'Ambiente de trabalho'],
galleryTitles: ['Ficheiros, sem labirinto', 'Terminal, com espaço', 'Definições, legíveis', 'Tudo à vista, nada a mais'],
galleryAlts: ['Gestor de ficheiros RediWM com navegação por migalhas e barra lateral de locais', 'Terminal do RediWM com vários separadores', 'Ecrã de definições do RediWM com categorias e controlos deslizantes vermelhos', 'Ambiente de trabalho DINX com RediWM, terminal e aplicações abertas'], originEyebrow: 'A ideia por trás', originTitle: 'Antibloat não é uma estética.\nÉ respeito.', originText: 'Respeito pelo tempo de quem usa. Pela memória de máquinas modestas. Pelos ficheiros que ficam no seu computador. Pela curiosidade de quem quer abrir uma ferramenta e perceber o que ela faz.', originList: ['Base Arch Linux (Artix) + dinit', 'Wayland direto ao ponto', 'Ferramentas para arte, áudio e jogos', 'Experiência traduzida para PT-BR, PT-PT e ES'],     finalEyebrow: 'Pronto para testar?', finalTitle: 'Dê uma segunda vida\nao seu computador.', finalText: 'Descarregue a ISO, verifique o SHA-512 e grave-a num pendrive com Rufus ou Ventoy para experimentar a DINX em modo live antes de instalar.', finalCta: 'Descarregar DINX Alpha', finalLink: 'Ler o guia de instalação', footerBrand: 'Linux para uma segunda vida.', footerCuratedBefore: 'Selecionado com carinho por um', footerCuratedBetween: 'em', footerFlagBrazil: 'Brasil', footerFlagPortugal: 'Portugal', footerGithubLabel: 'GitHub de rufl', footerNote: 'Software alpha público. Faça uma cópia de segurança antes de testar.', footerLinks: ['GitHub', 'Lançamentos', 'Documentação']
  },
  es: {
    lang: 'es', title: 'DINX Linux — una distro pequeña para ideas grandes', description: 'DINX es un Linux ligero para crear, jugar y dar una segunda vida a ordenadores que todavía tienen mucho que ofrecer.',     nav: { tools: 'Herramientas', screenshots: 'Por dentro', about: 'Por qué DINX', changelog: 'Changelog', architecture: 'Arquitectura', download: 'Descargar DINX' }, brandHomeLabel: 'DINX Linux — inicio', primaryNavLabel: 'Navegación principal', languagePickerLabel: 'Elegir idioma', themeToggleLabel: 'Cambiar tema', themeLightLabel: 'Usar tema claro', themeDarkLabel: 'Usar tema oscuro', menuOpenLabel: 'Abrir menú', mobileNavLabel: 'Navegación móvil', releaseDetailsLabel: 'Abrir detalles de la versión', metricsLabel: 'Resumen de DINX', originLabel: 'Origen', toolsGroupLabel: 'Catálogo de herramientas', toolsFullSuite: 'catálogo completo', toolsPreviousLabel: 'Herramientas anteriores', toolsNextLabel: 'Próximas herramientas', heroLabelTop: 'ARTIX + DINIT', heroLabelBottom: 'HECHA PARA SEGUNDAS VIDAS', eyebrow: 'Linux para quienes crean', heroTitle: 'Menos sistema.\nMás espacio para crear.', heroText: 'DINX es una distro pequeña y rápida, construida sobre Artix Linux —una distribución basada en Arch Linux— con dinit en lugar de systemd. Sin software innecesario, sin menús infinitos, sin convertir tu ordenador en un almacén.', heroScreenshotAlt: 'Captura de pantalla de DINX con RediWM y un terminal abierto.', primaryCta: 'Descargar la ISO', secondaryCta: 'Conocer las herramientas',     releaseLabel: 'Alpha más reciente', releaseVersion: '0.1.0-alpha.22', releaseDate: '28 dic 2026', releaseSize: '1.9 GiB · x86_64', releaseNote: 'Artix · dinit · RediWM · BIOS/UEFI', releaseCta: 'Descarga directa', checksumCta: 'Ver SHA-512', trust: ['Todo de código abierto y gratuito', 'Sin freemium ni suscripción', 'Hecha para durar', 'NTFS: lectura y escritura por defecto'], statement: 'Un ordenador antiguo no es basura electrónica. Es materia prima.', statementText: 'DINX nació para demostrar que el hardware olvidado todavía puede abrir espacio a una vida creativa — con una experiencia sencilla para quienes vienen de macOS o Windows.', metrics: [{ value: '01', label: 'escritorio cohesivo, sin capas sobrantes' }, { value: 'dinit', label: 'init simple y controlable' }, { value: '∞', label: 'una segunda vida para tu hardware' }], toolsEyebrow: 'La caja de herramientas', toolsTitle: 'Todo lo que necesitas.\nNada que solo ocupa espacio.', toolsText: 'Cada aplicación entra porque resuelve un problema real. Interfaces simples, paquetes bien elegidos y un escritorio que no exige reaprender a usar un ordenador.', toolsAvailabilityLabel: 'Sin freemium ni suscripción', toolsAvailability: 'Ningún software del catálogo es freemium: todo es de código abierto, gratuito y sin suscripción. El catálogo completo está incluido en la descarga de 2 GB y puede usarse sin instalar DINX.', toolsFormatsEyebrow: 'Encuentra por formato', toolsFormatsTitle: 'Abre un archivo. Encuentra la herramienta.', toolsFormatsText: 'Haz clic en una extensión para destacar la herramienta correspondiente en el catálogo.', toolsFormatsActionLabel: 'Mostrar herramienta para', toolsCta: 'Ver todas las herramientas', galleryEyebrow: 'Por dentro de DINX', galleryTitle: 'Un escritorio que te deja trabajar.', galleryText: 'RediWM reúne compositor, shell y herramientas esenciales en un solo flujo. Menor uso de memoria, interfaz ligera, más recursos para concentrarte en tu actividad.', galleryLabels: ['Archivos', 'Terminal', 'Ajustes', 'Escritorio'], galleryTitles: ['Archivos, sin laberinto', 'Terminal, con espacio', 'Ajustes, legibles', 'Todo a la vista, nada de sobra'],
    galleryAlts: ['Gestor de archivos RediWM con navegación por migas y barra lateral de lugares', 'Terminal de RediWM con varias pestañas', 'Pantalla de ajustes de RediWM con categorías y controles deslizantes rojos', 'Escritorio DINX con RediWM, terminal y aplicaciones abiertas'], originEyebrow: 'La idea detrás', originTitle: 'Antibloat no es estética.\nEs respeto.', originText: 'Respeto por el tiempo de quien usa el sistema. Por la memoria de máquinas modestas. Por los archivos que quedan en tu ordenador. Por la curiosidad de abrir una herramienta y entenderla.', originList: ['Base Arch Linux (Artix) + dinit', 'Wayland al grano', 'Herramientas para arte, audio y juegos', 'Experiencia traducida a PT-BR, PT-PT y ES'],     finalEyebrow: '¿Listo para probar?', finalTitle: 'Dale una segunda vida\na tu ordenador.', finalText: 'Descarga la ISO, verifica el SHA-512 y grábala en un pendrive con Rufus o Ventoy para probar DINX en modo live antes de instalarla.', finalCta: 'Descargar DINX Alpha', finalLink: 'Leer la guía de instalación', footerBrand: 'Linux para una segunda vida.', footerCuratedBefore: 'Seleccionado con cariño por un', footerCuratedBetween: 'en', footerFlagBrazil: 'Brasil', footerFlagPortugal: 'Portugal', footerGithubLabel: 'GitHub de rufl', footerNote: 'Software alpha público. Haz una copia de seguridad antes de probarlo.', footerLinks: ['GitHub', 'Versiones', 'Documentación']
  },
  en: {
    lang: 'en-US', title: 'DINX Linux — a small distro for big ideas', description: 'DINX is a lean Linux distro for creating, gaming and giving capable old hardware a second life.',     nav: { tools: 'Tools', screenshots: 'Inside DINX', about: 'Why DINX', changelog: 'Changelog', architecture: 'Architecture', download: 'Download DINX' }, brandHomeLabel: 'DINX Linux — home', primaryNavLabel: 'Main navigation', languagePickerLabel: 'Choose language', themeToggleLabel: 'Toggle theme', themeLightLabel: 'Use light theme', themeDarkLabel: 'Use dark theme', menuOpenLabel: 'Open menu', mobileNavLabel: 'Mobile navigation', releaseDetailsLabel: 'Open release details', metricsLabel: 'DINX summary', originLabel: 'Origin', toolsGroupLabel:
 'Tool catalog', toolsFullSuite: 'full catalog', toolsPreviousLabel: 'Previous tools', toolsNextLabel: 'Next tools', heroLabelTop: 'ARTIX + DINIT', heroLabelBottom: 'MADE FOR SECOND LIVES', eyebrow: 'Linux for people who make', heroTitle: 'Less system.\nMore room to create.', heroText: 'DINX is a small, fast distro built on Artix Linux — an Arch Linux-based distribution — with dinit instead of systemd. No bloat, no endless menus, no turning your computer into a storage unit.', heroScreenshotAlt: 'DINX desktop screenshot with RediWM and an open terminal.', primaryCta: 'Download the ISO', secondaryCta: 'Explore the tools', releaseLabel: 'Latest alpha', releaseVersion: '0.1.0-alpha.22', releaseDate: 'Dec 28 2026', releaseSize: '1.9 GiB · x86_64', releaseNote: 'Arch Linux base (Artix) · RediWM · dinit · Wayland', releaseCta: 'Direct download', checksumCta: 'View SHA-512',     trust: ['All open source and free', 'No freemium or subscriptions', 'Built to last', 'NTFS read/write by default'], statement: 'An old computer is not e-waste. It is raw material.', statementText: 'DINX was born to prove forgotten hardware can still make room for a creative life — with a simple experience for people coming from macOS or Windows.', metrics: [{ value: '01', label: 'cohesive desktop, no unnecessary layers' }, { value: 'dinit', label: 'simple, controllable init' }, { value: '∞', label: 'a second life for your hardware' }], toolsEyebrow: 'The toolbox', toolsTitle: 'Everything you need.\nNothing that just takes space.', toolsText: 'Every app earns its place by solving a real problem. Simple interfaces, carefully chosen packages and a desktop that does not make you relearn how to use a computer.', toolsAvailabilityLabel: 'No freemium or subscriptions', toolsAvailability: 'No software in this catalog is freemium: everything is open source, free and subscription-free. The full catalog is included in the 2 GB download and can be used without installing DINX.', toolsFormatsEyebrow: 'Find by format', toolsFormatsTitle: 'Open a file. Find its tool.', toolsFormatsText: 'Click an extension to highlight the matching tool in the catalog.', toolsFormatsActionLabel: 'Show tool for', toolsCta: 'See every tool', galleryEyebrow: 'Inside DINX', galleryTitle: 'A desktop that gets out of your way.', galleryText: 'RediWM brings the compositor, shell and essential tools into one flow. Lower memory use, a lean interface and more resources to focus on what you are doing.', galleryLabels: ['Files', 'Terminal', 'Settings', 'Desktop'], galleryTitles: ['Files, no maze', 'Terminal, with room', 'Settings, easy to read', 'Everything in place, nothing extra'],
    galleryAlts: ['RediWM file manager with breadcrumb navigation and a places sidebar', 'RediWM terminal with multiple tabs', 'RediWM settings screen with categories and red accent sliders', 'DINX desktop with RediWM, terminal and open applications'], originEyebrow: 'The idea behind it', originTitle: 'Anti-bloat is not an aesthetic.\nIt is respect.', originText: 'Respect for your time. For the memory in modest machines. For the files that stay on your computer. For the curiosity of opening a tool and understanding what it does.', originList: ['Arch Linux base (Artix) + dinit', 'Wayland without detours', 'Tools for art, audio and games', 'Translated for PT-BR, PT-PT and ES'], finalEyebrow: 'Ready to try it?', finalTitle: 'Give your computer\na second life.', finalText: 'Download the ISO, verify its SHA-512 and write it to a USB drive with Rufus or Ventoy, then try DINX live before installing.', finalCta: 'Download DINX Alpha', finalLink: 'Read the installation guide', footerBrand: 'Linux for a second life.', footerCuratedBefore: 'Curated with care by a', footerCuratedBetween: 'in', footerFlagBrazil: 'Brazil', footerFlagPortugal: 'Portugal', footerGithubLabel: "rufl's GitHub", footerNote: 'Public alpha software. Back up before testing.', footerLinks: ['GitHub', 'Releases', 'Documentation']


  }
} as const;
