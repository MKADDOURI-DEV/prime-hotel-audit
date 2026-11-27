const fr = {
  code: "fr",
  dir: "ltr",
  htmlLang: "fr",
  label: "Français",

  nav: [
    { key: "home", label: "Accueil" },
    { key: "about", label: "À propos" },
    { key: "services", label: "Nos services" },
    { key: "loi", label: "Loi 80-14" },
    { key: "methodologie", label: "Méthodologie" },
    { key: "contact", label: "Contact" },
  ],

  ui: {
    ctaPrimary: "Découvrir nos services",
    ctaSecondary: "Demander un accompagnement",
    contactCta: "Parler à un consultant",
    book: "Prendre rendez-vous",
    allServices: "Tous nos services",
    learnMore: "En savoir plus",
    serviceDetail: "Découvrir le service",
    menu: "Menu",
    close: "Fermer",
    language: "Langue",
    deliverables: "Livrables",
    process: "Le déroulé",
    evaluation: "Ce que nous évaluons",
    onThisPage: "Sur cette page",
    notFound: {
      title: "Page introuvable",
      text: "La page que vous cherchez a peut-être été déplacée ou renommée.",
      back: "Retour à l'accueil",
    },
    form: {
      name: "Nom et prénom",
      hotel: "Nom de l'hôtel",
      email: "Adresse e-mail",
      phone: "Téléphone",
      service: "Service souhaité",
      message: "Votre message",
      select: "Sélectionner un service",
      submit: "Envoyer la demande",
      sending: "Envoi…",
      note: "Adressez votre demande à l'équipe MONCLASSEMENT. Une confirmation s'affiche uniquement après l'enregistrement. Les champs marqués d'un astérisque sont obligatoires.",
      sent: "Merci, votre demande a bien été enregistrée. Notre équipe vous répond aux coordonnées indiquées.",
      validationError: "Merci de renseigner votre nom, une adresse e-mail valide et votre message.",
      error: "Votre demande n'a pas pu être enregistrée. Réessayez ou contactez-nous directement.",
      required: "Champ obligatoire",
    },
  },

  seo: {
    home: {
      title: "Audit et conseil en qualité hôtelière au Maroc",
      description:
        "Cabinet de conseil en qualité hôtelière au Maroc : visite mystère, rapport de conformité, plan d'action, formation et accompagnement des hôtels dans le cadre de la loi 80-14.",
    },
    about: {
      title: "À propos du cabinet",
      description:
        "Un cabinet marocain dédié à la qualité et à la conformité hôtelière : méthode d'audit, exigence internationale et connaissance du cadre réglementaire marocain.",
    },
    services: {
      title: "Nos services de conseil hôtelier",
      description:
        "Quatre piliers pour élever le niveau de qualité d'un hôtel : audit mystère, audit qualité, formation professionnelle, prévention des risques et plan correctif.",
    },
    loi: {
      title: "Loi 80-14 : conformité et classification hôtelière",
      description:
        "Comprendre la loi 80-14 relative aux établissements touristiques au Maroc : cadre réglementaire, classification, critères obligatoires, visites mystère et évaluation de la conformité.",
    },
    methodologie: {
      title: "Notre méthodologie d'audit hôtelier",
      description:
        "Une méthodologie en six étapes, du diagnostic initial à l'accompagnement : visite mystère, évaluation de conformité, rapport détaillé, plan d'action et formation.",
    },
    contact: {
      title: "Contacter un consultant qualité",
      description:
        "Parlons de votre hôtel : demande de visite mystère, d'audit de conformité loi 80-14 ou de formation professionnelle.",
    },
    booking: {
      title: "Prendre rendez-vous",
      description:
        "Réservez un rendez-vous en ligne avec l'équipe : consultation hôtelière, visite mystère, audit de conformité loi 80-14, accompagnement, formation ou présentation des services.",
    },
    service: {
      "visite-mystere": {
        title: "Visite mystère hôtel Maroc",
        description:
          "Visite mystère en hôtel : évaluation de l'expérience client de la réservation au départ, par un client formé et anonyme, avec rapport détaillé et recommandations.",
      },
      "rapport-conformite": {
        title: "Rapport de conformité hôtelière",
        description:
          "Rapport de conformité et d'audit hôtelier : évaluation des critères de classification, identification des non-conformités et recommandations prioritaires.",
      },
      "plan-action": {
        title: "Plan d'action hôtelier",
        description:
          "Plan d'action correctif pour hôtels : actions, priorités, services responsables et échéances pour corriger les non-conformités relevées lors de l'audit.",
      },
      "montee-en-competence": {
        title: "Montée en compétence des équipes hôtelières",
        description:
          "Évaluation des compétences, développement des équipes par service et standards professionnels pour un niveau de service constant.",
      },
      "accompagnement": {
        title: "Accompagnement hôtelier et conseil en qualité",
        description:
          "Accompagnement hôtelier continu : diagnostic, conseil en qualité, optimisation opérationnelle et management de l'hospitalité.",
      },
      "formation": {
        title: "Formation hôtelière au Maroc",
        description:
          "Formations professionnelles : réception, étages, restaurant, service client, gestion des réclamations et standards de qualité hôtelière.",
      },
    },
  },

  home: {
    hero: {
      eyebrow: "Conseil en qualité hôtelière · Maroc",
      title1: "L'expérience réelle de votre hôtel",
      title2: "mérite d'être évaluée.",
      lead: "Nous évaluons la qualité de vos services en conditions réelles, détectons les écarts et vous accompagnons dans la mise en place d'actions correctives et de formations adaptées pour renforcer la performance de vos équipes et l'expérience client.",
      primary: "Demander une visite mystère",
      secondary: "Demander un devis",
      caption: "Audit · Conformité · Formation",
    },
    facts: [
      { value: "", label: "Années d'expérience" },
      { value: "", label: "Critères évalués" },
      { value: "", label: "Établissements accompagnés" },
      { value: "", label: "Missions réalisées" },
    ],
    services: {
      eyebrow: "Nos services",
      title: "Quatre services essentiels.",
      lead: "De l'observation anonyme à la prévention des risques, chaque mission se conclut par des actions concrètes, hiérarchisées et suivies.",
      items: [
        {
          no: "01",
          title: "Audit mystère",
          text: "Une visite anonyme, conduite selon un protocole écrit, révèle l'expérience réellement délivrée à vos clients.",
          service: "visite-mystere",
        },
        {
          no: "02",
          title: "Audit qualité",
          text: "Une évaluation documentée des critères de classification et des exigences applicables à votre catégorie.",
          service: "rapport-conformite",
        },
        {
          no: "03",
          title: "Formation professionnelle",
          text: "Des sessions courtes et concrètes pour la réception, les étages, le restaurant et l'encadrement.",
          service: "formation",
        },
        {
          no: "04",
          title: "Prévention des risques & plan correctif",
          text: "Identification des risques, priorisation des corrections et suivi des actions jusqu'à leur clôture.",
          service: "plan-action",
        },
      ],
    },
    expertise: {
      eyebrow: "Notre expertise",
      title: "Une lecture hôtelière, pas un contrôle de plus.",
      text: "Nous regardons l'hôtel tel que le vit le client, et l'examinons tel que l'exige le cadre réglementaire. Cette double lecture est ce qui distingue un audit utile d'une simple liste de manquements.",
      items: [
        {
          title: "Le regard du client",
          text: "Chaque point de contact est évalué du côté de l'expérience réelle : accueil, propreté, restauration, disponibilité et attitude des équipes.",
        },
        {
          title: "La lecture normative",
          text: "Les critères de la loi 80-14 et de ses textes d'application sont confrontés aux pratiques observées, avec une distinction claire entre recommandation et obligation.",
        },
        {
          title: "La capacité d'exécution",
          text: "Nos recommandations tiennent compte de votre organisation et de vos moyens, pour être applicables par vos services dès la semaine suivante.",
        },
        {
          title: "Le développement des compétences",
          text: "Nous identifions les besoins de formation de chaque service à partir des écarts observés, puis nous construisons des parcours courts qui améliorent durablement les pratiques professionnelles.",
        },
      ],
    },
    conversion: {
      eyebrow: "Passer à l'action",
      title: "Trois façons de commencer.",
      text: "Choisissez le point d'entrée adapté à votre échéance : objectiver l'expérience client, cadrer une mission, ou simplement échanger avec notre équipe.",
      audit: "Demander un audit mystère",
      quote: "Demander un devis",
      contact: "Être contacté",
    },
    loi: {
      eyebrow: "Conformité réglementaire",
      title: "La loi 80-14, comprise et appliquée.",
      text: "La loi 80-14 encadre les établissements touristiques au Maroc et fonde le système de classification hôtelière. Nous aidons les établissements à comprendre ce cadre, à préparer les critères et à documenter leur démarche qualité.",
      bullets: [
        "Lecture des critères obligatoires et complémentaires",
        "Préparation aux démarches de classification",
        "Évaluation interne de la conformité, avant toute inspection officielle",
        "Suivi documentaire et amélioration continue",
      ],
      cta: "En savoir plus sur la loi 80-14",
    },
    method: {
      eyebrow: "Notre méthodologie",
      title: "Un parcours en six étapes.",
      lead: "De la première observation à l'autonomie de vos équipes, chaque étape produit un livrable utilisable.",
      steps: [
        { n: "01", title: "Diagnostic initial", text: "Périmètre, attentes et niveau de départ." },
        { n: "02", title: "Visite mystère", text: "Immersion anonyme dans l'expérience client." },
        { n: "03", title: "Évaluation de conformité", text: "Confrontation aux critères réglementaires." },
        { n: "04", title: "Rapport détaillé", text: "Constats, preuves et recommandations." },
        { n: "05", title: "Plan d'action", text: "Priorités, responsables et échéances." },
        { n: "06", title: "Accompagnement et formation", text: "Montée en compétence et suivi." },
      ],
    },
    benefits: {
      eyebrow: "Ce que votre hôtel y gagne",
      title: "Des bénéfices observables, pas des promesses.",
      lead: "Un audit bien conduit modifie des gestes quotidiens, et ces gestes se lisent dans les commentaires clients comme dans les résultats d'exploitation.",
      items: [
        { title: "Une expérience homogène", text: "Le même niveau de service à chaque séjour, quel que soit le service concerné." },
        { title: "Une conformité documentée", text: "Des preuves et des procédures prêtes à présenter, le moment venu." },
        { title: "Des équipes responsabilisées", text: "Des standards clairs, compris et appropriés par les collaborateurs." },
        { title: "Une réputation protégée", text: "Moins d'incidents, moins de réclamations et des réponses maîtrisées." },
      ],
    },
    engagements: {
      eyebrow: "Nos engagements",
      title: "Ce que nous garantissons à chaque mission.",
      lead: "Des constats appuyés sur des faits observables, des recommandations applicables, et une confidentialité stricte sur tout ce que nous observons.",
      items: [
        {
          title: "Confidentialité",
          text: "Rapports réservés à la direction de l'établissement ; aucune donnée diffusée ni revendue.",
        },
        {
          title: "Traçabilité",
          text: "Chaque constat renvoie à une observation datée et à une preuve vérifiable.",
        },
        {
          title: "Indépendance",
          text: "Nos conclusions ne dépendent d'aucun fournisseur, produit ou intérêt commercial.",
        },
        {
          title: "Proportionnalité",
          text: "Des recommandations calibrées sur l'organisation et les moyens réels de l'établissement.",
        },
      ],
    },
    cta: {
      title: "Parlons de votre établissement.",
      text: "Un échange de trente minutes suffit souvent à identifier les priorités et à définir le format d'accompagnement adapté.",
      primary: "Demander un accompagnement",
      secondary: "Voir la méthodologie",
    },
  },

  about: {
    hero: {
      eyebrow: "À propos",
      title: "Un cabinet dédié à la qualité hôtelière marocaine.",
      lead: "Nous accompagnons les hôtels, riads et resorts qui veulent un niveau de service constant et une conformité solide, sans transiger sur l'hospitalité qui fait leur réputation.",
    },
    story: {
      eyebrow: "Notre raison d'être",
      title: "L'exigence du détail, au service de l'hospitalité.",
      paragraphs: [
        "La qualité hôtelière ne se décrète pas : elle se mesure, se documente et se transmet. Notre travail consiste à observer un établissement avec précision, à en révéler les écarts, puis à construire avec les équipes un chemin réaliste vers le niveau attendu.",
        "Notre pratique s'appuie sur une connaissance du terrain hôtelier marocain et sur les standards internationaux du secteur. Nous travaillons avec les directions comme avec les équipes opérationnelles, parce qu'une norme qui n'est pas comprise par ceux qui l'appliquent ne survit pas à la haute saison.",
      ],
    },
    values: {
      eyebrow: "Nos principes",
      title: "Ce qui guide chaque mission.",
      items: [
        { title: "Indépendance", text: "Nos constats ne dépendent d'aucun prestataire, d'aucune fourniture et d'aucun intérêt commercial." },
        { title: "Discrétion", text: "Visites anonymes, données confidentielles et rapports réservés à la direction de l'établissement." },
        { title: "Utilité", text: "Un rapport n'a de valeur que s'il change une pratique. Chaque recommandation est datée, attribuée et suivie." },
      ],
    },
    // Indicateurs administrables : laissez la valeur vide tant qu'elle n'est pas confirmée.
    numbers: [
      { value: "", label: "Années d'expérience" },
      { value: "", label: "Critères évalués" },
      { value: "", label: "Établissements accompagnés" },
      { value: "", label: "Missions réalisées" },
    ],
    approach: {
      eyebrow: "Notre posture",
      title: "Nous ne notons pas. Nous faisons progresser.",
      text: "Un audit produit des constats, pas des jugements. Nous les présentons avec les preuves correspondantes, dans un langage que la direction et les équipes peuvent s'approprier. C'est la condition pour que les actions soient réellement mises en œuvre après notre passage.",
      points: [
        "Des critères explicités et discutés avant la mission",
        "Des constats toujours accompagnés de preuves observables",
        "Une restitution en présence des services concernés",
        "Un suivi des actions engagées, jusqu'à leur clôture",
      ],
    },
    cta: {
      title: "Travaillons ensemble.",
      text: "Décrivez-nous votre établissement et vos priorités : nous vous proposerons un format de mission adapté.",
      primary: "Nous contacter",
      secondary: "Découvrir nos services",
    },
  },

  servicesPage: {
    hero: {
      eyebrow: "Nos services",
      title: "Quatre piliers, une même exigence.",
      lead: "Chaque pilier peut être mobilisé seul ou intégré dans un accompagnement complet. Les prestations complémentaires sont regroupées sous le pilier auquel elles se rattachent.",
    },
    intro: {
      eyebrow: "Comment nous intervenons",
      title: "Une architecture de mission modulaire.",
      text: "Le pilier « audit mystère » révèle l'expérience réelle. L'« audit qualité » la confronte au cadre réglementaire et installe le suivi. La « formation professionnelle » transmet les gestes attendus. La « prévention des risques et plan correctif » transforme les constats en programme de travail suivi.",
    },
    pillarsTitle: "Nos quatre piliers",
    pillars: [
      {
        no: "01",
        title: "Audit mystère",
        text: "Une visite anonyme, conduite selon un protocole écrit, révèle l'expérience réellement délivrée à vos clients.",
        services: ["visite-mystere"],
      },
      {
        no: "02",
        title: "Audit qualité",
        text: "Une évaluation documentée des critères de classification et des exigences applicables à votre catégorie, prolongée par un accompagnement dans la durée.",
        services: ["rapport-conformite", "accompagnement"],
      },
      {
        no: "03",
        title: "Formation professionnelle",
        text: "Des sessions courtes et concrètes pour la réception, les étages, le restaurant et l'encadrement, préparées par une évaluation des compétences.",
        services: ["formation", "montee-en-competence"],
      },
      {
        no: "04",
        title: "Prévention des risques & plan correctif",
        text: "Identification des risques, priorisation des corrections et suivi des actions jusqu'à leur clôture.",
        services: ["plan-action"],
      },
    ],
    cta: {
      title: "Vous ne savez pas par où commencer ?",
      text: "Le diagnostic initial permet justement de choisir le bon point d'entrée.",
      primary: "Demander un diagnostic",
      secondary: "Voir notre méthodologie",
    },
  },

  services: {
    "visite-mystere": {
      slug: "visite-mystere",
      no: "01",
      title: "Visite Mystère",
      tagline: "L'expérience client, vécue de l'intérieur.",
      summary: "Un client formé, anonyme et exigeant évalue chaque étape de son séjour, de la réservation au départ.",
      image: "reception",
      intro: "La visite mystère consiste à séjourner dans l'établissement comme un client ordinaire, en suivant un protocole d'observation précis. Elle révèle ce que les tableaux de bord ne montrent pas : le geste d'accueil, le délai réel, la propreté d'un détail, le ton d'une réponse à une réclamation.",
      sections: [
        {
          title: "Une observation sans interférence",
          text: "Le visiteur se présente sans lien apparent avec l'établissement. Aucune équipe n'est prévenue, aucun traitement particulier n'est sollicité. L'objectif est de documenter l'expérience telle qu'elle est réellement délivrée.",
        },
        {
          title: "Un protocole écrit",
          text: "Chaque étape est évaluée selon des critères définis avec vous avant la visite : standards de service, scripts d'accueil, propreté, disponibilité, réactivité, sécurité, cohérence de l'expérience.",
          items: [
            "Grille d'évaluation adaptée à votre catégorie et à votre positionnement",
            "Relevé horodaté des temps d'attente et des sollicitations",
            "Photographies et éléments factuels lorsque le protocole le permet",
          ],
        },
        {
          title: "Une restitution sans complaisance",
          text: "Le rapport distingue ce qui est conforme, ce qui est perfectible et ce qui nuit directement à l'expérience. Il cite les faits, les moments et les interlocuteurs concernés lorsque cela est utile à la correction.",
        },
      ],
      process: [
        { title: "Réservation", text: "Canal de réservation, clarté de l'information, délai et qualité de la confirmation." },
        { title: "Arrivée", text: "Signalétique, prise en charge, aide aux bagages, première impression." },
        { title: "Réception", text: "Accueil, enregistrement, informations données, efficacité et amabilité." },
        { title: "Chambre", text: "Propreté, équipements, literie, insonorisation, détails d'aménagement." },
        { title: "Restaurant", text: "Service, conseil, qualité en assiette, rythme du repas, addition." },
        { title: "Personnel", text: "Disponibilité, posture, uniforme, connaissance du produit, langues." },
        { title: "Expérience client", text: "Cohérence globale du séjour et perception de la valeur reçue." },
        { title: "Départ", text: "Check-out, facturation, prise de congé, suivi après séjour." },
        { title: "Évaluation et recommandations", text: "Analyse comparative, points forts, écarts critiques et recommandations priorisées." },
      ],
      deliverables: [
        "Rapport de visite mystère illustré et confidentiel",
        "Grille de notation par étape et par critère",
        "Relevé des écarts critiques avec preuves factuelles",
        "Recommandations classées par priorité et par service",
      ],
    },
    "rapport-conformite": {
      slug: "rapport-conformite",
      no: "02",
      title: "Rapport de conformité",
      tagline: "Savoir précisément où en est l'établissement.",
      summary: "Une évaluation documentée des critères de classification et des exigences applicables à votre catégorie.",
      image: "detail",
      intro: "Le rapport de conformité établit un état des lieux factuel de l'établissement au regard du cadre réglementaire et des critères de classification applicables. Il ne remplace ni une inspection administrative ni une décision officielle : il vous prépare à les aborder en connaissance de cause.",
      sections: [
        {
          title: "Un cadre de référence explicite",
          text: "L'évaluation s'appuie sur les textes en vigueur relatifs aux établissements touristiques et à leur classification, ainsi que sur les référentiels internationaux applicables à votre positionnement.",
        },
        {
          title: "Critères obligatoires et complémentaires",
          text: "Chaque critère est examiné séparément, avec son statut, son niveau d'exigence et la preuve observée. Cette séparation permet de hiérarchiser les efforts et d'éviter les chantiers inutiles.",
        },
        {
          title: "Non-conformités documentées",
          text: "Chaque non-conformité est décrite de manière vérifiable : ce qui est exigé, ce qui est constaté, l'écart, la preuve et l'impact sur la classification ou sur l'expérience client.",
          items: [
            "Référence au critère concerné",
            "Constat observé et élément de preuve",
            "Niveau de criticité et conséquence pratique",
          ],
        },
      ],
      process: [
        { title: "Cadrage", text: "Catégorie visée, périmètre évalué et référentiel retenu." },
        { title: "Collecte documentaire", text: "Documents, procédures et preuves existantes." },
        { title: "Visite d'évaluation", text: "Observation des espaces, des équipements et des pratiques." },
        { title: "Analyse critère par critère", text: "Confrontation des constats au référentiel." },
        { title: "Rédaction du rapport", text: "Synthèse, taux de conformité et annexes détaillées." },
        { title: "Restitution", text: "Présentation à la direction et échanges sur les priorités." },
      ],
      deliverables: [
        "Rapport de conformité structuré et paginé",
        "Tableau des critères avec statut et preuve",
        "Synthèse des écarts critiques",
        "Recommandations de mise en conformité",
      ],
    },
    "plan-action": {
      slug: "plan-action",
      no: "03",
      title: "Plan d'action",
      tagline: "Transformer les constats en programme de travail.",
      summary: "Un plan correctif hiérarchisé, avec responsables, échéances et méthode de suivi.",
      image: "dossier",
      intro: "Un audit sans plan d'action reste un document. Nous construisons avec vos équipes un programme de correction réaliste : ce qui doit être traité immédiatement, ce qui peut attendre la prochaine intersaison, et qui en porte la responsabilité.",
      sections: [
        {
          title: "Des actions correctives précises",
          text: "Chaque action est formulée comme une tâche vérifiable, avec un résultat attendu explicite. Elle est rattachée à la non-conformité ou à l'écart d'expérience qui l'a motivée.",
        },
        {
          title: "Une hiérarchisation assumée",
          text: "Toutes les actions ne se valent pas. Nous les classons selon leur impact sur la sécurité, la conformité, l'expérience client et l'image de l'établissement.",
          items: [
            "Priorité 1 : risque réglementaire, sécurité ou atteinte directe à l'expérience",
            "Priorité 2 : écart visible par le client ou répétitif",
            "Priorité 3 : amélioration et montée en gamme",
          ],
        },
        {
          title: "Un suivi mesurable",
          text: "Le plan précise pour chaque action le service responsable, l'échéance, les ressources nécessaires et l'indicateur permettant de vérifier la clôture. Un point de suivi périodique est recommandé jusqu'à la clôture complète.",
        },
      ],
      process: [
        { title: "Consolidation des constats", text: "Regroupement des écarts par nature et par service." },
        { title: "Arbitrage des priorités", text: "Décision conjointe avec la direction sur l'ordre de traitement." },
        { title: "Attribution", text: "Désignation des responsables et des échéances par action." },
        { title: "Rédaction du plan", text: "Formalisation en tableau de pilotage lisible par tous." },
        { title: "Suivi", text: "Revue d'avancement et ajustement jusqu'à clôture." },
      ],
      deliverables: [
        "Plan d'action au format tableau de pilotage",
        "Fiche par action : priorité, responsable, échéance, indicateur",
        "Calendrier de mise en œuvre",
        "Trame de revue de suivi",
      ],
    },
    "montee-en-competence": {
      slug: "montee-en-competence",
      no: "04",
      title: "Montée en compétence",
      tagline: "Des équipes qui savent, et qui savent faire.",
      summary: "Évaluation des compétences par service et parcours de développement adaptés aux standards de l'établissement.",
      image: "room",
      intro: "La qualité d'un hôtel tient rarement à ses équipements. Elle tient à la capacité de ses équipes à reproduire un geste juste, au bon moment, avec la bonne intention. La montée en compétence organise cette capacité.",
      sections: [
        {
          title: "Évaluation des compétences",
          text: "Nous observons les pratiques réelles en situation de travail et les confrontons aux standards attendus pour chaque poste, sans jugement de personne.",
        },
        {
          title: "Développement par service",
          text: "Les besoins diffèrent profondément entre la réception, les étages, la restauration et la maintenance. Les parcours sont donc construits service par service.",
          items: [
            "Réception : accueil, enregistrement, gestion des demandes",
            "Étages : ordre de priorité, contrôle qualité, discrétion",
            "Restaurant : prise de commande, conseil, rythme du service",
            "Encadrement : brief, contrôle, retour d'information",
          ],
        },
        {
          title: "Performance et autonomie",
          text: "L'objectif final est l'autonomie : des équipes capables de tenir le standard sans supervision constante, et des responsables capables de corriger eux-mêmes un écart naissant.",
        },
      ],
      process: [
        { title: "Référentiel de compétences", text: "Définition des standards attendus par poste." },
        { title: "Observation en situation", text: "Évaluation sur le terrain, en conditions réelles." },
        { title: "Plan de développement", text: "Priorités individuelles et collectives par service." },
        { title: "Mise en pratique", text: "Ateliers courts et accompagnement sur le poste." },
        { title: "Évaluation d'acquis", text: "Vérification de l'application effective des acquis." },
      ],
      deliverables: [
        "Référentiel de compétences par poste",
        "Grille d'évaluation individuelle et collective",
        "Plan de développement par service",
        "Bilan de progression après mise en pratique",
      ],
    },
    "accompagnement": {
      slug: "accompagnement",
      no: "05",
      title: "Accompagnement hôtelier",
      tagline: "Une présence régulière, pas un rapport de plus.",
      summary: "Diagnostic, conseil en qualité, optimisation opérationnelle et pilotage de l'amélioration continue.",
      image: "hero",
      intro: "Certains établissements n'ont pas besoin d'un audit ponctuel mais d'un regard extérieur régulier. L'accompagnement installe une routine de qualité : observation, arbitrage, correction, mesure, sur plusieurs mois.",
      sections: [
        {
          title: "Diagnostic de l'établissement",
          text: "Positionnement, organisation, processus, ressources et niveau de service : nous établissons une photographie complète avant de proposer un rythme d'accompagnement.",
        },
        {
          title: "Conseil en qualité opérationnelle",
          text: "Nous intervenons aux côtés de la direction et des responsables de service sur les sujets concrets : organisation des shifts, contrôle qualité, gestion des réclamations, procédures d'accueil.",
        },
        {
          title: "Optimisation et amélioration continue",
          text: "Chaque cycle d'accompagnement se termine par une mesure. Les progrès sont documentés, les points faibles réévalués, et les priorités ajustées pour la période suivante.",
          items: [
            "Revue mensuelle ou trimestrielle avec la direction",
            "Indicateurs de qualité et de conformité suivis dans le temps",
            "Appui à la préparation des échéances réglementaires",
          ],
        },
      ],
      process: [
        { title: "Diagnostic", text: "Compréhension de l'établissement et de ses enjeux." },
        { title: "Cadre d'accompagnement", text: "Rythme, périmètre et indicateurs retenus." },
        { title: "Cycles d'observation", text: "Visites régulières et contrôles ciblés." },
        { title: "Revues de direction", text: "Arbitrages, priorités et décisions." },
        { title: "Mesure des progrès", text: "Comparaison dans le temps et ajustements." },
      ],
      deliverables: [
        "Rapport de diagnostic initial",
        "Calendrier et cadre d'accompagnement",
        "Notes de cycle et tableaux d'indicateurs",
        "Bilan de progression périodique",
      ],
    },
    "formation": {
      slug: "formation",
      no: "06",
      title: "Formation professionnelle",
      tagline: "Le standard devient un réflexe.",
      summary: "Des formations courtes et concrètes pour la réception, les étages, le restaurant, le service client et l'encadrement.",
      image: "training",
      intro: "Nos formations sont conçues pour des équipes en activité : sessions courtes, cas réels de l'établissement, mise en pratique immédiate. Elles peuvent être dispensées sur site, en français, en anglais ou en arabe.",
      sections: [
        {
          title: "Des programmes par métier",
          text: "Chaque module part des situations vécues dans l'établissement et se termine par un engagement de pratique, vérifié lors de la session suivante.",
        },
        {
          title: "Les modules disponibles",
          text: "Les programmes peuvent être combinés pour construire un parcours cohérent sur plusieurs semaines.",
          items: [
            "Réception : accueil, enregistrement, gestion des demandes et des imprévus",
            "Étages : standards de propreté, contrôle, gestion du temps",
            "Restaurant : accueil, prise de commande, service et encaissement",
            "Service client : posture, écoute, personnalisation",
            "Gestion des réclamations : désescalade et récupération du client",
            "Standards de qualité hôtelière : référentiels et autocontrôle",
            "Management et leadership : brief, feedback, cohésion d'équipe",
          ],
        },
        {
          title: "Une pédagogie de terrain",
          text: "Peu de théorie, beaucoup de situations. Les participants repartent avec des gestes, des formulations et des réflexes utilisables dès le service suivant.",
        },
      ],
      process: [
        { title: "Analyse du besoin", text: "Public, niveau de départ et objectifs opérationnels." },
        { title: "Conception du parcours", text: "Modules, durée et séquençage adaptés à l'exploitation." },
        { title: "Animation", text: "Sessions sur site, en petits groupes." },
        { title: "Mise en pratique", text: "Exercices issus des situations réelles de l'hôtel." },
        { title: "Évaluation", text: "Mesure des acquis et suivi de l'application." },
      ],
      deliverables: [
        "Programme de formation détaillé",
        "Supports remis aux participants",
        "Grille d'évaluation des acquis",
        "Recommandations de consolidation",
      ],
    },
  },

  loi: {
    hero: {
      eyebrow: "Cadre réglementaire",
      title: "La loi 80-14 et la classification hôtelière au Maroc.",
      lead: "Une lecture claire du cadre applicable aux établissements touristiques : ce que la loi prévoit, comment la classification fonctionne, et ce que cela implique concrètement pour votre hôtel.",
      disclaimer:
        "Cette page est un document pédagogique. Elle ne constitue pas un avis juridique et ne se substitue pas aux textes officiels ni aux décisions des autorités compétentes.",
    },
    sections: [
      {
        title: "Vue d'ensemble de la loi 80-14",
        text: "La loi n° 80-14 relative aux établissements touristiques et aux autres formes d'hébergement touristique fixe le cadre dans lequel les établissements exercent leur activité au Maroc. Elle traite notamment des conditions d'ouverture, des obligations des exploitants, de la classification et des contrôles.",
      },
      {
        title: "Le cadre réglementaire d'application",
        text: "La loi est précisée par des textes d'application qui définissent les modalités concrètes : procédures, commissions, critères de classement et organisation des contrôles. Ces textes évoluent ; il convient donc de vérifier régulièrement la version en vigueur auprès des sources officielles.",
        items: [
          "Loi n° 80-14 relative aux établissements touristiques",
          "Décret n° 2-23-441",
          "Décret n° 2-22-867",
          "Arrêté conjoint n° 985-24",
        ],
      },
      {
        title: "Le système de classification",
        text: "La classification des établissements touristiques repose sur une évaluation par critères, conduite dans le cadre prévu par la réglementation. Elle aboutit à une catégorie, exprimée en étoiles, qui reflète le niveau d'équipement et de service de l'établissement.",
      },
      {
        title: "Les catégories",
        text: "La réglementation définit plusieurs catégories d'établissements. Chaque catégorie correspond à un niveau d'exigence en matière d'équipements, de services et de qualité d'accueil. Le positionnement recherché doit être cohérent avec les moyens réels de l'établissement.",
      },
      {
        title: "Critères obligatoires et complémentaires",
        text: "Les référentiels de classement distinguent généralement des critères obligatoires, dont le respect est nécessaire, et des critères complémentaires qui permettent d'atteindre un niveau donné. La conformité s'apprécie critère par critère, sur la base d'éléments observables.",
      },
      {
        title: "Standards de qualité et de service",
        text: "Au-delà des équipements, la qualité d'un établissement se lit dans la constance du service : accueil, propreté, restauration, information du client, traitement des demandes. Ces dimensions sont évaluées dans le cadre des contrôles et pèsent fortement sur la réputation de l'établissement.",
      },
      {
        title: "La visite mystère dans la démarche qualité",
        text: "La visite mystère n'est pas un acte administratif : c'est un outil interne d'évaluation de l'expérience client. Elle permet de vérifier que les standards déclarés sont effectivement délivrés, et d'identifier les écarts avant qu'ils ne deviennent des incidents.",
      },
      {
        title: "L'évaluation de la conformité",
        text: "Une évaluation interne de conformité consiste à confronter les pratiques et les équipements observés aux exigences applicables, puis à documenter les écarts. Elle prépare l'établissement aux démarches officielles sans jamais s'y substituer.",
      },
      {
        title: "Pourquoi la conformité compte",
        text: "La conformité protège l'exploitation : elle réduit le risque de sanction, sécurise la commercialisation de l'établissement, facilite les partenariats et rassure la clientèle. Elle est aussi un levier de performance, car les exigences de qualité recoupent largement les attentes des clients.",
      },
      {
        title: "Notre accompagnement",
        text: "Nous intervenons en amont des démarches officielles : lecture du référentiel applicable, état des lieux, identification des écarts, plan de mise en conformité et préparation des équipes aux évaluations.",
        items: [
          "Analyse du référentiel correspondant à votre catégorie visée",
          "Audit interne de conformité, documenté et confidentiel",
          "Plan d'action hiérarchisé et suivi des corrections",
          "Préparation des équipes et des dossiers",
        ],
      },
    ],
    compare: {
      internalTitle: "Audit interne",
      officialTitle: "Inspection officielle",
      title: "Audit interne ou inspection officielle ?",
      lead: "La distinction est essentielle : notre travail relève de l'évaluation interne. Il ne produit ni décision de classement, ni agrément, ni certification officielle.",
      internal: [
        "Réalisé à votre demande, dans un cadre contractuel",
        "Constats destinés à la direction de l'établissement",
        "Objectif : identifier et corriger les écarts",
        "Aucune valeur officielle, aucune sanction",
        "Peut être répété aussi souvent que nécessaire",
      ],
      official: [
        "Conduit par les autorités compétentes selon la procédure prévue",
        "Détermine la classification ou constate la conformité réglementaire",
        "Peut donner lieu à des suites administratives",
        "S'appuie sur les textes en vigueur et les commissions compétentes",
        "Relève exclusivement de l'administration",
      ],
    },
    refs: {
      title: "Sources officielles",
      lead: "Pour toute décision, référez-vous aux textes publiés et aux publications du ministère chargé du tourisme.",
      items: [
        {
          title: "Loi n° 80-14 relative aux établissements touristiques",
          note: "Dahir n° 1-15-108 du 4 août 2015 portant promulgation de la loi n° 80-14 relative aux établissements touristiques et aux autres formes d'hébergement touristique.",
          href: "https://mtaess.gov.ma/wp-content/uploads/2025/06/Loi-n%C2%B080-14-Fr.pdf",
        },
        {
          title: "Décret n° 2-23-441",
          note: "Décret du 13 juillet 2023 pris pour l'application de certaines dispositions de la loi n° 80-14.",
          href: "https://mtaess.gov.ma/wp-content/uploads/2026/02/Decret-2.23.441-Etablissements-touristiques-et-autres-formes-dhebergement-touristique-5.pdf",
        },
        {
          title: "Décret n° 2-22-867",
          note: "Décret du 25 janvier 2023 approuvant le règlement général de construction fixant les normes applicables aux établissements d'hébergement touristique.",
          href: "https://mtaess.gov.ma/wp-content/uploads/2026/02/BO_7462-bis_fr-Decret-2.22.867-Etablissements-dhebergement-touristique-%E2%80%93-Approbation-du-reglement-general-de-construction_compressed.pdf",
        },
        {
          title: "Arrêté conjoint n° 985-24",
          note: "Arrêté conjoint du 24 décembre 2024 fixant les normes de classement des établissements d'hébergement touristique.",
          href: "https://mtaess.gov.ma/wp-content/uploads/2025/06/Arrete-985-24-fixant-les-normes-de-classement-des-etablissements-dhebergement-touristique.pdf",
        },
      ],
      ministry: "Ministère du Tourisme, de l'Artisanat et de l'Économie Sociale et Solidaire",
      linkLabel: "Consulter les textes officiels",
      sources: [
        {
          label: "Ministère du Tourisme · hébergement touristique",
          href: "https://mtaess.gov.ma/fr/tourisme/metiers-tourisme/hebergement-touristique/",
        },
        {
          label: "Secrétariat Général du Gouvernement · Bulletin Officiel",
          href: "https://www.sgg.gov.ma/",
        },
      ],
      note: "Les textes sont publiés au Bulletin Officiel. Vérifiez toujours la version en vigueur auprès de ces sources avant toute démarche.",
    },
    cta: {
      title: "Préparer votre établissement sereinement.",
      text: "Nous établissons un état des lieux de conformité documenté, sans jamais nous substituer aux autorités compétentes.",
      primary: "Demander une évaluation",
      secondary: "Voir le rapport de conformité",
    },
  },

  methodologie: {
    hero: {
      eyebrow: "Méthodologie",
      title: "Six étapes, un parcours lisible.",
      lead: "Chaque mission suit le même déroulé, adapté au périmètre retenu. Vous savez à tout moment où vous en êtes et ce que vous allez recevoir.",
    },
    intro: {
      eyebrow: "Le principe",
      title: "Observer, confronter, corriger, transmettre.",
      text: "La qualité ne se décrète pas depuis un bureau. Notre méthode alterne présence sur le terrain et travail d'analyse, pour que chaque constat soit vérifiable et chaque recommandation applicable.",
    },
    steps: [
      {
        n: "01",
        title: "Diagnostic initial",
        text: "Nous cadrons la mission : positionnement de l'établissement, périmètre évalué, référentiel retenu et attentes de la direction.",
        items: ["Entretien de cadrage", "Définition du périmètre", "Choix des critères d'évaluation"],
      },
      {
        n: "02",
        title: "Visite mystère",
        text: "Un évaluateur formé vit l'expérience client sans être identifié, selon un protocole écrit et des critères validés en amont.",
        items: ["Protocole d'observation", "Relevé factuel horodaté", "Éléments de preuve"],
      },
      {
        n: "03",
        title: "Évaluation de conformité",
        text: "Les constats sont confrontés aux exigences applicables à l'établissement, critère par critère, avec le statut de chacun.",
        items: ["Analyse critère par critère", "Statut de conformité", "Niveau de criticité"],
      },
      {
        n: "04",
        title: "Rapport détaillé",
        text: "Un document structuré, hiérarchisé et confidentiel : synthèse pour la direction, analyse détaillée et annexes pour les services.",
        items: ["Synthèse de direction", "Constats et preuves", "Recommandations"],
      },
      {
        n: "05",
        title: "Plan d'action",
        text: "Les recommandations deviennent des actions datées, attribuées à un service et suivies jusqu'à leur clôture.",
        items: ["Priorités 1, 2 et 3", "Responsables et échéances", "Indicateurs de clôture"],
      },
      {
        n: "06",
        title: "Accompagnement et formation",
        text: "Nous restons aux côtés des équipes pour installer les nouveaux gestes, former les collaborateurs et mesurer les progrès.",
        items: ["Sessions de formation", "Accompagnement sur poste", "Mesure des progrès"],
      },
    ],
    principles: {
      eyebrow: "Nos engagements",
      title: "Ce que vous pouvez attendre de nous.",
      items: [
        { title: "Confidentialité", text: "Rapports réservés à la direction, données jamais diffusées ni revendues." },
        { title: "Traçabilité", text: "Chaque constat renvoie à une observation, une date et une preuve." },
        { title: "Proportionnalité", text: "Des recommandations calibrées sur les moyens réels de l'établissement." },
      ],
    },
    cta: {
      title: "Prêt à commencer par un diagnostic ?",
      text: "Un échange préalable permet de définir le périmètre et le format le plus utile.",
      primary: "Demander un diagnostic",
      secondary: "Voir nos services",
    },
  },

  booking: {
    hero: {
      eyebrow: "Rendez-vous",
      title: "Prenez rendez-vous avec notre équipe",
      lead: "Choisissez la date et l'heure qui vous conviennent pour échanger avec nos experts et découvrir nos solutions.",
    },
    banner: {
      title: "Vous préférez un créneau précis ?",
      text: "Proposez un créneau pour un échange en visioconférence ou par téléphone. Notre équipe doit valider le rendez-vous.",
    },
    subjects: {
      label: "Objet du rendez-vous",
      placeholder: "Choisissez l'objet du rendez-vous",
      items: [
        { key: "visite-mystere", label: "Visite Mystère" },
        { key: "audit-conformite", label: "Audit de conformité – Loi 80-14" },
        { key: "rapport-conformite", label: "Rapport de conformité" },
        { key: "plan-action", label: "Plan d'action" },
        { key: "montee-competence", label: "Montée en compétence" },
        { key: "accompagnement", label: "Accompagnement hôtelier" },
        { key: "formation", label: "Formation professionnelle" },
        { key: "consultation", label: "Consultation générale" },
      ],
    },
    calendar: {
      title: "Choisissez une date",
      lead: "Les jours ouvrés du cabinet apparaissent en bleu ; les créneaux déjà demandés ne sont plus proposés.",
      timezone: "Heure de Casablanca",
      legendAvailable: "Date sélectionnable",
      legendUnavailable: "Indisponible",
      monthly: "Mois",
      weekly: "Semaine",
      previous: "Période précédente",
      next: "Période suivante",
    },
    slots: {
      title: "Créneaux à demander",
      available: "proposés",
      empty: "Aucun créneau proposé ce jour. Choisissez une autre date.",
      localOnly: "Aucun agenda externe n'est synchronisé. Ces horaires tiennent compte des demandes enregistrées, mais leur disponibilité doit être validée par notre équipe.",
      retry: "Réessayer",
      pick: "Sélectionnez une date dans le calendrier pour afficher les créneaux.",
      duration: "min",
      loading: "Vérification des disponibilités…",
      notConnected:
        "La vérification du calendrier est momentanément indisponible. Réessayez dans un instant ou écrivez-nous par e-mail.",
      continue: "Renseigner mes informations",
    },
    form: {
      title: "Vos informations",
      lead: "Ces informations seront enregistrées lors de l'envoi de votre demande de rendez-vous. Les champs marqués d'un astérisque sont obligatoires.",
      nameLabel: "Nom complet",
      establishmentLabel: "Nom de l'établissement / Hôtel",
      positionLabel: "Fonction",
      phoneLabel: "Téléphone",
      emailLabel: "Adresse email",
      cityLabel: "Ville",
      subjectLabel: "Objet du rendez-vous",
      dateLabel: "Date sélectionnée",
      timeLabel: "Heure sélectionnée",
      messageLabel: "Message complémentaire",
      optional: "facultatif",
      note: "Le rendez-vous est confirmé par notre équipe après réception de votre demande.",
      submit: "Vérifier ma demande",
      errors: {
        required: "Ce champ est requis.",
        email: "Adresse email invalide.",
        phone: "Numéro de téléphone invalide.",
        slot: "Sélectionnez une date et une heure dans le calendrier.",
      },
    },
    review: {
      title: "Récapitulatif de votre demande",
      lead: "Vérifiez les informations ci-dessous avant l'envoi.",
      notice:
        "Votre demande sera enregistrée pour traitement par notre équipe. Le créneau n'est confirmé qu'après validation par l'équipe.",
      confirm: "Envoyer ma demande",
      sending: "Envoi en cours…",
      edit: "Modifier mes informations",
      error: "L'envoi a échoué. Réessayez ou écrivez-nous directement.",
      taken: "Ce créneau vient d'être demandé par un autre client. Choisissez-en un autre.",
    },
    sent: {
      title: "Votre demande a bien été enregistrée.",
      text: "Nous avons reçu votre demande pour le créneau choisi. Elle n'est pas encore confirmée : notre équipe vous contacte pour valider le rendez-vous.",
      again: "Faire une nouvelle demande",
    },
    steps: {
      title: "Comment se déroule la réservation",
      items: [
        { title: "Choisissez une date", text: "Le calendrier affiche les jours ouvrés du cabinet ; les créneaux déjà demandés disparaissent." },
        { title: "Sélectionnez un créneau", text: "Chaque créneau dure 30 minutes. Le rendez-vous reste soumis à validation par notre équipe." },
        { title: "Renseignez vos informations", text: "Coordonnées, établissement et objet du rendez-vous." },
        { title: "Confirmation par l'équipe", text: "Notre équipe vérifie la disponibilité réelle et vous confirme le rendez-vous." },
      ],
    },
    whatsapp: {
      greeting: "Bonjour MONCLASSEMENT,",
      intro: "Je souhaite prendre un rendez-vous.",
      clientTitle: "*Informations du client :*",
      name: "Nom complet",
      establishment: "Établissement",
      position: "Fonction",
      phone: "Téléphone",
      email: "Email",
      city: "Ville",
      detailsTitle: "*Détails du rendez-vous :*",
      subject: "Sujet",
      date: "Date",
      time: "Heure",
      messageTitle: "*Message complémentaire :*",
      footer: "Merci de bien vouloir confirmer la disponibilité de ce rendez-vous.",
    },
    side: {
      title: "Besoin d'aide ?",
      text: "Si aucun créneau ne vous convient, écrivez-nous : nous proposons également des rendez-vous en dehors du calendrier standard.",
      hours: "Créneaux habituels",
    },
  },

  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Parlons de votre établissement.",
      lead: "Décrivez votre projet ou votre échéance : nous revenons vers vous avec une proposition de mission adaptée.",
    },
    form: {
      title: "Demande d'accompagnement",
      lead: "Les champs marqués d'un astérisque sont nécessaires pour vous répondre utilement.",
    },
    info: {
      title: "Nous joindre",
      emailLabel: "E-mail",
      phoneLabel: "Téléphone",
      whatsappLabel: "WhatsApp",
      whatsappCta: "Discuter sur WhatsApp",
      addressLabel: "Cabinet",
      hoursLabel: "Horaires",
    },
    map: {
      title: "Nous trouver",
      note: "Notre cabinet intervient dans l'ensemble du Royaume.",
    },
    direct: {
      title: "Vous préférez écrire directement ?",
      text: "Utilisez l'adresse e-mail du cabinet : nous vous répondons dans les meilleurs délais.",
    },
  },

  footer: {
    blurb:
      "Cabinet de conseil en qualité et conformité hôtelière au Maroc : visite mystère, audit de conformité, plan d'action, formation et accompagnement des équipes.",
    servicesTitle: "Services",
    companyTitle: "Le cabinet",
    contactTitle: "Contact",
    legal: "Tous droits réservés.",
    notice: "Les informations réglementaires sont données à titre pédagogique et ne constituent pas un avis juridique.",
  },
};

export default fr;