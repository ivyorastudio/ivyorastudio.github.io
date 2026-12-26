/* Extra languages. Arabic and English live in index.html.
   items: one entry per game or app, keyed by its icon name ("g-lumenfall.webp" -> "lumenfall"). Anything missing shows in English.
   New language: copy one block, translate it, and it appears in the language list by itself. */
const LANGS = {
  fr: {
    label: "Français",
    ui: {
      navGames: "Jeux", navSoon: "Bientôt", navApps: "Applis", navAbout: "À propos", navContact: "Contact", menu: "Menu", language: "Langue",
      badge: "Studio de jeux indépendant",
      tagline: "<b>Votre prochain jeu préféré commence ici.</b><br>Énigmes, courses, aventures et fermes. Un jeu pour chaque humeur.",
      ctaGames: "Jouer maintenant", ctaSoon: "Voir les prochains jeux",
      totals: ["jeux IVYORA", "disponibles", "à venir"],
      gamesTitle: "Disponibles sur Google Play", gamesLead: "Téléchargez gratuitement et jouez sur votre téléphone.",
      play: "Télécharger sur Google Play", allGames: "IVYORA sur Google Play", privacyGame: "Confidentialité", live: "Disponible",
      soonTitle: "Bientôt chez IVYORA", soonLead: "Les jeux sur lesquels nous travaillons en ce moment. Choisissez un genre et découvrez la suite.", soon: "Bientôt",
      genres: { all: "Tous", action: "Action", adventure: "Aventure", racing: "Course", sim: "Simulation", style: "Mode", puzzle: "Réflexes", kids: "Enfants" },
      appLive: "Disponible", appPlay: "Télécharger sur Google Play", appsTitle: "Les applis IVYORA", appsLead: "Le même soin que dans nos jeux, au service de votre journée.",
      aboutTitle: "Un studio, mille univers",
      aboutLead: "IVYORA est un studio indépendant qui crée des jeux de tous genres, de l'énigme résolue en une minute au monde où l'on reste des semaines.",
      values: [["Un jeu pour chaque humeur", "Action, énigmes, course, cuisine et ferme : il y a toujours de quoi jouer."], ["Nos propres idées", "Des mondes, des personnages et des défis conçus au studio."], ["Arabe et anglais", "L'arabe fait partie de nos jeux dès le départ, ce n'est pas un ajout tardif."], ["À votre écoute", "Les avis des joueurs façonnent la prochaine mise à jour."]],
      contactTitle: "Une idée ou une remarque ? Écrivez-nous",
      copy: "Copier l'adresse", copied: "Adresse copiée ✓", copyFail: "Copie impossible, sélectionnez l'adresse",
      privacyBL: "Confidentialité Beyond Logic", privacyAS: "Confidentialité Arena of Snakes", privacyNQ: "Confidentialité NASQ", rights: "Tous droits réservés"
    },
    items: {
      "beyond-logic": { sub: "Des énigmes qui trompent votre esprit", desc: "Faites-vous confiance à votre logique ? Des miroirs qui inversent vos gestes, des nombres qui cachent des images et des défis qu'on résout parfois en ne faisant rien. Il faudra voir ce que les autres ne voient pas.", stats: ["niveaux", "mondes", "types d'énigmes"] },
      "arena": { sub: "Mangez, grandissez, soyez le plus malin", desc: "Devenez le plus long serpent ! Chaque personnage a son pouvoir et chaque arène ses règles : pistes de vitesse, puits de gravité, lave qui jaillit sous votre queue et rivaux qui anticipent vos mouvements.", stats: ["personnages", "arènes", "défis"] },
      "lumenfall": { sub: "Aventure et plateformes", desc: "La lumière des étoiles a été volée et Kip doit la ramener. Sautez, planez et combattez à travers 10 mondes peints, chacun gardé par son boss." },
      "thief-master": { sub: "Infiltration et énigmes", desc: "Évitez les gardes, crochetez les serrures et filez avec le butin sans être vu. 36 missions où chaque pas fait du bruit." },
      "neon-apex": { sub: "Course urbaine en 3D", desc: "Dérapez, sautez et osez le raccourci le plus risqué. 19 circuits entre villes néon, déserts et montagnes, et 12 voitures à régler." },
      "last-survivor": { sub: "Action et survie", desc: "Les vagues ne s'arrêtent jamais et vous êtes seul dans l'arène. Choisissez parmi 16 héros, fusionnez vos armes et résistez à des boss qui changent de forme." },
      "farmoria": { sub: "Simulation de ferme", desc: "Commencez avec un petit cottage et un champ paisible, puis bâtissez une ferme pleine de vie. Plantez, récoltez, élevez des animaux et regardez passer les saisons." },
      "spoonvale": { sub: "Cuisine et restaurants", desc: "Pizza au four en briques, boulangerie de l'aube et nouilles au wok. Servez la foule et découvrez les recettes secrètes d'une île chaleureuse." },
      "glow-up": { sub: "Studio de beauté et de mode", desc: "Un studio complet entre vos mains : soins, maquillage, coiffure et plus de 500 pièces de mode. Créez le look, puis présentez-le en concours." },
      "color-shift": { sub: "Vitesse et concentration", desc: "Passez à la bonne couleur au bon moment et traversez. Des règles simples, une vitesse qui monte et une dernière partie qui n'est jamais la dernière." },
      "colorland": { sub: "Coloriage et apprentissage", desc: "Plus de 100 coloriages et des jeux éducatifs sur les formes, les nombres et la mémoire, avec une aide bienveillante et sans jamais perdre." },
      "nasq": { sub: "Tâches, habitudes et concentration", desc: "Un espace personnel et paisible qui réunit toute votre journée : tâches, habitudes, concentration et prière, avec le Saint Coran.", features: [["Planifiez votre journée", "Tâches, rappels, calendrier et planning hebdomadaire"], ["Créez des habitudes", "Un jardin qui grandit avec vous, sans pénalité pour les jours manqués"], ["Concentrez-vous", "Des sessions qui mettent en pause les applis de votre choix"], ["Vos données restent à vous", "Sans compte, sans publicité, et utilisable hors ligne"]] }
    }
  },

  es: {
    label: "Español",
    ui: {
      navGames: "Juegos", navSoon: "Próximamente", navApps: "Apps", navAbout: "Nosotros", navContact: "Contacto", menu: "Menú", language: "Idioma",
      badge: "Estudio de juegos independiente",
      tagline: "<b>Tu próximo juego favorito empieza aquí.</b><br>Puzles, carreras, aventuras y granjas. Un juego para cada momento.",
      ctaGames: "Jugar ahora", ctaSoon: "Ver lo que viene",
      totals: ["juegos de IVYORA", "disponibles", "en camino"],
      gamesTitle: "Disponibles en Google Play", gamesLead: "Descárgalos gratis y empieza a jugar en tu móvil.",
      play: "Descargar en Google Play", allGames: "IVYORA en Google Play", privacyGame: "Privacidad", live: "Disponible",
      soonTitle: "Próximamente en IVYORA", soonLead: "Los juegos en los que trabajamos ahora mismo. Elige tu género y mira lo que viene.", soon: "Próximamente",
      genres: { all: "Todos", action: "Acción", adventure: "Aventura", racing: "Carreras", sim: "Simulación", style: "Moda", puzzle: "Habilidad", kids: "Niños" },
      appLive: "Disponible", appPlay: "Descargar en Google Play", appsTitle: "Apps de IVYORA", appsLead: "El mismo cuidado que ponemos en nuestros juegos, pensado para tu día.",
      aboutTitle: "Un estudio, muchos mundos",
      aboutLead: "IVYORA es un estudio independiente que crea juegos de todo tipo, desde un puzle que resuelves en un minuto hasta un mundo en el que vives durante semanas.",
      values: [["Un juego para cada momento", "Acción, puzles, carreras, cocina y granjas. Siempre hay algo para tu día."], ["Ideas propias", "Mundos, personajes y retos diseñados en el estudio."], ["Árabe e inglés", "El árabe forma parte de nuestros juegos desde el principio, no es un añadido."], ["Te escuchamos", "Las opiniones de los jugadores dan forma a la próxima actualización."]],
      contactTitle: "¿Tienes una idea o un comentario? Escríbenos",
      copy: "Copiar correo", copied: "Correo copiado ✓", copyFail: "No se pudo copiar, selecciónalo a mano",
      privacyBL: "Privacidad de Beyond Logic", privacyAS: "Privacidad de Arena of Snakes", privacyNQ: "Privacidad de NASQ", rights: "Todos los derechos reservados"
    },
    items: {
      "beyond-logic": { sub: "Puzles que engañan a tu mente", desc: "¿Confías en tu lógica? Espejos que invierten tus movimientos, números que esconden imágenes y retos que a veces se resuelven sin hacer nada. Tendrás que ver lo que otros no ven.", stats: ["niveles", "mundos", "tipos de puzle"] },
      "arena": { sub: "Come, crece y sé más listo que todos", desc: "¡Conviértete en la serpiente más larga! Cada personaje tiene su habilidad y cada arena sus reglas: carriles de velocidad, pozos de gravedad, lava que estalla bajo tu cola y rivales que predicen tus movimientos.", stats: ["personajes", "arenas", "retos"] },
      "lumenfall": { sub: "Aventura de plataformas", desc: "Han robado la luz de las estrellas y Kip debe recuperarla. Salta, planea y lucha a través de 10 mundos pintados, cada uno con su propio jefe." },
      "thief-master": { sub: "Sigilo y puzles", desc: "Esquiva a los guardias, abre las cerraduras y escapa con el botín antes de que alguien lo note. 36 misiones en las que cada paso hace ruido." },
      "neon-apex": { sub: "Carreras urbanas en 3D", desc: "Derrapa, salta y toma el atajo más arriesgado. 19 circuitos entre ciudades de neón, desiertos y montañas, y 12 coches para ajustar a tu gusto." },
      "last-survivor": { sub: "Acción y supervivencia", desc: "Las oleadas no paran y estás solo en la arena. Elige entre 16 héroes, fusiona tus armas y resiste a jefes que cambian de forma." },
      "farmoria": { sub: "Simulación de granja", desc: "Empieza con una casita y un campo tranquilo, y crea una granja llena de vida. Siembra, cosecha, cría animales y mira pasar las estaciones." },
      "spoonvale": { sub: "Cocina y restaurantes", desc: "Pizza en horno de ladrillo, una panadería al amanecer y fideos en el wok. Atiende a la multitud y descubre recetas secretas en una isla acogedora." },
      "glow-up": { sub: "Estudio de belleza y moda", desc: "Un estudio completo en tus manos: cuidado de la piel, maquillaje, peinados y más de 500 prendas. Crea el look y llévalo a la competición." },
      "color-shift": { sub: "Velocidad y concentración", desc: "Cambia al color correcto en el momento justo y pasa. Reglas simples, velocidad creciente y un último intento que nunca es el último." },
      "colorland": { sub: "Colorear y aprender", desc: "Más de 100 dibujos para colorear y juegos educativos de formas, números y memoria, con ayuda amable y sin perder nunca." },
      "nasq": { sub: "Tareas, hábitos y concentración", desc: "Un espacio personal y tranquilo que reúne todo tu día: tareas, hábitos, concentración y oración, con el Sagrado Corán.", features: [["Planifica tu día", "Tareas, recordatorios, calendario y plan semanal"], ["Crea hábitos", "Un jardín que crece contigo, sin castigo por los días perdidos"], ["Concéntrate sin distracciones", "Sesiones que pausan las apps que elijas"], ["Tus datos son tuyos", "Sin cuenta, sin anuncios y funciona sin conexión"]] }
    }
  },

  pt: {
    label: "Português",
    ui: {
      navGames: "Jogos", navSoon: "Em breve", navApps: "Apps", navAbout: "Sobre", navContact: "Contato", menu: "Menu", language: "Idioma",
      badge: "Estúdio de jogos independente",
      tagline: "<b>Seu próximo jogo favorito começa aqui.</b><br>Quebra-cabeças, corridas, aventuras e fazendas. Um jogo para cada momento.",
      ctaGames: "Jogar agora", ctaSoon: "Ver o que vem aí",
      totals: ["jogos da IVYORA", "disponíveis", "a caminho"],
      gamesTitle: "Disponíveis no Google Play", gamesLead: "Baixe de graça e comece a jogar no celular.",
      play: "Baixar no Google Play", allGames: "IVYORA no Google Play", privacyGame: "Privacidade", live: "Disponível",
      soonTitle: "Em breve na IVYORA", soonLead: "Os jogos em que estamos trabalhando agora. Escolha o gênero e veja o que vem por aí.", soon: "Em breve",
      genres: { all: "Todos", action: "Ação", adventure: "Aventura", racing: "Corrida", sim: "Simulação", style: "Moda", puzzle: "Habilidade", kids: "Infantil" },
      appLive: "Disponível", appPlay: "Baixar no Google Play", appsTitle: "Apps da IVYORA", appsLead: "O mesmo cuidado dos nossos jogos, feito para o seu dia.",
      aboutTitle: "Um estúdio, muitos mundos",
      aboutLead: "A IVYORA é um estúdio independente que cria jogos de todos os tipos, de um enigma resolvido em um minuto a um mundo para viver por semanas.",
      values: [["Um jogo para cada momento", "Ação, enigmas, corrida, cozinha e fazenda. Sempre há algo para o seu dia."], ["Ideias próprias", "Mundos, personagens e desafios criados no estúdio."], ["Árabe e inglês", "O árabe faz parte dos nossos jogos desde o início, não é um acréscimo."], ["Ouvimos você", "A opinião dos jogadores molda a próxima atualização."]],
      contactTitle: "Tem uma ideia ou sugestão? Fale com a gente",
      copy: "Copiar e-mail", copied: "E-mail copiado ✓", copyFail: "Não foi possível copiar, selecione o e-mail",
      privacyBL: "Privacidade do Beyond Logic", privacyAS: "Privacidade do Arena of Snakes", privacyNQ: "Privacidade do NASQ", rights: "Todos os direitos reservados"
    },
    items: {
      "beyond-logic": { sub: "Enigmas que enganam a mente", desc: "Você confia na sua lógica? Espelhos que invertem seus movimentos, números que escondem imagens e desafios que às vezes se resolvem sem fazer nada. Você vai precisar ver o que os outros não veem.", stats: ["fases", "mundos", "tipos de enigma"] },
      "arena": { sub: "Coma, cresça e supere todo mundo", desc: "Torne-se a maior cobra de todas! Cada personagem tem uma habilidade e cada arena tem suas regras: pistas de velocidade, poços de gravidade, lava que explode sob a sua cauda e rivais que preveem seus movimentos.", stats: ["personagens", "arenas", "desafios"] },
      "lumenfall": { sub: "Aventura de plataforma", desc: "A luz das estrelas foi roubada e Kip precisa trazê-la de volta. Pule, plane e lute por 10 mundos pintados, cada um guardado por seu chefe." },
      "thief-master": { sub: "Furtividade e enigmas", desc: "Passe pelos guardas, abra as fechaduras e fuja com o tesouro antes que alguém perceba. 36 missões em que cada passo faz barulho." },
      "neon-apex": { sub: "Corrida de rua em 3D", desc: "Faça drift, salte e pegue o atalho mais arriscado. 19 pistas entre cidades de neon, desertos e montanhas, e 12 carros para ajustar do seu jeito." },
      "last-survivor": { sub: "Ação e sobrevivência", desc: "As ondas não param e você está só na arena. Escolha entre 16 heróis, combine suas armas e resista a chefes que mudam de forma." },
      "farmoria": { sub: "Simulação de fazenda", desc: "Comece com uma casinha e um campo tranquilo e construa uma fazenda cheia de vida. Plante, colha, crie animais e veja as estações passarem." },
      "spoonvale": { sub: "Cozinha e restaurantes", desc: "Pizza no forno a lenha, padaria ao amanhecer e macarrão na wok. Atenda a multidão e descubra receitas secretas em uma ilha acolhedora." },
      "glow-up": { sub: "Estúdio de beleza e moda", desc: "Um estúdio completo nas suas mãos: skincare, maquiagem, cabelo e mais de 500 peças de moda. Monte o visual e leve para a competição." },
      "color-shift": { sub: "Velocidade e foco", desc: "Troque para a cor certa na hora certa e passe. Regras simples, velocidade crescente e uma última tentativa que nunca é a última." },
      "colorland": { sub: "Colorir e aprender", desc: "Mais de 100 desenhos para colorir e jogos educativos de formas, números e memória, com ajuda gentil e sem derrotas." },
      "nasq": { sub: "Tarefas, hábitos e foco", desc: "Um espaço pessoal e tranquilo que reúne todo o seu dia: tarefas, hábitos, foco e oração, com o Alcorão Sagrado.", features: [["Planeje seu dia", "Tarefas, lembretes, calendário e plano semanal"], ["Crie hábitos", "Um jardim que cresce com você, sem punição pelos dias perdidos"], ["Foque sem distrações", "Sessões que pausam os apps que você escolher"], ["Seus dados são seus", "Sem conta, sem anúncios e funciona offline"]] }
    }
  },

  de: {
    label: "Deutsch",
    ui: {
      navGames: "Spiele", navSoon: "Demnächst", navApps: "Apps", navAbout: "Über uns", navContact: "Kontakt", menu: "Menü", language: "Sprache",
      badge: "Unabhängiges Spielestudio",
      tagline: "<b>Dein nächstes Lieblingsspiel beginnt hier.</b><br>Rätsel, Rennen, Abenteuer und Bauernhöfe. Ein Spiel für jede Stimmung.",
      ctaGames: "Jetzt spielen", ctaSoon: "Was als Nächstes kommt",
      totals: ["Spiele von IVYORA", "jetzt verfügbar", "in Arbeit"],
      gamesTitle: "Jetzt bei Google Play", gamesLead: "Kostenlos herunterladen und direkt auf dem Handy spielen.",
      play: "Bei Google Play laden", allGames: "IVYORA bei Google Play", privacyGame: "Datenschutz", live: "Verfügbar",
      soonTitle: "Demnächst von IVYORA", soonLead: "An diesen Spielen arbeiten wir gerade. Wähle dein Genre und schau, was kommt.", soon: "Demnächst",
      genres: { all: "Alle", action: "Action", adventure: "Abenteuer", racing: "Rennen", sim: "Simulation", style: "Mode", puzzle: "Geschick", kids: "Kinder" },
      appLive: "Verfügbar", appPlay: "Bei Google Play laden", appsTitle: "Apps von IVYORA", appsLead: "Dieselbe Sorgfalt wie in unseren Spielen, gemacht für deinen Alltag.",
      aboutTitle: "Ein Studio, viele Welten",
      aboutLead: "IVYORA ist ein unabhängiges Studio für Spiele aller Art, vom Rätsel für eine Minute bis zur Welt, in der man Wochen verbringt.",
      values: [["Ein Spiel für jede Stimmung", "Action, Rätsel, Rennen, Kochen und Landleben. Für jeden Tag ist etwas dabei."], ["Eigene Ideen", "Welten, Figuren und Herausforderungen aus unserem Studio."], ["Arabisch und Englisch", "Arabisch gehört von Anfang an zu unseren Spielen und wird nicht nachträglich ergänzt."], ["Wir hören zu", "Das Feedback der Spieler prägt das nächste Update."]],
      contactTitle: "Idee oder Feedback? Schreib uns",
      copy: "E-Mail kopieren", copied: "E-Mail kopiert ✓", copyFail: "Kopieren nicht möglich, bitte markieren",
      privacyBL: "Datenschutz Beyond Logic", privacyAS: "Datenschutz Arena of Snakes", privacyNQ: "Datenschutz NASQ", rights: "Alle Rechte vorbehalten"
    },
    items: {
      "beyond-logic": { sub: "Rätsel, die deinen Kopf austricksen", desc: "Vertraust du deiner Logik? Spiegel, die deine Züge umkehren, Zahlen, die Bilder verbergen, und Aufgaben, die man manchmal durch Nichtstun löst. Du musst sehen, was andere übersehen.", stats: ["Level", "Welten", "Rätselarten"] },
      "arena": { sub: "Friss, wachse und überliste alle", desc: "Werde zur längsten Schlange! Jede Figur hat ihre Fähigkeit und jede Arena ihre Regeln: Tempospuren, Gravitationsfelder, Lava, die unter deinem Schwanz ausbricht, und Gegner, die deine Züge vorausahnen.", stats: ["Figuren", "Arenen", "Aufgaben"] },
      "lumenfall": { sub: "Plattform-Abenteuer", desc: "Das Sternenlicht wurde gestohlen und Kip muss es zurückholen. Springe, gleite und kämpfe dich durch 10 gemalte Welten, jede mit eigenem Boss." },
      "thief-master": { sub: "Schleichen und Rätsel", desc: "Schleiche an Wachen vorbei, knacke Schlösser und verschwinde mit der Beute, bevor es jemand merkt. 36 Missionen, in denen jeder Schritt zu hören ist." },
      "neon-apex": { sub: "3D-Straßenrennen", desc: "Drifte, springe und nimm die riskantere Abkürzung. 19 Strecken durch Neonstädte, Wüsten und Berge und 12 Autos zum Tunen." },
      "last-survivor": { sub: "Survival-Action", desc: "Die Wellen hören nie auf und du stehst allein in der Arena. Wähle aus 16 Helden, verschmilz deine Waffen und überstehe Bosse, die ihre Form wechseln." },
      "farmoria": { sub: "Bauernhof-Simulation", desc: "Beginne mit einem kleinen Häuschen und einem stillen Feld und baue einen Hof voller Leben auf. Säe, ernte, züchte Tiere und erlebe die Jahreszeiten." },
      "spoonvale": { sub: "Kochen und Restaurants", desc: "Pizza aus dem Steinofen, eine Bäckerei im Morgengrauen und Nudeln im Wok. Bediene den Ansturm und entdecke geheime Rezepte in einer gemütlichen Inselstadt." },
      "glow-up": { sub: "Beauty- und Modestudio", desc: "Ein komplettes Studio in deinen Händen: Hautpflege, Make-up, Haare und über 500 Modeteile. Stelle den Look zusammen und tritt damit im Wettbewerb an." },
      "color-shift": { sub: "Tempo und Konzentration", desc: "Wechsle im richtigen Moment zur richtigen Farbe und komm durch. Einfache Regeln, steigendes Tempo und ein letzter Versuch, der nie der letzte ist." },
      "colorland": { sub: "Malen und Lernen für Kinder", desc: "Über 100 Ausmalbilder und Lernspiele zu Formen, Zahlen und Gedächtnis, mit sanfter Hilfe und ganz ohne Verlieren." },
      "nasq": { sub: "Aufgaben, Gewohnheiten und Fokus", desc: "Ein ruhiger, persönlicher Ort für deinen ganzen Tag: Aufgaben, Gewohnheiten, Fokus und Gebet, mit dem Heiligen Koran.", features: [["Plane deinen Tag", "Aufgaben, Erinnerungen, Kalender und Wochenplan"], ["Baue Gewohnheiten auf", "Ein Garten, der mit dir wächst, ohne Strafe für verpasste Tage"], ["Fokus ohne Ablenkung", "Sitzungen, die Apps deiner Wahl pausieren"], ["Deine Daten gehören dir", "Kein Konto, keine Werbung und offline nutzbar"]] }
    }
  },

  tr: {
    label: "Türkçe",
    ui: {
      navGames: "Oyunlar", navSoon: "Yakında", navApps: "Uygulamalar", navAbout: "Hakkımızda", navContact: "İletişim", menu: "Menü", language: "Dil",
      badge: "Bağımsız oyun stüdyosu",
      tagline: "<b>Bir sonraki favori oyunun burada başlıyor.</b><br>Bulmacalar, yarışlar, maceralar ve çiftlikler. Her ruh haline bir oyun.",
      ctaGames: "Hemen oyna", ctaSoon: "Sırada ne var?",
      totals: ["IVYORA oyunu", "şimdi yayında", "yakında"],
      gamesTitle: "Şimdi Google Play'de", gamesLead: "Ücretsiz indir, telefonunda hemen oynamaya başla.",
      play: "Google Play'den indir", allGames: "Google Play'de IVYORA", privacyGame: "Gizlilik", live: "Yayında",
      soonTitle: "IVYORA'dan yakında", soonLead: "Şu anda üzerinde çalıştığımız oyunlar. Sevdiğin türü seç, seni nelerin beklediğini gör.", soon: "Yakında",
      genres: { all: "Tümü", action: "Aksiyon", adventure: "Macera", racing: "Yarış", sim: "Simülasyon", style: "Moda", puzzle: "Beceri", kids: "Çocuk" },
      appLive: "Yayında", appPlay: "Google Play'den indir", appsTitle: "IVYORA uygulamaları", appsLead: "Oyunlarımıza gösterdiğimiz özen, bu kez günün için.",
      aboutTitle: "Tek stüdyo, pek çok dünya",
      aboutLead: "IVYORA, bir dakikada çözülen bulmacadan haftalarca yaşanan dünyalara kadar her türden oyun yapan bağımsız bir stüdyodur.",
      values: [["Her ruh haline bir oyun", "Aksiyon, bulmaca, yarış, yemek ve çiftlik. Gününe uygun bir şey mutlaka var."], ["Kendi fikirlerimiz", "Stüdyomuzda tasarlanan dünyalar, karakterler ve görevler."], ["Arapça ve İngilizce", "Arapça, oyunlarımızın en baştan beri bir parçası; sonradan eklenmiş bir çeviri değil."], ["Seni dinliyoruz", "Bir sonraki güncellemeyi oyuncuların yorumları şekillendirir."]],
      contactTitle: "Bir fikrin ya da önerin mi var? Bize yaz",
      copy: "E-postayı kopyala", copied: "E-posta kopyalandı ✓", copyFail: "Kopyalanamadı, lütfen elle seç",
      privacyBL: "Beyond Logic gizlilik", privacyAS: "Arena of Snakes gizlilik", privacyNQ: "NASQ gizlilik", rights: "Tüm hakları saklıdır"
    },
    items: {
      "beyond-logic": { sub: "Zihnini şaşırtan zekâ bulmacaları", desc: "Mantığına güveniyor musun? Hareketlerini tersine çeviren aynalar, resim saklayan sayılar ve bazen hiçbir şey yapmadan çözülen görevler. Başkalarının göremediğini görmen gerekecek.", stats: ["bölüm", "dünya", "bulmaca türü"] },
      "arena": { sub: "Ye, büyü ve herkesi alt et", desc: "En uzun yılan sen ol! Her karakterin kendi yeteneği, her arenanın kendi kuralları var: hız şeritleri, çekim kuyuları, kuyruğunun altında patlayan lavlar ve hamleni tahmin eden rakipler.", stats: ["karakter", "arena", "görev"] },
      "lumenfall": { sub: "Platform macerası", desc: "Yıldızların ışığı çalındı ve onu geri getirmek Kip'e düştü. Her birini bir patronun koruduğu 10 boyalı dünyada zıpla, süzül ve savaş." },
      "thief-master": { sub: "Gizlilik ve bulmaca", desc: "Muhafızların arasından süzül, kilitleri aç ve kimse fark etmeden ganimetle kaç. Her adımın ses çıkardığı 36 hikâye görevi." },
      "neon-apex": { sub: "3D sokak yarışı", desc: "Drift yap, zıpla ve daha riskli kestirmeyi seç. Neon şehirler, çöller ve dağlar arasında 19 pist ve zevkine göre ayarlayacağın 12 araba." },
      "last-survivor": { sub: "Hayatta kalma aksiyonu", desc: "Dalgalar hiç durmuyor ve arenada tek başınasın. 16 kahramandan birini seç, silahlarını birleştir ve biçim değiştiren patronlara karşı dayan." },
      "farmoria": { sub: "Çiftlik simülasyonu", desc: "Küçük bir kulübe ve sakin bir tarlayla başla, hayat dolu bir çiftlik kur. Ek, biç, hayvan yetiştir ve mevsimlerin değişimini izle." },
      "spoonvale": { sub: "Yemek ve restoran", desc: "Taş fırında pizza, gün doğumunda bir fırın ve wokta erişte. Kalabalığa yetiş ve sıcacık bir ada şehrinde gizli tarifleri keşfet." },
      "glow-up": { sub: "Güzellik ve moda stüdyosu", desc: "Eksiksiz bir stüdyo ellerinde: cilt bakımı, makyaj, saç ve 500'den fazla moda parçası. Görünümü tasarla, sonra yarışmaya çık." },
      "color-shift": { sub: "Hız ve odak", desc: "Doğru anda doğru renge geç ve ilerle. Basit kurallar, artan hız ve hiçbir zaman son olmayan o son deneme." },
      "colorland": { sub: "Çocuklar için boyama ve öğrenme", desc: "100'den fazla boyama sayfası ile şekil, sayı ve hafıza oyunları. Nazik yardımlar var, kaybetmek yok." },
      "nasq": { sub: "Görevler, alışkanlıklar ve odak", desc: "Tüm gününü tek yerde toplayan sakin bir kişisel alan: görevler, alışkanlıklar, odak ve namaz, Kur'an-ı Kerim ile birlikte.", features: [["Gününü planla", "Görevler, hatırlatıcılar, takvim ve haftalık plan"], ["Alışkanlık edin", "Seninle büyüyen bir bahçe, kaçırılan günlere ceza yok"], ["Dikkatin dağılmadan odaklan", "Seçtiğin uygulamaları duraklatan oturumlar"], ["Verilerin sende kalır", "Hesap yok, reklam yok ve çevrimdışı çalışır"]] }
    }
  },

  id: {
    label: "Bahasa Indonesia",
    ui: {
      navGames: "Game", navSoon: "Segera hadir", navApps: "Aplikasi", navAbout: "Tentang", navContact: "Kontak", menu: "Menu", language: "Bahasa",
      badge: "Studio game independen",
      tagline: "<b>Game favoritmu berikutnya dimulai di sini.</b><br>Teka-teki, balapan, petualangan, dan pertanian. Ada game untuk setiap suasana hati.",
      ctaGames: "Main sekarang", ctaSoon: "Lihat yang akan datang",
      totals: ["game IVYORA", "sudah tersedia", "segera hadir"],
      gamesTitle: "Tersedia di Google Play", gamesLead: "Unduh gratis dan langsung mainkan di ponselmu.",
      play: "Unduh di Google Play", allGames: "IVYORA di Google Play", privacyGame: "Privasi", live: "Tersedia",
      soonTitle: "Segera hadir dari IVYORA", soonLead: "Game yang sedang kami kerjakan saat ini. Pilih jenis kesukaanmu dan lihat apa yang menanti.", soon: "Segera hadir",
      genres: { all: "Semua", action: "Aksi", adventure: "Petualangan", racing: "Balapan", sim: "Simulasi", style: "Mode", puzzle: "Ketangkasan", kids: "Anak" },
      appLive: "Tersedia", appPlay: "Unduh di Google Play", appsTitle: "Aplikasi dari IVYORA", appsLead: "Ketelitian yang sama seperti di game kami, kini untuk harimu.",
      aboutTitle: "Satu studio, banyak dunia",
      aboutLead: "IVYORA adalah studio independen yang membuat beragam game, dari teka-teki yang selesai dalam semenit hingga dunia yang kamu tinggali berminggu-minggu.",
      values: [["Game untuk setiap suasana hati", "Aksi, teka-teki, balapan, memasak, dan bertani. Selalu ada yang cocok untuk harimu."], ["Ide kami sendiri", "Dunia, karakter, dan tantangan yang dirancang di studio."], ["Arab dan Inggris", "Bahasa Arab menjadi bagian dari game kami sejak awal, bukan terjemahan tambahan."], ["Kami mendengarkan", "Masukan pemain membentuk pembaruan berikutnya."]],
      contactTitle: "Punya ide atau masukan? Kami ingin mendengarnya",
      copy: "Salin email", copied: "Email disalin ✓", copyFail: "Gagal menyalin, silakan pilih manual",
      privacyBL: "Privasi Beyond Logic", privacyAS: "Privasi Arena of Snakes", privacyNQ: "Privasi NASQ", rights: "Hak cipta dilindungi"
    },
    items: {
      "beyond-logic": { sub: "Teka-teki yang mengecoh pikiranmu", desc: "Percaya pada logikamu? Cermin yang membalik gerakanmu, angka yang menyembunyikan gambar, dan tantangan yang kadang selesai tanpa melakukan apa pun. Kamu harus melihat apa yang dilewatkan orang lain.", stats: ["level", "dunia", "jenis teka-teki"] },
      "arena": { sub: "Makan, tumbuh, dan kalahkan semua", desc: "Jadilah ular terpanjang! Setiap karakter punya kemampuan dan setiap arena punya aturan: jalur cepat, sumur gravitasi, lava yang meletus di bawah ekormu, dan lawan yang menebak gerakanmu.", stats: ["karakter", "arena", "tantangan"] },
      "lumenfall": { sub: "Petualangan platform", desc: "Cahaya bintang telah dicuri dan Kip harus membawanya kembali. Lompat, melayang, dan bertarung melewati 10 dunia lukisan yang masing-masing dijaga bos." },
      "thief-master": { sub: "Menyusup dan teka-teki", desc: "Menyelinap melewati penjaga, bobol kuncinya, dan kabur membawa hasil sebelum ada yang sadar. 36 misi cerita, dan setiap langkah bersuara." },
      "neon-apex": { sub: "Balap jalanan 3D", desc: "Drift, lompat, dan ambil jalan pintas yang lebih berisiko. 19 lintasan di kota neon, gurun, dan pegunungan, dengan 12 mobil yang bisa kamu setel." },
      "last-survivor": { sub: "Aksi bertahan hidup", desc: "Gelombang musuh tak pernah berhenti dan kamu sendirian di arena. Pilih dari 16 pahlawan, gabungkan senjatamu, dan bertahan dari bos yang berubah wujud." },
      "farmoria": { sub: "Simulasi pertanian", desc: "Mulai dari pondok kecil dan ladang yang tenang, lalu bangun pertanian penuh kehidupan. Tanam, panen, pelihara hewan, dan nikmati pergantian musim." },
      "spoonvale": { sub: "Memasak dan restoran", desc: "Pizza dari oven bata, toko roti saat fajar, dan mi di wajan panas. Layani keramaian dan temukan resep rahasia di kota pulau yang hangat." },
      "glow-up": { sub: "Studio kecantikan dan mode", desc: "Studio lengkap di tanganmu: perawatan kulit, riasan, rambut, dan lebih dari 500 item mode. Rancang penampilannya, lalu bawa ke kompetisi." },
      "color-shift": { sub: "Kecepatan dan fokus", desc: "Ganti ke warna yang tepat di saat yang tepat dan lewati rintangan. Aturan sederhana, makin cepat, dan percobaan terakhir yang tak pernah jadi yang terakhir." },
      "colorland": { sub: "Mewarnai dan belajar untuk anak", desc: "Lebih dari 100 halaman mewarnai serta permainan bentuk, angka, dan ingatan, dengan bantuan lembut dan tanpa kalah." },
      "nasq": { sub: "Tugas, kebiasaan, dan fokus", desc: "Ruang pribadi yang tenang untuk seluruh harimu: tugas, kebiasaan, fokus, dan salat, dengan Al-Qur'an.", features: [["Rencanakan harimu", "Tugas, pengingat, kalender, dan rencana mingguan"], ["Bangun kebiasaan", "Taman yang tumbuh bersamamu, tanpa hukuman untuk hari yang terlewat"], ["Fokus tanpa gangguan", "Sesi yang menjeda aplikasi pilihanmu"], ["Datamu tetap milikmu", "Tanpa akun, tanpa iklan, dan bisa dipakai offline"]] }
    }
  }
};
