/* FUNtasia homepage localization.
 * Use the visitor's preferred browser language on first visit, then remember
 * only an explicit choice made with the header language selector.
 */
(() => {
  'use strict';

  const supported = ['ja', 'en', 'de', 'fr', 'ru', 'zh-CN'];
  const storageKey = 'funtasia.home.language';

  const selectors = {
    languageLabel: '#home-language-label',
    lifestyleCopy: '#lifestyle-card-copy',
    lifestyleStatus: '#lifestyle-card-status',
    lifestyleMore: '#lifestyle-card-more',
    socialTitle: '#social-commitment-title',
    socialCopy: '#social-commitment-copy',
    socialMore: '#social-commitment-more',
    heroEyebrow: '.hero .eyebrow',
    heroTitle: '.hero h1',
    heroLead: '.hero .lead',
    heroAudio: '.hero .actions a:nth-child(1)',
    heroExplore: '.hero .actions a:nth-child(2)',
    heroRecords: '.hero .actions a:nth-child(3)',
    philosophyEyebrow: '#audio-philosophy .eyebrow',
    philosophyTitle: '#audio-philosophy-title',
    philosophyLead: '#audio-philosophy .lead',
    freeTitle: '#audio-philosophy .grid .card:nth-child(1) h3',
    freeBody: '#audio-philosophy .grid .card:nth-child(1) p',
    proTitle: '#audio-philosophy .grid .card:nth-child(2) h3',
    proBody: '#audio-philosophy .grid .card:nth-child(2) p',
    premiumTitle: '#audio-philosophy .grid .card:nth-child(3) h3',
    premiumBody: '#audio-philosophy .grid .card:nth-child(3) p',
    philosophyButton: '#audio-philosophy .btn',
    quickTitle: '.quick-paths-title',
    quickAudio: '.quick-paths a:nth-of-type(1) span:first-child',
    quickRecords: '.quick-paths a:nth-of-type(2) span:first-child',
    quickUtilities: '.quick-paths a:nth-of-type(3) span:first-child',
    quickGoods: '.quick-paths a:nth-of-type(4) span:first-child',
    quickSupport: '.quick-paths a:nth-of-type(5) span:first-child',
    exploreEyebrow: '#explore .section-heading .eyebrow',
    exploreTitle: '#explore .section-heading h2',
    exploreLead: '#explore .section-heading p',
    audioTag: '#explore #audio .tag',
    audioBody: '#explore #audio p',
    audioMore: '#explore #audio .more',
    recordsTag: '#explore #records .tag',
    recordsBody: '#explore #records p',
    recordsMore: '#explore #records .more',
    studioTag: '#explore #studio .tag',
    studioBody: '#explore #studio p',
    studioMore: '#explore #studio .more',
    worldBody: '#explore #world p',
    worldMore: '#explore #world .more',
    developerGuildTag: '#developer-guild .tag',
    developerGuildBody: '#developer-guild p',
    developerGuildMore: '#developer-guild .more',
    utilitiesTag: '#explore #utilities .tag',
    utilitiesBody: '#explore #utilities p',
    utilitiesMore: '#explore #utilities .more',
    goodsTag: '#explore #goods .tag',
    goodsBody: '#explore #goods p',
    goodsMore: '#explore #goods .more',
    partnerPreview_status: '#partner-preview-status',
    partnerPreview_intro: '#partner-preview-intro',
    partnerPreview_rate: '#partner-preview-rate',
    partnerPreview_free_title: '#partner-preview-free-title',
    partnerPreview_free: '#partner-preview-free',
    partnerPreview_attribution_title: '#partner-preview-attribution-title',
    partnerPreview_attribution: '#partner-preview-attribution',
    partnerPreview_reward_title: '#partner-preview-reward-title',
    partnerPreview_reward: '#partner-preview-reward',
    partnerPreview_freedom_title: '#partner-preview-freedom-title',
    partnerPreview_freedom: '#partner-preview-freedom',
    partnerPreview_note: '#partner-preview-note',
    angelTag: '#angel-entrance-tag',
    angelBody: '#angel-entrance-body',
    angelMore: '#angel-entrance-more',
    cornerEyebrow: '#corner-printing .eyebrow',
    cornerTitle: '#corner-printing h2',
    cornerBody: '#corner-printing .lead',
    cornerButton: '#corner-printing .corner-link',
    cornerLogos: '#corner-printing .corner-logos',
    lineStoreTitle: '#line-stickers h2',
    lineStoreBody: '#line-stickers .lead',
    lineStoreButton: '#line-stickers .btn',
    storeEyebrow: '#store .eyebrow',
    storeTitle: '#store h2',
    storeBody: '#store .lead',
    storeButton: '#store .btn',
    guildEyebrow: '#guild .eyebrow',
    guildSub: '#guild h3',
    guildBody1: '#guild p:nth-of-type(1)',
    guildBody2: '#guild p:nth-of-type(2)',
    guildBody3: '#guild p:nth-of-type(3)',
    guildButton: '#guild .btn',
    aboutEyebrow: '#about .eyebrow',
    aboutBody: '#about .lead',
    aboutButton: '#about .btn',
    supportTitle: '#support h2',
    supportBody: '#support .lead',
    supportButton: '#support .btn',
    supportNote: '#support .note'
  };
  const htmlKeys = new Set(['heroTitle', 'guildBody2']);
  const imageAltSelectors = {
    audioAlt: '#explore #audio img',
    recordsAlt: '#explore #records img',
    studioAlt: '#explore #studio img',
    worldAlt: '#explore #world img',
    utilitiesAlt: '#explore #utilities img',
    goodsAlt: '#explore #goods img',
    storeAlt: '#store .store-product img'
  };

  const copy = {
    en: {
      title: 'FUNtasia Official Site | FUNtasia Audio, Studio & Records',
      description: 'Discover FUNtasia Audio VST3 plugins and instruments, FUNtasia Studio free educational music software, FUNtasia Records and creative utilities.',
      languageLabel: 'Language',
      heroEyebrow: 'One creative universe',
      heroTitle: 'Sound. Creation.<br>Imagination.',
      heroLead: 'From the tools that create sound to the places where music is shared. Discover the creative world of FUNtasia in one place.',
      heroAudio: 'Explore Audio Plug-ins', heroExplore: 'Explore FUNtasia', heroRecords: 'Discover Records Music',
      philosophyEyebrow: 'FUNtasia Audio · Our Philosophy',
      philosophyTitle: 'We never put a price on sound quality.',
      philosophyLead: 'Professional quality, even for free. What changes with price is not the quality of the sound, but the depth of control, creative freedom, and the experience and sensibility of its creator.',
      freeTitle: 'Professional quality. Even for free.',
      freeBody: 'Free should never mean compromised sound. We want everyone to have access to tools worthy of professional productions.',
      proTitle: 'More depth. More freedom.',
      proBody: 'Paid tools offer specialized controls and the freedom to shape sound more deeply—not a higher tier of sound quality.',
      premiumTitle: 'A creator’s experience, made audible.',
      premiumBody: 'Years of making music, artistic judgment, and aesthetic vision are built into the design. The value lies in an experience that cannot be measured by feature count alone.',
      philosophyButton: 'Explore FUNtasia Audio',
      quickTitle: 'Looking for something?', quickAudio: 'Find plug-ins', quickRecords: 'Music & artists', quickUtilities: 'Creative tools', quickGoods: 'Free wallpapers', quickSupport: 'Get support',
      exploreEyebrow: 'Explore FUNtasia', exploreTitle: 'One world for creative expression.',
      exploreLead: 'Make music, build tools, and share your creations. Explore every part of FUNtasia from one place.',
      audioTag: 'Software · Plug-ins', audioBody: 'Discover available effects and instruments, with their features and details.', audioMore: 'View product catalog →',
      recordsTag: 'Music · Artists', recordsBody: 'Explore music, artists, releases, and profiles from FUNtasia Records.', recordsMore: 'Explore Records →',
      studioTag: 'Digital Audio Workstation', studioBody: 'FUNtasia Studio v1.9.129 Beta adds 41 MIDI effects, including 17 original Signature effects, and manuals in six languages.', studioMore: 'Visit Studio site →',
      utilitiesTag: 'Windows Tools', utilitiesBody: 'Discover Windows tools including FUNtasia Quick Launcher, Player, Mixer, and Session Note.', utilitiesMore: 'Explore utilities →',
      goodsTag: 'Goods · Free Wallpapers', goodsBody: 'Download 21 free wallpapers and seven Windows 11 mouse cursor themes.', goodsMore: 'Free wallpapers →',
      cornerEyebrow: "Recommended print shop",
      cornerTitle: "Make your own FUNtasia goods.",
      cornerBody: "We recommend CORNER PRINTING if you want to choose your own T-shirt or hoodie fabric, color and finish. Use our free official logo assets to order custom items for personal use. Check the print shop for ordering, prices and shipping.",
      cornerButton: "Visit CORNER PRINTING ↗",
      cornerLogos: "Download free logo assets ↓",
      lineStoreTitle: "LINE Sticker Store", lineStoreBody: "Enjoy FUNtasia’s LINE stickers, including chibi Haruka and Yasaharu.", lineStoreButton: "Visit the LINE Sticker Store ↗",
      storeEyebrow: "FUNtasia Store · SUZURI", storeTitle: "FUNtasia goods for everyday life.",
      storeBody: "Explore FUNtasia merchandise in our SUZURI store. Check the store for available items, prices, and shipping details.", storeButton: "VISIT THE SUZURI STORE ↗",
      guildEyebrow: 'Community · Discord', guildSub: 'The official FUNtasia community, where creativity and ideas meet.',
      guildBody1: 'Join fellow creators to talk about music production and sound design, share your work, and exchange ideas.',
      guildBody2: 'We also welcome <strong>bug reports, troubleshooting questions, feature requests, and suggestions for improvements</strong>.',
      guildBody3: 'Together, we shape the future of FUNtasia.',
      guildButton: 'Join the Alchemist Guild ↗',
      aboutEyebrow: 'The creator', aboutBody: 'Piano since age three, composing since sixteen. Hʉeliang creates both music and software, aiming to make creative expression accessible to everyone.', aboutButton: 'Read the profile',
      supportTitle: 'Find what you need, simply.', supportBody: 'Find product information, contact options for FUNtasia Records, and other resources for your next step.', supportButton: 'Support information', supportNote: 'The existing FUNtasia Audio and FUNtasia Records websites also remain available.',
      audioAlt: 'FUN Modulation Pack artwork with Chorus, Flanger, and Phaser', recordsAlt: 'FUNtasia Records illustrated header surrounded by flowers', studioAlt: 'FUNtasia Studio DAW workspace with tracks and Device Rack', utilitiesAlt: 'FUNtasia Quick Launcher on Windows in the Original Sage theme', storeAlt: "Black FUNtasia hoodie with a sage-green botanical forte emblem on the chest.", goodsAlt: 'FUNtasia Studio Original Sage wallpaper',
      logoAria: 'FUNtasia home', navAria: 'Main navigation', languageAria: 'Select website language', quickAria: 'Browse by interest'
    },
    de: {
      title: 'FUNtasia Offizielle Website | FUNtasia Audio, Studio & Records',
      description: 'Entdecke VST3-Plug-ins und Instrumente von FUNtasia Audio, die kostenlose Lernsoftware FUNtasia Studio, FUNtasia Records und Kreativwerkzeuge.',
      languageLabel: 'Sprache',
      heroEyebrow: 'Ein kreatives Universum',
      heroTitle: 'Klang. Kreativität.<br>Fantasie.',
      heroLead: 'Von Werkzeugen, die Klänge erschaffen, bis zu Orten, an denen Musik geteilt wird. Entdecke die kreative Welt von FUNtasia an einem Ort.',
      heroAudio: 'Audio-Plug-ins entdecken', heroExplore: 'FUNtasia erkunden', heroRecords: 'Musik von Records entdecken',
      philosophyEyebrow: 'FUNtasia Audio · Unsere Philosophie',
      philosophyTitle: 'Klangqualität hat bei uns keine Preisklasse.',
      philosophyLead: 'Professionelle Qualität – auch kostenlos. Der Preis bestimmt nicht die Klangqualität, sondern den Umfang der Gestaltungsmöglichkeiten, die Spezialisierung sowie die Erfahrung und das Gespür des Entwicklers.',
      freeTitle: 'Profiqualität. Auch kostenlos.',
      freeBody: 'Kostenlos darf keinen Kompromiss beim Klang bedeuten. Jeder soll Werkzeuge nutzen können, die auch professionellen Produktionen gerecht werden.',
      proTitle: 'Mehr Tiefe. Mehr Freiheit.',
      proBody: 'Kostenpflichtige Werkzeuge bieten spezialisierte Parameter und mehr Freiheit bei der Klanggestaltung – keine höhere Klangqualitätsstufe.',
      premiumTitle: 'Erfahrung und Gespür werden hörbar.',
      premiumBody: 'Musikalische Erfahrung, künstlerische Entscheidungen und Ästhetik fließen in das Design ein. Dieser Wert lässt sich nicht allein an der Zahl der Funktionen messen.',
      philosophyButton: 'FUNtasia Audio entdecken',
      quickTitle: 'Wonach suchst du?', quickAudio: 'Plug-ins finden', quickRecords: 'Musik & Künstler', quickUtilities: 'Kreativwerkzeuge', quickGoods: 'Kostenlose Wallpaper', quickSupport: 'Hilfe finden',
      exploreEyebrow: 'FUNtasia entdecken', exploreTitle: 'Eine Welt für kreative Ideen.',
      exploreLead: 'Musik machen, Werkzeuge entwickeln und Werke veröffentlichen. Entdecke alle Bereiche von FUNtasia an einem Ort.',
      audioTag: 'Software · Plug-ins', audioBody: 'Entdecke veröffentlichte Effekte und Instrumente mit ihren Funktionen und Details.', audioMore: 'Zum Produktkatalog →',
      recordsTag: 'Musik · Künstler', recordsBody: 'Musik, Künstler, Veröffentlichungen und Profile von FUNtasia Records.', recordsMore: 'Records entdecken →',
      studioTag: 'Digital Audio Workstation', studioBody: 'FUNtasia Studio v1.9.129 Beta bietet 41 MIDI-Effekte, darunter 17 eigene Signature-Effekte, sowie Handbücher in sechs Sprachen.', studioMore: 'Zur Studio-Website →',
      utilitiesTag: 'Windows-Werkzeuge', utilitiesBody: 'Windows-Tools wie FUNtasia Quick Launcher, Player, Mixer und Session Note entdecken.', utilitiesMore: 'Werkzeuge entdecken →',
      goodsTag: 'Extras · Kostenlose Wallpaper', goodsBody: '21 kostenlose Wallpaper und sieben Mauszeiger-Themes für Windows 11 herunterladen.', goodsMore: 'Wallpaper ansehen →',
      cornerEyebrow: "Empfohlener Druckservice",
      cornerTitle: "Gestalte deine eigenen FUNtasia-Artikel.",
      cornerBody: "CORNER PRINTING ist unsere Empfehlung, wenn du Stoff, Farbe und Veredelung deiner T-Shirts oder Hoodies selbst wählen möchtest. Nutze unsere kostenlosen offiziellen Logo-Dateien für persönliche Einzelanfertigungen. Bestellablauf, Preise und Versandbedingungen findest du beim Druckservice.",
      cornerButton: "Zu CORNER PRINTING ↗",
      cornerLogos: "Kostenlose Logo-Dateien herunterladen ↓",
      lineStoreTitle: "LINE-Sticker-Shop", lineStoreBody: "Entdecke die LINE-Sticker von FUNtasia, darunter Haruka und Yasaharu im Chibi-Stil.", lineStoreButton: "Zum LINE-Sticker-Shop ↗",
      storeEyebrow: "FUNtasia Store · SUZURI", storeTitle: "FUNtasia für deinen Alltag.",
      storeBody: "Entdecke FUNtasia-Artikel in unserem SUZURI-Shop. Verfügbare Produkte, Preise und Versandbedingungen findest du direkt im Shop.", storeButton: "ZUM SUZURI-SHOP ↗",
      guildEyebrow: 'Community · Discord', guildSub: 'Die offizielle FUNtasia-Community: ein Treffpunkt für Kreativität und Ideen.',
      guildBody1: 'Tausche dich über Musikproduktion und Sounddesign aus, teile deine Werke und lerne andere Kreative kennen.',
      guildBody2: 'Auch <strong>Fehlermeldungen, Fragen zu Problemen, Funktionswünsche und Verbesserungsvorschläge</strong> sind willkommen.',
      guildBody3: 'Gemeinsam gestalten wir die Zukunft von FUNtasia.',
      guildButton: 'Dem Alchemist Guild beitreten ↗',
      aboutEyebrow: 'Der Entwickler', aboutBody: 'Seit dem dritten Lebensjahr am Klavier, seit dem sechzehnten am Komponieren. Hʉeliang entwickelt Musik und Software, damit kreative Arbeit für alle zugänglich wird.', aboutButton: 'Profil lesen',
      supportTitle: 'Schnell zur richtigen Information.', supportBody: 'Hier findest du Produktinformationen, Kontaktmöglichkeiten für FUNtasia Records und weitere Hilfen.', supportButton: 'Zum Support', supportNote: 'Die bisherigen Websites von FUNtasia Audio und FUNtasia Records bleiben weiterhin erreichbar.',
      audioAlt: 'FUN Modulation Pack mit Chorus, Flanger und Phaser', recordsAlt: 'Illustrierter FUNtasia-Records-Header mit Blumen', studioAlt: 'FUNtasia Studio DAW mit Spuren und Device Rack', utilitiesAlt: 'FUNtasia Quick Launcher unter Windows im Theme Original Sage', storeAlt: "Schwarzer FUNtasia-Hoodie mit salbeigrünem botanischem Forte-Symbol auf der Brust.", goodsAlt: 'FUNtasia Studio Wallpaper Original Sage',
      logoAria: 'FUNtasia Startseite', navAria: 'Hauptnavigation', languageAria: 'Sprache der Website wählen', quickAria: 'Nach Interesse stöbern'
    },
    fr: {
      title: 'Site officiel FUNtasia | FUNtasia Audio, Studio et Records',
      description: 'Découvrez les plug-ins VST3 et instruments de FUNtasia Audio, le logiciel éducatif gratuit FUNtasia Studio, FUNtasia Records et les outils créatifs.',
      languageLabel: 'Langue',
      heroEyebrow: 'Un univers créatif',
      heroTitle: 'Son. Création.<br>Imagination.',
      heroLead: 'Des outils qui donnent naissance au son aux espaces où la musique se partage : découvrez tout l’univers créatif de FUNtasia au même endroit.',
      heroAudio: 'Découvrir les plug-ins Audio', heroExplore: 'Explorer FUNtasia', heroRecords: 'Découvrir la musique de Records',
      philosophyEyebrow: 'FUNtasia Audio · Notre philosophie',
      philosophyTitle: 'La qualité sonore n’a pas de prix chez nous.',
      philosophyLead: 'Une qualité professionnelle, même gratuitement. Ce qui change avec le prix, ce n’est pas la qualité du son, mais la liberté de création, les paramètres spécialisés, ainsi que l’expérience et la sensibilité de l’auteur.',
      freeTitle: 'Qualité professionnelle, même gratuite.',
      freeBody: 'Gratuit ne signifie pas faire de compromis sur le son. Nous voulons offrir à tous des outils à la hauteur des productions professionnelles.',
      proTitle: 'Plus de profondeur. Plus de liberté.',
      proBody: 'Les outils payants offrent des réglages spécialisés et une plus grande liberté de création, pas un niveau supérieur de qualité sonore.',
      premiumTitle: 'L’expérience du créateur prend vie dans le son.',
      premiumBody: 'Années de création, jugement musical et sens esthétique nourrissent la conception. Cette valeur ne se mesure pas au simple nombre de fonctions.',
      philosophyButton: 'Découvrir FUNtasia Audio',
      quickTitle: 'Vous cherchez quelque chose ?', quickAudio: 'Trouver des plug-ins', quickRecords: 'Musique et artistes', quickUtilities: 'Outils créatifs', quickGoods: 'Fonds d’écran gratuits', quickSupport: 'Obtenir de l’aide',
      exploreEyebrow: 'Explorer FUNtasia', exploreTitle: 'Un monde dédié à la création.',
      exploreLead: 'Créer de la musique, concevoir des outils et partager des œuvres. Explorez toutes les facettes de FUNtasia au même endroit.',
      audioTag: 'Logiciels · Plug-ins', audioBody: 'Découvrez les effets et instruments disponibles, leurs fonctions et leurs caractéristiques.', audioMore: 'Voir le catalogue →',
      recordsTag: 'Musique · Artistes', recordsBody: 'Découvrez la musique, les artistes, les sorties et les profils de FUNtasia Records.', recordsMore: 'Explorer Records →',
      studioTag: 'Station audionumérique', studioBody: 'FUNtasia Studio v1.9.129 Beta propose 41 effets MIDI, dont 17 effets Signature originaux, et des manuels en six langues.', studioMore: 'Voir le site Studio →',
      utilitiesTag: 'Outils Windows', utilitiesBody: 'Découvrez les outils Windows : FUNtasia Quick Launcher, Player, Mixer et Session Note.', utilitiesMore: 'Explorer les outils →',
      goodsTag: 'Bonus · Fonds d’écran gratuits', goodsBody: 'Téléchargez 21 fonds d’écran gratuits et sept thèmes de curseurs pour Windows 11.', goodsMore: 'Voir les fonds d’écran →',
      cornerEyebrow: "Atelier d’impression recommandé",
      cornerTitle: "Créez vos propres articles FUNtasia.",
      cornerBody: "Nous recommandons CORNER PRINTING pour choisir le tissu, la couleur et la finition de vos T-shirts ou sweats à capuche. Utilisez nos logos officiels gratuits pour commander vos propres articles à usage personnel. Consultez l’atelier pour les commandes, les prix et la livraison.",
      cornerButton: "Visiter CORNER PRINTING ↗",
      cornerLogos: "Télécharger les logos gratuits ↓",
      lineStoreTitle: "Boutique de stickers LINE", lineStoreBody: "Découvrez les stickers LINE de FUNtasia, dont Haruka et Yasaharu en version chibi.", lineStoreButton: "Visiter la boutique de stickers LINE ↗",
      storeEyebrow: "Boutique FUNtasia · SUZURI", storeTitle: "FUNtasia au quotidien.",
      storeBody: "Découvrez les articles FUNtasia dans notre boutique SUZURI. Consultez la boutique pour les produits disponibles, les prix et les conditions de livraison.", storeButton: "VISITER LA BOUTIQUE SUZURI ↗",
      guildEyebrow: 'Communauté · Discord', guildSub: 'La communauté officielle FUNtasia, où se rencontrent créativité et idées.',
      guildBody1: 'Échangez autour de la production musicale et du sound design, partagez vos créations et rencontrez d’autres passionnés.',
      guildBody2: 'Nous accueillons aussi les <strong>signalements de bugs, demandes d’aide, suggestions de fonctions et propositions d’amélioration</strong>.',
      guildBody3: 'Votre voix contribue à construire l’avenir de FUNtasia.',
      guildButton: 'Rejoindre l’Alchemist Guild ↗',
      aboutEyebrow: 'Le créateur', aboutBody: 'Pianiste depuis l’âge de trois ans et compositeur depuis seize ans, Hʉeliang crée de la musique et des logiciels pour rendre la création accessible à tous.', aboutButton: 'Lire le profil',
      supportTitle: 'Trouvez facilement les bonnes informations.', supportBody: 'Accédez aux informations produits, aux contacts de FUNtasia Records et aux ressources utiles.', supportButton: 'Voir l’assistance', supportNote: 'Les anciens sites FUNtasia Audio et FUNtasia Records restent également accessibles.',
      audioAlt: 'Visuel FUN Modulation Pack avec Chorus, Flanger et Phaser', recordsAlt: 'Illustration de la bannière FUNtasia Records entourée de fleurs', studioAlt: 'Station FUNtasia Studio avec pistes et Device Rack', utilitiesAlt: 'FUNtasia Quick Launcher sur Windows avec le thème Original Sage', storeAlt: "Sweat à capuche FUNtasia noir avec un emblème forte végétal vert sauge sur la poitrine.", goodsAlt: 'Fond d’écran FUNtasia Studio Original Sage',
      logoAria: 'Accueil FUNtasia', navAria: 'Navigation principale', languageAria: 'Choisir la langue du site', quickAria: 'Explorer par centre d’intérêt'
    },
    ru: {
      title: 'FUNtasia — официальный сайт | FUNtasia Audio, Studio и Records',
      description: 'Откройте VST3-плагины и инструменты FUNtasia Audio, бесплатную обучающую программу FUNtasia Studio, музыку FUNtasia Records и творческие инструменты.',
      languageLabel: 'Язык',
      heroEyebrow: 'Единая творческая вселенная',
      heroTitle: 'Звук. Творчество.<br>Воображение.',
      heroLead: 'От инструментов для создания звука до пространства, где делятся музыкой. Добро пожаловать в творческий мир FUNtasia.',
      heroAudio: 'Каталог аудиоплагинов', heroExplore: 'Исследовать FUNtasia', heroRecords: 'Музыка FUNtasia Records',
      philosophyEyebrow: 'FUNtasia Audio · Наша философия',
      philosophyTitle: 'Качество звука не зависит от цены.',
      philosophyLead: 'Профессиональное качество доступно и бесплатно. Цена определяет не уровень звучания, а глубину настроек, свободу творчества, опыт и художественное видение автора.',
      freeTitle: 'Профессиональное качество. Даже бесплатно.',
      freeBody: 'Бесплатный инструмент не должен уступать в качестве звука. Мы хотим, чтобы каждый мог работать с инструментами профессионального уровня.',
      proTitle: 'Больше возможностей. Больше свободы.',
      proBody: 'Платные инструменты дают расширенные параметры и больше свободы в работе со звуком, а не более высокое качество звучания.',
      premiumTitle: 'Опыт автора, воплощённый в звуке.',
      premiumBody: 'Музыкальный опыт, творческие решения и эстетика становятся частью инструмента. Их ценность нельзя измерить только числом функций.',
      philosophyButton: 'Открыть FUNtasia Audio',
      quickTitle: 'Что вы ищете?', quickAudio: 'Найти плагины', quickRecords: 'Музыка и артисты', quickUtilities: 'Творческие инструменты', quickGoods: 'Бесплатные обои', quickSupport: 'Поддержка',
      exploreEyebrow: 'Мир FUNtasia', exploreTitle: 'Единый мир для творчества.',
      exploreLead: 'Создавайте музыку, разрабатывайте инструменты и делитесь своими работами. Узнайте обо всех направлениях FUNtasia.',
      audioTag: 'Программы · Плагины', audioBody: 'Узнайте о доступных эффектах и инструментах и об их возможностях.', audioMore: 'Каталог продуктов →',
      recordsTag: 'Музыка · Артисты', recordsBody: 'Музыка, артисты, релизы и профили FUNtasia Records.', recordsMore: 'Открыть Records →',
      studioTag: 'Цифровая аудиостанция', studioBody: 'FUNtasia Studio v1.9.129 Beta включает 41 MIDI-эффект, в том числе 17 оригинальных эффектов Signature, и руководства на шести языках.', studioMore: 'Открыть сайт Studio →',
      utilitiesTag: 'Инструменты Windows', utilitiesBody: 'Программы для Windows: FUNtasia Quick Launcher, Player, Mixer и Session Note.', utilitiesMore: 'Смотреть инструменты →',
      goodsTag: 'Материалы · Бесплатные обои', goodsBody: 'Скачайте 21 бесплатные обои и семь тем курсоров для Windows 11.', goodsMore: 'Смотреть обои →',
      cornerEyebrow: "Рекомендуемая мастерская печати",
      cornerTitle: "Создайте свои собственные вещи FUNtasia.",
      cornerBody: "Рекомендуем CORNER PRINTING тем, кто хочет самостоятельно выбирать ткань, цвет и способ нанесения на футболки и худи. Используйте бесплатные официальные логотипы для индивидуального заказа в личных целях. Условия заказа, цены и доставки уточняйте у мастерской.",
      cornerButton: "Перейти в CORNER PRINTING ↗",
      cornerLogos: "Скачать бесплатные логотипы ↓",
      lineStoreTitle: "Магазин стикеров LINE", lineStoreBody: "Откройте для себя стикеры LINE от FUNtasia, в том числе Харуки и Ясахару в стиле чиби.", lineStoreButton: "Перейти в магазин стикеров LINE ↗",
      storeEyebrow: "Магазин FUNtasia · SUZURI", storeTitle: "FUNtasia в повседневной жизни.",
      storeBody: "Посмотрите товары FUNtasia в нашем магазине SUZURI. Ассортимент, цены и условия доставки указаны на странице магазина.", storeButton: "ПЕРЕЙТИ В МАГАЗИН SUZURI ↗",
      guildEyebrow: 'Сообщество · Discord', guildSub: 'Официальное сообщество FUNtasia — место встречи идей и творчества.',
      guildBody1: 'Обсуждайте создание музыки и саунд-дизайн, делитесь работами и общайтесь с другими авторами.',
      guildBody2: 'Мы принимаем <strong>сообщения об ошибках, вопросы о неполадках, предложения новых функций и улучшений</strong>.',
      guildBody3: 'Ваше мнение помогает формировать будущее FUNtasia.',
      guildButton: 'Присоединиться к Alchemist Guild ↗',
      aboutEyebrow: 'Об авторе', aboutBody: 'Hʉeliang играет на фортепиано с трёх лет и пишет музыку с шестнадцати. Он создаёт музыку и программы, делая творчество доступнее для всех.', aboutButton: 'Читать профиль',
      supportTitle: 'Нужная информация — без лишних поисков.', supportBody: 'Здесь собраны сведения о продуктах, контакты FUNtasia Records и полезные ресурсы.', supportButton: 'Раздел поддержки', supportNote: 'Предыдущие сайты FUNtasia Audio и FUNtasia Records по-прежнему доступны.',
      audioAlt: 'FUN Modulation Pack: изображение Chorus, Flanger и Phaser', recordsAlt: 'Иллюстрированная обложка FUNtasia Records с цветами', studioAlt: 'DAW FUNtasia Studio с дорожками и Device Rack', utilitiesAlt: 'FUNtasia Quick Launcher для Windows в теме Original Sage', storeAlt: "Чёрное худи FUNtasia с ботанической эмблемой forte шалфейно-зелёного цвета на груди.", goodsAlt: 'Обои FUNtasia Studio Original Sage',
      logoAria: 'Главная FUNtasia', navAria: 'Главная навигация', languageAria: 'Выбор языка сайта', quickAria: 'Поиск по интересам'
    },
    'zh-CN': {
      "title": "FUNtasia 官方网站｜FUNtasia Audio、Studio 与 Records",
      "description": "探索 FUNtasia Audio 的 VST3 插件与虚拟乐器、FUNtasia Studio 免费音乐学习软件、FUNtasia Records 音乐作品及创作工具。",
      "languageLabel": "语言",
      "heroEyebrow": "同一个创意世界",
      "heroTitle": "声音。创作。<br>想象力。",
      "heroLead": "从创造声音的工具，到分享音乐的舞台。在这里探索 FUNtasia 的创作世界。",
      "heroAudio": "浏览音频插件",
      "heroExplore": "探索 FUNtasia",
      "heroRecords": "聆听 Records 的音乐",
      "philosophyEyebrow": "FUNtasia Audio · 我们的理念",
      "philosophyTitle": "声音品质，不应由价格决定。",
      "philosophyLead": "即使免费，也追求专业水准。价格不同，不代表声音品质有高低之分；差异来自控制深度、创作自由度，以及开发者的经验与审美。",
      "freeTitle": "免费，也要认真对待品质。",
      "freeBody": "免费不等于声音妥协。我们希望每个人都能使用足以胜任专业制作的创作工具。",
      "proTitle": "更深入的控制，更自由的创作。",
      "proBody": "付费工具提供更专业的参数和声音塑造空间，而不是更高一级的音质。",
      "premiumTitle": "把创作者的经验融入声音。",
      "premiumBody": "音乐制作的长期积累、艺术判断与审美理念都进入产品设计。这种体验的价值，不只取决于功能数量。",
      "philosophyButton": "探索 FUNtasia Audio",
      "quickTitle": "想找什么？",
      "quickAudio": "查找插件",
      "quickRecords": "音乐与艺术家",
      "quickUtilities": "创作工具",
      "quickGoods": "免费壁纸",
      "quickSupport": "获取帮助",
      "exploreEyebrow": "探索 FUNtasia",
      "exploreTitle": "让创作拥有更多可能。",
      "exploreLead": "制作音乐、开发工具、分享作品。从这里发现 FUNtasia 的各个领域。",
      "audioTag": "音频软件 · 插件",
      "audioBody": "浏览已公开的效果器和虚拟乐器，了解功能、规格与下载方式。",
      "audioMore": "查看产品目录 →",
      "recordsTag": "音乐 · 艺术家",
      "recordsBody": "探索 FUNtasia Records 的音乐、艺术家、发行作品与个人资料。",
      "recordsMore": "探索 Records →",
      "studioTag": "数字音频工作站",
      "studioBody": "FUNtasia Studio v1.9.129 Beta 已发布：41 种 MIDI 效果器，包括 17 种原创 Signature 效果，并附带六语手册。",
      "studioMore": "访问 Studio 网站 →",
      "utilitiesTag": "Windows 工具",
      "utilitiesBody": "了解 FUNtasia Quick Launcher、Player、Mixer 和 Session Note 等 Windows 创作工具。",
      "utilitiesMore": "浏览实用工具 →",
      "goodsTag": "周边 · 免费壁纸",
      "goodsBody": "下载 21 张免费壁纸，以及七套 Windows 11 鼠标指针主题。",
      "goodsMore": "下载免费壁纸 →",
      cornerEyebrow: "推荐定制店铺",
      cornerTitle: "制作专属于你的 FUNtasia 周边。",
      cornerBody: "如果你希望自由选择 T 恤或连帽卫衣的面料、颜色和加工方式，我们推荐 CORNER PRINTING。你可以使用免费的官方标志素材，定制个人使用的商品。下单、价格及配送条件请以定制店铺为准。",
      cornerButton: "访问 CORNER PRINTING ↗",
      cornerLogos: "下载免费标志素材 ↓",
      lineStoreTitle: "LINE 贴图商店", lineStoreBody: "欢迎使用 FUNtasia 的 LINE 贴图，包括遥与优春的 Q 版角色贴图。", lineStoreButton: "访问 LINE 贴图商店 ↗",
      "storeEyebrow": "FUNtasia 商店 · SUZURI",
      "storeTitle": "让 FUNtasia 融入日常生活。",
      "storeBody": "在 SUZURI 商店查看 FUNtasia 周边商品、价格和配送详情。",
      "storeButton": "前往 SUZURI 商店 ↗",
      "guildEyebrow": "社区 · Discord",
      "guildSub": "让创意与灵感相遇的 FUNtasia 官方社区。",
      "guildBody1": "欢迎音乐制作人与声音设计爱好者交流经验、分享作品和想法。",
      "guildBody2": "我们同样欢迎<strong>问题反馈、故障排查、功能建议与改进意见</strong>。",
      "guildBody3": "一起塑造 FUNtasia 的未来。",
      "guildButton": "加入 Alchemist Guild ↗",
      "aboutEyebrow": "关于创作者",
      "aboutBody": "Hʉeliang 从三岁开始学习钢琴，十六岁开始作曲，同时创作音乐与软件，希望让更多人自由表达自己的创意。",
      "aboutButton": "阅读创作者介绍",
      "supportTitle": "轻松找到需要的信息。",
      "supportBody": "查找产品信息、FUNtasia Records 联系方式，以及更多帮助资源。",
      "supportButton": "查看支持信息",
      "supportNote": "FUNtasia Audio 与 FUNtasia Records 原有网站仍可访问。",
      "audioAlt": "FUN Modulation Pack 产品概念图，包括 Chorus、Flanger 和 Phaser",
      "recordsAlt": "花卉围绕的 FUNtasia Records 插画横幅",
      "studioAlt": "显示音轨和设备架的 FUNtasia Studio 工作界面",
      "utilitiesAlt": "采用 Original Sage 主题的 Windows 版 FUNtasia Quick Launcher",
      "storeAlt": "黑色 FUNtasia 连帽衫，胸前有鼠尾草绿色植物风格的 forte 徽标",
      "goodsAlt": "FUNtasia Studio Original Sage 壁纸",
      "logoAria": "FUNtasia 首页",
      "navAria": "主导航",
      "languageAria": "选择网站语言",
      "quickAria": "按主题浏览"
}
  };

  // The original Audio support appeal is preserved in full and localized with the home language.
  const appealKeys = ["eyebrow","title","copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10","ask1","ask2","ask3","button","after1","after2","after3","after4","after5"];
  const appealCopy = {
  "en": [
    "A Note From The Developer",
    "A chance to create,<br>for everyone.",
    "I have a developmental disability and related sensory sensitivities.",
    "As a student, I endured severe bullying while working to afford sound libraries and music equipment. Those experiences still affect me deeply, and I am currently receiving treatment for depression.",
    "Having faced these difficulties myself, there is something I sincerely hope for.",
    "A world where <strong>everyone has the chance to live as themselves and explore their potential</strong>, regardless of disability, financial circumstances, upbringing, or the challenges they face.",
    "To make music. To express something of their own.",
    "I do not want people to have to give up on that possibility because they cannot afford the tools.",
    "That belief is why I devote special care and effort to developing free plugins at FUNtasia Audio.",
    "To me, a free product is not worth less than a paid one. I take the quality and the breadth of our free offerings just as seriously.",
    "To be honest, the time and costs going into development are currently far out of balance with the revenue it brings in.",
    "Even so, I do not want to let go of this belief by reducing the number of free products or compromising their quality.",
    "That is why I am <strong>actively asking for support</strong> from those who believe in FUNtasia Audio and are in a position to help.",
    "Our Amazon Wish List includes development equipment as well as food and everyday essentials that help sustain this work.",
    "Your support makes a real difference in keeping development going and bringing creative tools to more people.",
    "VIEW OUR SUPPORT WISH LIST (AMAZON)",
    "Of course, if financial or other circumstances make it difficult to contribute, please do not worry about it at all.",
    "You never need to feel guilty for not providing support.",
    "Free plugins are here for everyone who needs them, with no hesitation or obligation.",
    "<strong>If you are enjoying making music and creating things in your own way, then one of my goals has already been fulfilled.</strong>",
    "And to everyone who supports this work, thank you from the bottom of my heart."
  ],
  "de": [
    "Eine Nachricht des Entwicklers",
    "Eine Chance, kreativ zu sein.<br>Für alle.",
    "Ich lebe mit einer Entwicklungsbehinderung und damit verbundenen sensorischen Überempfindlichkeiten.",
    "Während meiner Schulzeit wurde ich schwer gemobbt, als ich gleichzeitig arbeitete, um mir Soundbibliotheken und Musikausrüstung leisten zu können. Diese Erlebnisse wirken bis heute tief in mir nach, und ich bin derzeit wegen einer Depression in Behandlung.",
    "Weil ich diese Schwierigkeiten selbst erlebt habe, liegt mir ein Wunsch besonders am Herzen.",
    "Eine Welt, in der <strong>alle Menschen die Möglichkeit haben, sie selbst zu sein und ihr Potenzial zu entdecken</strong> – unabhängig von Behinderung, finanzieller Lage, ihrem Aufwachsen oder den Herausforderungen, vor denen sie stehen.",
    "Musik machen. Etwas Eigenes ausdrücken.",
    "Niemand soll diese Möglichkeit aufgeben müssen, nur weil die nötigen Werkzeuge zu teuer sind.",
    "Deshalb widme ich der Entwicklung kostenloser Plug-ins bei FUNtasia Audio besondere Sorgfalt und viel Arbeit.",
    "Für mich ist ein kostenloses Produkt nicht weniger wert als ein kostenpflichtiges. Qualität und Umfang unserer kostenlosen Angebote nehme ich genauso ernst.",
    "Ehrlich gesagt stehen Zeitaufwand und Kosten der Entwicklung derzeit in einem deutlichen Missverhältnis zu den Einnahmen.",
    "Trotzdem möchte ich diesen Grundsatz nicht aufgeben, indem ich weniger kostenlose Produkte anbiete oder ihre Qualität einschränke.",
    "Deshalb <strong>bitte ich ausdrücklich um Unterstützung</strong> von Menschen, die die Überzeugung von FUNtasia Audio teilen und helfen können.",
    "Unsere Amazon-Wunschliste enthält Entwicklungsausrüstung sowie Lebensmittel und Dinge des täglichen Bedarfs, die diese Arbeit ermöglichen.",
    "Deine Unterstützung hilft ganz konkret dabei, die Entwicklung fortzusetzen und kreative Werkzeuge mehr Menschen zugänglich zu machen.",
    "UNSERE AMAZON-WUNSCHLISTE ANSEHEN",
    "Wenn du aus finanziellen oder anderen Gründen nichts beitragen kannst, mach dir bitte keinerlei Sorgen.",
    "Du musst dich niemals schuldig fühlen, wenn du uns nicht unterstützt.",
    "Kostenlose Plug-ins sind für alle da, die sie brauchen – ohne Hemmungen und ohne Verpflichtung.",
    "<strong>Wenn du auf deine eigene Weise Freude an Musik und kreativem Schaffen hast, ist eines meiner Ziele bereits erreicht.</strong>",
    "Allen, die diese Arbeit unterstützen, danke ich von ganzem Herzen."
  ],
  "fr": [
    "Un mot du développeur",
    "La possibilité de créer,<br>pour tout le monde.",
    "Je vis avec un handicap du développement et des sensibilités sensorielles qui y sont liées.",
    "Pendant mes études, j’ai subi un harcèlement grave tout en travaillant pour pouvoir acheter des banques de sons et du matériel musical. Ces expériences me marquent encore profondément et je suis actuellement soigné pour une dépression.",
    "Après avoir traversé moi-même ces difficultés, il y a quelque chose que je souhaite sincèrement.",
    "Un monde où <strong>chacun peut être soi-même et explorer son potentiel</strong>, quels que soient son handicap, sa situation financière, son milieu d’origine ou les difficultés rencontrées.",
    "Faire de la musique. Exprimer quelque chose qui nous appartient.",
    "Je ne veux pas que quelqu’un doive renoncer à cette possibilité faute de pouvoir acheter les outils nécessaires.",
    "C’est cette conviction qui me pousse à apporter un soin et un travail particuliers aux plug-ins gratuits de FUNtasia Audio.",
    "Pour moi, un produit gratuit n’a pas moins de valeur qu’un produit payant. Je prends tout aussi au sérieux la qualité et l’étendue de nos offres gratuites.",
    "Pour être honnête, le temps et les coûts consacrés au développement sont actuellement très disproportionnés par rapport aux revenus générés.",
    "Pourtant, je ne veux pas abandonner cette conviction en réduisant le nombre de produits gratuits ou en sacrifiant leur qualité.",
    "C’est pourquoi je <strong>sollicite activement le soutien</strong> des personnes qui partagent les valeurs de FUNtasia Audio et qui peuvent aider.",
    "Notre liste de souhaits Amazon comprend du matériel de développement, mais aussi de la nourriture et des produits du quotidien qui permettent de poursuivre ce travail.",
    "Votre soutien fait une réelle différence pour continuer le développement et rendre les outils créatifs accessibles à davantage de personnes.",
    "CONSULTER NOTRE LISTE DE SOUHAITS AMAZON",
    "Bien entendu, si votre situation financière ou personnelle ne vous permet pas de contribuer, ne vous inquiétez surtout pas.",
    "Vous ne devez jamais vous sentir coupable de ne pas apporter de soutien.",
    "Les plug-ins gratuits sont là pour toutes les personnes qui en ont besoin, sans hésitation ni obligation.",
    "<strong>Si vous prenez plaisir à faire de la musique et à créer à votre manière, alors l’un de mes objectifs est déjà atteint.</strong>",
    "À toutes les personnes qui soutiennent ce travail, merci du fond du cœur."
  ],
  "ru": [
    "Обращение разработчика",
    "Возможность творить —<br>для каждого.",
    "У меня есть нарушение развития и связанная с ним повышенная сенсорная чувствительность.",
    "Во время учёбы мне пришлось пережить жестокую травлю, одновременно зарабатывая на звуковые библиотеки и музыкальное оборудование. Этот опыт до сих пор глубоко влияет на меня, и сейчас я прохожу лечение от депрессии.",
    "Пройдя через эти трудности, я искренне мечтаю об одном.",
    "О мире, где <strong>каждый может оставаться собой и раскрывать свой потенциал</strong> независимо от инвалидности, финансового положения, условий взросления или жизненных трудностей.",
    "Создавать музыку. Выражать что-то своё.",
    "Я не хочу, чтобы кому-то приходилось отказываться от этой возможности лишь потому, что он не может позволить себе необходимые инструменты.",
    "Именно поэтому я уделяю особое внимание и много сил разработке бесплатных плагинов FUNtasia Audio.",
    "Для меня бесплатный продукт не менее ценен, чем платный. Я одинаково серьёзно отношусь к качеству и разнообразию наших бесплатных предложений.",
    "Честно говоря, затраты времени и денег на разработку сейчас значительно превышают доходы от неё.",
    "И всё же я не хочу отказываться от этого принципа, сокращая количество бесплатных продуктов или снижая их качество.",
    "Поэтому я <strong>открыто прошу о поддержке</strong> тех, кому близка идея FUNtasia Audio и кто может помочь.",
    "В нашем списке желаний Amazon есть оборудование для разработки, продукты питания и повседневные вещи, которые помогают продолжать работу.",
    "Ваша поддержка действительно помогает развивать проект и делать творческие инструменты доступными большему числу людей.",
    "ПОСМОТРЕТЬ СПИСОК ЖЕЛАНИЙ AMAZON",
    "Конечно, если финансовые или другие обстоятельства не позволяют вам помочь, пожалуйста, не переживайте.",
    "Вам никогда не нужно чувствовать вину из-за того, что вы не можете поддержать нас.",
    "Бесплатные плагины доступны всем, кому они нужны, без стеснения и каких-либо обязательств.",
    "<strong>Если вы получаете удовольствие от музыки и творчества по-своему, значит, одна из моих целей уже достигнута.</strong>",
    "И всем, кто поддерживает эту работу, искреннее спасибо от всего сердца."
  ],
  "zh-CN": [
    "开发者的话",
    "让每个人<br>都有创作的机会。",
    "我有发育障碍，也因此对某些感官刺激比较敏感。",
    "学生时代，我曾遭受严重的欺凌，同时努力打工购买音源库和音乐设备。那些经历至今仍深深影响着我，目前我也在接受抑郁症治疗。",
    "经历过这些困难后，我始终有一个真切的愿望。",
    "希望创造一个世界：无论是否有残障、经济条件如何、成长背景怎样，或面对什么困难，<strong>每个人都能做自己，并探索自己的潜能</strong>。",
    "创作音乐，表达独属于自己的想法。",
    "我不希望任何人因为买不起创作工具而不得不放弃这一可能性。",
    "这也是我格外用心开发 FUNtasia Audio 免费插件的原因。",
    "对我而言，免费产品的价值并不低于付费产品。我同样认真对待免费产品的质量与丰富程度。",
    "坦率地说，目前投入开发的时间和成本，与获得的收入极不相称。",
    "即便如此，我也不愿通过减少免费产品或降低其质量来放弃自己的信念。",
    "因此，我<strong>真诚地寻求支持</strong>，希望认同 FUNtasia Audio 理念、同时有能力帮助的朋友能够支持我们。",
    "我们的 Amazon 心愿单不仅包括开发设备，也包括帮助维持创作工作的食品和日常必需品。",
    "你的支持能切实帮助我们继续开发，并让更多人用上创作工具。",
    "查看 Amazon 支持心愿单",
    "当然，如果经济状况或其他原因让你难以提供支持，请完全不必在意。",
    "你不需要因为无法支持我们而感到愧疚。",
    "免费插件向每一位需要的人开放，没有附加条件，也无需犹豫。",
    "<strong>只要你能够享受音乐与创作，用自己的方式表达想法，我的一个目标就已经实现了。</strong>",
    "也衷心感谢每一位支持这项工作的朋友。"
]
};
  const worldCopy = {"en":["ARCANA REVELIA is a fantasy world for your own stories. Use, adapt and share the designated setting materials for noncommercial projects (CC BY-NC 4.0). Contact us for commercial use. One World. Infinite Stories.","Explore the world →","ARCANA REVELIA: The Eternal Ensemble"],"de":["ARCANA REVELIA ist eine Fantasy-Welt für eigene Geschichten. Die freigegebenen Weltbeschreibungen dürfen nichtkommerziell genutzt, bearbeitet und weitergegeben werden (CC BY-NC 4.0). Kommerzielle Nutzung auf Anfrage.","Welt entdecken →","ARCANA REVELIA: The Eternal Ensemble"],"fr":["ARCANA REVELIA est un univers fantastique pour vos propres histoires. Les documents de référence désignés peuvent être utilisés, adaptés et partagés à des fins non commerciales (CC BY-NC 4.0). Usage commercial sur demande.","Explorer le monde →","ARCANA REVELIA : The Eternal Ensemble"],"ru":["ARCANA REVELIA — фантастический мир для ваших историй. Разрешённые материалы о мире можно использовать, изменять и распространять в некоммерческих целях (CC BY-NC 4.0). Коммерческое использование — по согласованию.","Открыть мир →","ARCANA REVELIA: The Eternal Ensemble"],"zh-CN":["ARCANA REVELIA 是一个可自由创作故事的幻想世界。指定的世界观设定资料可在非商业用途下使用、改编和再分发（CC BY-NC 4.0）。商业用途请另行咨询。","探索世界 →","ARCANA REVELIA：永恒五重奏"]};
  for (const [locale, values] of Object.entries(worldCopy)) {
    Object.assign(copy[locale], { worldBody: values[0], worldMore: values[1], worldAlt: values[2] });
  }
  const angelCopy = {"en":["Character Journal","Read Haruka and Yasaharu's conversations, daily life with Hʉeliang, and public FUNtasia news about music and development.","Visit Angel Channel →"],"de":["Charaktertagebuch","Gespräche von Haruka und Yasaharu, Alltag mit Hʉeliang und öffentliche Neuigkeiten zu Musik und Entwicklung bei FUNtasia.","Angel Channel öffnen →"],"fr":["Journal des personnages","Les conversations de Haruka et Yasaharu, le quotidien avec Hʉeliang et les nouvelles publiques de FUNtasia sur la musique et le développement.","Visiter Angel Channel →"],"ru":["Дневник персонажей","Беседы Харуки и Ясахару, повседневная жизнь с Hʉeliang и открытые новости FUNtasia о музыке и разработке.","Открыть Angel Channel →"],"zh-CN":["角色日记","遥与优春的对话、与 Hʉeliang 的日常，以及 FUNtasia 的音乐、开发和公开消息。","进入 Angel Channel →"]};
  for (const [locale, values] of Object.entries(angelCopy)) {
    Object.assign(copy[locale], { angelTag: values[0], angelBody: values[1], angelMore: values[2] });
  }
  const developerGuildCopy = {"en":["Independent Developers","A free, reviewed directory of independent audio developers and products from Japan, grounded in development philosophy and validation evidence.","Visit Guild →"],"de":["Unabhängige Entwickler","Ein kostenloses, geprüftes Verzeichnis unabhängiger Audioentwickler und Produkte aus Japan, gestützt auf Entwicklungsphilosophie und Prüfnachweise.","Guild öffnen →"],"fr":["Développeurs indépendants","Un annuaire gratuit de développeurs audio indépendants et de produits du Japon, examinés selon leur philosophie de développement et leurs preuves de validation.","Visiter Guild →"],"ru":["Независимые разработчики","Бесплатный каталог независимых аудиоразработчиков и продуктов из Японии с проверкой философии разработки и результатов тестирования.","Открыть Guild →"],"zh-CN":["独立开发者","基于开发理念和验证证据，免费收录并介绍来自日本的独立音频开发者及其产品。","进入 Guild →"]};
  for (const [locale, values] of Object.entries(developerGuildCopy)) {
    Object.assign(copy[locale], { developerGuildTag: values[0], developerGuildBody: values[1], developerGuildMore: values[2] });
  }
  // Creator partner preview: localized public information, no enrollment.
  const partnerPreviewCopy = {
  "en": [
    "COMING SOON · IN DEVELOPMENT",
    "We're building a partner program for musicians, YouTubers, educators and sound designers. Sharing free plugins and creating useful content will count alongside sales.",
    "Planned standard commission rates on eligible product revenue before tax",
    "Grow by sharing free plugins",
    "FUNtasia Contribution Points (FCP) reward creative contributions. You can qualify for Ambassador review without making a sale.",
    "365-day attribution",
    "Eligible repeat purchases and existing customers count, too. Customers will also be able to choose a creator to support indefinitely and change or remove that choice.",
    "$10 minimum payout · No earnings cap",
    "Creators will have an annual allowance of 10 NFR products, with additional approvals possible. Ambassadors will get ALL ACCESS to eligible products. The standard commission confirmation period is planned to be 30 days.",
    "Create and review freely",
    "No joining fee, sales or posting quotas, or exclusivity. Positive reviews are not required, and legitimately earned ranks are protected.",
    "The program is in development. Applications, registration and payouts have not started. Final participation terms and the launch date will be announced when the program opens."
  ],
  "de": [
    "DEMNÄCHST · IN ENTWICKLUNG",
    "Wir entwickeln ein Partnerprogramm für Musiker, YouTuber, Lehrende und Sounddesigner. Neben Verkäufen zählen auch die Vorstellung kostenloser Plugins und kreative Beiträge.",
    "Geplante Standardprovision auf anrechenbare Produktumsätze ohne Steuern",
    "Aufstieg auch mit kostenlosen Plugins",
    "Kreative Beiträge werden mit FUNtasia Contribution Points (FCP) bewertet. Auch ohne Verkäufe ist eine Prüfung für den Ambassador-Rang möglich.",
    "365 Tage Zuordnung",
    "Auch berechtigte Wiederholungskäufe und Empfehlungen an Bestandskunden zählen. Kunden sollen einen Creator freiwillig auf unbestimmte Zeit unterstützen und diese Wahl ändern oder aufheben können.",
    "Mindestauszahlung 10 USD · Keine Provisionsobergrenze",
    "Creator erhalten jährlich Zugang zu 10 NFR-Produkten; weitere Freigaben sind möglich. Ambassadors erhalten ALL ACCESS zu berechtigten Produkten. Die reguläre Bestätigungsfrist für Provisionen soll 30 Tage betragen.",
    "Kreative und redaktionelle Freiheit",
    "Keine Teilnahmegebühr, Verkaufs- oder Veröffentlichungspflichten und keine Exklusivität. Positive Rezensionen sind nicht erforderlich. Rechtmäßig erworbene Ränge werden geschützt.",
    "Das Programm ist in Entwicklung. Bewerbungen, Registrierung und Auszahlungen haben noch nicht begonnen. Die endgültigen Teilnahmebedingungen und der Starttermin werden zur Veröffentlichung bekannt gegeben."
  ],
  "fr": [
    "BIENTÔT · EN DÉVELOPPEMENT",
    "Nous préparons un programme de partenariat pour les musiciens, vidéastes, enseignants et sound designers. Les ventes, la présentation de plugins gratuits et les contributions créatives seront valorisées.",
    "Taux de commission standard prévus sur les ventes éligibles hors taxes",
    "Progresser grâce aux plugins gratuits",
    "Les FUNtasia Contribution Points (FCP) récompensent les contributions créatives. Même sans vente, il sera possible de devenir éligible à l'examen du rang Ambassador.",
    "Attribution pendant 365 jours",
    "Les achats répétés et les recommandations aux clients existants seront éligibles si les conditions d’attribution sont remplies. Les clients pourront aussi choisir de soutenir un créateur sans limite de durée et modifier ou retirer ce choix.",
    "Versement minimum de 10 USD · Commissions sans plafond",
    "Les Creators disposeront de 10 produits NFR par an, avec possibilité d’autorisations supplémentaires. Les Ambassadors bénéficieront de l’ALL ACCESS aux produits éligibles. Le délai normal de validation des commissions prévu est de 30 jours.",
    "Liberté de création et de critique",
    "Aucun frais d'inscription, quota de vente ou de publication, ni exclusivité. Aucun avis positif n’est exigé. Les rangs acquis légitimement sont protégés.",
    "Le programme est en cours de développement. Les candidatures, inscriptions et versements n’ont pas commencé. Les conditions définitives et la date de lancement seront annoncées à l’ouverture."
  ],
  "ru": [
    "СКОРО · В РАЗРАБОТКЕ",
    "Мы готовим партнёрскую программу для музыкантов, авторов YouTube, преподавателей и саунд-дизайнеров. Помимо продаж будут учитываться обзоры бесплатных плагинов и творческие достижения.",
    "Планируемые стандартные ставки вознаграждения от учитываемой выручки без налогов",
    "Рост благодаря бесплатным плагинам",
    "Творческий вклад оценивается баллами FUNtasia Contribution Points (FCP). Претендовать на рассмотрение для ранга Ambassador можно даже без продаж.",
    "Атрибуция в течение 365 дней",
    "При соблюдении условий атрибуции учитываются повторные покупки и рекомендации существующим клиентам. Клиенты смогут добровольно выбрать автора для бессрочной поддержки, изменить или отменить этот выбор.",
    "Минимальная выплата 10 USD · Без лимита вознаграждения",
    "Для Creator предусмотрено 10 NFR-продуктов в год с возможностью дополнительного одобрения. Ambassador получит ALL ACCESS к участвующим продуктам. Обычный срок подтверждения вознаграждения — 30 дней по плану.",
    "Свобода творчества и обзоров",
    "Без вступительных взносов, квот продаж или публикаций и эксклюзивности. Положительные обзоры не обязательны. Законно полученные ранги защищаются.",
    "Программа находится в разработке. Приём заявок, регистрация и выплаты ещё не начались. Окончательные условия участия и дата запуска будут объявлены при открытии."
  ],
  "zh-CN": [
    "即将推出 · 开发中",
    "我们正在为音乐人、YouTube 创作者、教育工作者和声音设计师筹备合作伙伴计划。除了销售，免费插件推广和创作贡献也会得到认可。",
    "计划中的标准佣金比例（按符合条件的税前产品销售收入计算）",
    "仅推广免费插件也能晋级",
    "通过 FUNtasia Contribution Points（FCP）评估创作贡献。即使没有销售业绩，也可以达到 Ambassador 晋级审核条件。",
    "365 天归因有效期",
    "符合归因条件的复购及向现有客户推荐也可获得佣金。购买者还可自愿长期支持指定创作者，并随时修改或解除关联。",
    "最低提现 10 美元 · 佣金无上限",
    "CREATOR 每年可领取 10 款 NFR 产品，也可申请额外授权；AMBASSADOR 可享符合条件产品的 ALL ACCESS。常规佣金确认期计划为 30 天。",
    "创作与评价自由",
    "无参与费用、销售或发布指标，也无独家合作要求。不强制好评，并保护正当获得的等级。",
    "计划仍在开发中，申请、注册及佣金支付尚未开放。正式参与条件和上线日期将在计划开放时公布。"
  ]
};
  const partnerPreviewKeys = ["partnerPreview_status","partnerPreview_intro","partnerPreview_rate","partnerPreview_free_title","partnerPreview_free","partnerPreview_attribution_title","partnerPreview_attribution","partnerPreview_reward_title","partnerPreview_reward","partnerPreview_freedom_title","partnerPreview_freedom","partnerPreview_note"];
  for (const [locale, values] of Object.entries(partnerPreviewCopy)) {
    partnerPreviewKeys.forEach((key, index) => { copy[locale][key] = values[index]; });
  }
  const socialCopy = {
    en: ['Creativity Belongs to Everyone.', 'Explore our commitment to diversity, human rights, education, culture, animal welfare, the environment, peace and creative freedom.', 'Explore Social Commitment →'],
    de: ['Kreativität gehört allen.', 'Entdecken Sie unser Engagement für Vielfalt, Menschenrechte, Bildung, Kultur, Tierschutz, Umwelt, Frieden und kreative Freiheit.', 'Unser gesellschaftliches Engagement →'],
    fr: ['La créativité appartient à tous.', 'Découvrez notre engagement pour la diversité, les droits humains, l’éducation, la culture, le bien-être animal, l’environnement, la paix et la liberté de création.', 'Découvrir nos engagements →'],
    ru: ['Творчество принадлежит каждому.', 'Наши ценности: многообразие, права человека, образование, культура, защита животных, окружающая среда, мир и свобода творчества.', 'Наши общественные принципы →'],
    'zh-CN': ['创作自由属于每一个人。', '了解 FUNtasia 对多元包容、人权、教育、文化、动物福利、环境保护、和平与创作自由的承诺。', '了解社会责任理念与活动 →']
  };
  for (const [locale, values] of Object.entries(socialCopy)) {
    [copy[locale].socialTitle, copy[locale].socialCopy, copy[locale].socialMore] = values;
  }
  const lifestyleCopy = {
    en: ['From your desktop to everyday life. Thoughtful products and ideas for music creators.', 'Coming soon', 'Explore Lifestyle →'],
    de: ['Vom Desktop in den Alltag. Produkte und Ideen für das Leben von Musikschaffenden.', 'In Vorbereitung', 'Lifestyle entdecken →'],
    fr: ['Du bureau au quotidien. Des produits et des idées pour la vie des créateurs de musique.', 'En préparation', 'Découvrir Lifestyle →'],
    ru: ['От рабочего стола к повседневной жизни. Вещи и идеи для музыкантов и авторов.', 'В подготовке', 'Открыть Lifestyle →'],
    'zh-CN': ['从桌面到日常生活。为音乐创作者介绍值得关注的产品与生活灵感。', '筹备中', '了解 Lifestyle →']
  };
  for (const [locale, values] of Object.entries(lifestyleCopy)) {
    [copy[locale].lifestyleCopy, copy[locale].lifestyleStatus, copy[locale].lifestyleMore] = values;
  }
  const appealNodes = appealKeys.map(key => document.querySelector('[data-appeal="' + key + '"]'));
  const appealOriginal = appealNodes.map(node => node?.innerHTML ?? '');

  const original = {};
  const bindings = {};
  for (const [key, selector] of Object.entries(selectors)) {
    const node = document.querySelector(selector);
    if (!node) continue;
    bindings[key] = node;
    original[key] = htmlKeys.has(key) ? node.innerHTML : node.textContent;
  }
  const altBindings = {};
  for (const [key, selector] of Object.entries(imageAltSelectors)) {
    const node = document.querySelector(selector);
    if (!node) continue;
    altBindings[key] = node;
    original[key] = node.getAttribute('alt') || '';
  }
  original.title = document.title;
  original.description = document.querySelector('meta[name="description"]')?.content || '';
  original.logoAria = document.querySelector('.logo')?.getAttribute('aria-label') || '';
  original.navAria = document.querySelector('.nav')?.getAttribute('aria-label') || '';
  original.languageAria = document.querySelector('#home-language')?.getAttribute('aria-label') || '';
  original.quickAria = document.querySelector('.quick-paths')?.getAttribute('aria-label') || '';

  const catalogLinks = [...document.querySelectorAll('a[href="catalog/ja/"]')];
  const recordsLinks = [...document.querySelectorAll('a[href="records/"]')];
  const utilityLinks = [...document.querySelectorAll('a[href="utilities/"]')];
  const goodsLinks = [...document.querySelectorAll('a[href="goods/"]')];
  const angelLinks = [...document.querySelectorAll('a[href="angel-channel/"], #angel-channel-entrance')];
  const worldLinks = [...document.querySelectorAll('a[href="world/"]')];
  const studioLinks = [...document.querySelectorAll('a[href="studio/official/ja/"]')];
  const developerGuildLinks = [...document.querySelectorAll('a[href="guild/"]')];
  const aboutLinks = [...document.querySelectorAll('a[href="about/"]')];
  const supportLinks = [...document.querySelectorAll('a[href="support/"]')];
  const select = document.querySelector('#home-language');

  function browserLocale() {
    const prefs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages : [navigator.language || ''];
    for (const pref of prefs) {
      const language = String(pref).toLowerCase().replace('_', '-');
      if (/^zh(?:$|-(?:cn|sg|hans)(?:-|$))/.test(language)) return 'zh-CN';
      const base = language.split('-')[0];
      if (supported.includes(base)) return base;
    }
    return 'en';
  }
  function savedLocale() {
    try {
      const value = localStorage.getItem(storageKey);
      return supported.includes(value) ? value : null;
    } catch {
      return null;
    }
  }
  function queryLocale() {
    const requested = new URLSearchParams(location.search).get('lang');
    const normalized = String(requested || '').toLowerCase().replace(/_/g, '-');
    return /^zh(?:$|-(?:cn|sg|hans)(?:-|$))/.test(normalized)
      ? 'zh-CN' : (supported.includes(requested) ? requested : null);
  }
  function applyLocale(locale, remember = false) {
    if (!supported.includes(locale)) return;
    const strings = locale === 'ja' ? original : copy[locale];
    for (const [key, node] of Object.entries(bindings)) {
      const value = strings[key] ?? original[key];
      if (htmlKeys.has(key)) node.innerHTML = value;
      else node.textContent = value;
    }
    for (const [key, node] of Object.entries(altBindings)) {
      node.setAttribute('alt', strings[key] ?? original[key]);
    }
    const appealStrings = locale === 'ja' ? appealOriginal : appealCopy[locale];
    appealNodes.forEach((node, index) => { if (node) node.innerHTML = appealStrings[index]; });
    document.documentElement.lang = locale;
    document.title = strings.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = strings.description;
    document.querySelector('.logo')?.setAttribute('aria-label', strings.logoAria);
    document.querySelector('.nav')?.setAttribute('aria-label', strings.navAria);
    select?.setAttribute('aria-label', strings.languageAria);
    document.querySelector('.quick-paths')?.setAttribute('aria-label', strings.quickAria);
    const audioAbout = document.querySelector('#audio-philosophy a[href^="/audio/about/"]');
    if (audioAbout) {
      audioAbout.href = '/audio/about/' + (locale === 'zh-CN' ? 'zh-cn' : locale) + '/';
      audioAbout.textContent = ({ja:'FUNtasia Audioについて',en:'About FUNtasia Audio',de:'Über FUNtasia Audio',fr:'À propos de FUNtasia Audio',ru:'О FUNtasia Audio','zh-CN':'关于 FUNtasia Audio'})[locale];
    }
    for (const link of catalogLinks) link.href = 'catalog/' + (locale === 'zh-CN' ? 'zh-cn' : locale) + '/';
    for (const link of recordsLinks) link.href = locale === 'ja' ? 'records/' : 'records/' + (locale === 'zh-CN' ? 'zh-cn' : locale) + '/';
    for (const link of utilityLinks) link.href = 'utilities/?lang=' + locale;
    for (const link of goodsLinks) link.href = 'goods/?lang=' + locale;
    for (const link of angelLinks) link.href = 'angel-channel/?lang=' + (locale === 'ja' ? 'ja' : 'en');
    const cornerLogos = document.querySelector('#corner-printing .corner-logos');
    if (cornerLogos) cornerLogos.href = 'goods/?lang=' + locale + '#logos';
    for (const link of worldLinks) link.href = locale === 'ja' ? 'world/' : 'world/?lang=en';
    for (const link of studioLinks) link.href = locale === 'ja' ? 'studio/official/ja/' : (locale === 'ru' ? 'studio/official/ru/' : (locale === 'zh-CN' ? 'studio/official/zh-cn/' : 'studio/official/'));
    for (const link of developerGuildLinks) link.href = locale === 'ja' ? 'guild/ja/index.html' : 'guild/en/index.html';
    for (const link of aboutLinks) link.href = locale === 'zh-CN' ? 'about/zh-cn/' : 'about/?lang=' + locale;
    for (const link of supportLinks) link.href = locale === 'zh-CN' ? 'support/zh-cn/' : 'support/';
    for (const link of document.querySelectorAll('[data-social-link]')) {
      link.href = locale === 'ja' ? 'social-commitment/' : 'social-commitment/en.html';
    }
    for (const link of document.querySelectorAll('[data-lifestyle-link]')) {
      link.href = locale === 'ja' ? 'lifestyle/' : 'lifestyle/en.html';
    }
    if (select) select.value = locale;
    if (remember) {
      try { localStorage.setItem(storageKey, locale); } catch { /* Browsing without local storage is supported. */ }
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        history.replaceState(history.state, '', url.pathname + url.search + url.hash);
      }
    }
  }

  applyLocale(queryLocale() || savedLocale() || browserLocale());
  select?.addEventListener('change', () => applyLocale(select.value, true));
})();
