export type Language = 'en' | 'hi' | 'bn' | 'ja' | 'de' | 'fr' | 'es' | 'zh';

export const languages: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'ja', label: '日本語' },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'zh', label: '中文' }
];

export const translations: Record<Language, Record<string, string>> = {
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_research: 'Research',
    nav_publications: 'Publications',
    nav_teaching: 'Teaching',
    nav_awards: 'Awards',
    nav_cv: 'CV',
    nav_contact: 'Contact',
    nav_admin: 'CMS Gate',
    
    hero_headline: 'Advancing Plant Disease Diagnostics',
    hero_subheadline: 'Through Molecular Biology',
    hero_desc: 'We integrate molecular tools and innovative isothermal amplification approaches to understand plant pathogens and protect crop health.',
    cta_explore: 'Our Research',
    cta_meet: 'Join Our Lab',
    
    stats_pubs: 'Publications',
    stats_citations: 'Citations',
    stats_patents: 'Active Patents',
    stats_funding: 'Active Funding',
    stats_projects: 'Active Projects',
    stats_impact: 'Agricultural Impact',
    
    section_research: 'Our Research Areas',
    section_research_desc: 'Our laboratory works on fungal genetics, isothermally engineered primers (LAMP), qPCR molecular assays, and latent crop infection modeling.',
    
    timeline_header: 'Lab History Timeline',
    gallery_header: 'Microscopy & Field Gallery',
    team_header: 'Meet Our Lab Team',
    careers_header: 'Academic Positions Openings',
    contact_header: 'Contact Dr. Surya Ramachandran'
  },
  hi: {
    nav_home: 'होम',
    nav_about: 'के बारे में',
    nav_research: 'अनुसंधान',
    nav_publications: 'प्रकाशन',
    nav_teaching: 'अध्यापन',
    nav_awards: 'पुरस्कार',
    nav_cv: 'बायोडाटा',
    nav_contact: 'संपर्क',
    nav_admin: 'सीएमएस गेट',
    
    hero_headline: 'पादप रोग निदान को बढ़ावा देना',
    hero_subheadline: 'आणविक जीव विज्ञान के माध्यम से',
    hero_desc: 'हम पादप रोगजनकों को समझने और फसल स्वास्थ्य की रक्षा के लिए आणविक उपकरणों और अभिनव इज़ोटेर्मल प्रवर्धन दृष्टिकोणों को एकीकृत करते हैं।',
    cta_explore: 'हमारा अनुसंधान',
    cta_meet: 'हमारी प्रयोगशाला में शामिल हों',
    
    stats_pubs: 'प्रकाशन',
    stats_citations: 'प्रशंसा पत्र',
    stats_patents: 'सक्रिय पेटेंट',
    stats_funding: 'सक्रिय वित्तपोषण',
    stats_projects: 'सक्रिय परियोजनाएं',
    stats_impact: 'कृषि प्रभाव',
    
    section_research: 'हमारे अनुसंधान क्षेत्र',
    section_research_desc: 'हमारी प्रयोगशाला कवक आनुवंशिकी, इज़ोटेर्मल इंजीनियर्ड प्राइमर्स (LAMP), qPCR आणविक परीक्षणों और अव्यक्त फसल संक्रमण मॉडलिंग पर काम करती है।',
    
    timeline_header: 'प्रयोगशाला इतिहास समयरेखा',
    gallery_header: 'माइक्रोस्कोपी और फील्ड गैलरी',
    team_header: 'हमारे लैब टीम से मिलें',
    careers_header: 'अकादमिक पद रिक्तियां',
    contact_header: 'डॉ. संदीपन गुहा से संपर्क करें'
  },
  bn: {
    nav_home: 'হোম',
    nav_about: 'ল্যাব পরিচিতি',
    nav_research: 'গবেষণা',
    nav_publications: 'প্রকাশনা',
    nav_teaching: 'অধ্যাপনা',
    nav_awards: 'পুরস্কার',
    nav_cv: 'সিভি',
    nav_contact: 'যোগাযোগ',
    nav_admin: 'সিএমএস গেট',
    
    hero_headline: 'উদ্ভিদ রোগ নির্ণয় প্রগতিশীল করা',
    hero_subheadline: 'আণবিক জীববিজ্ঞানের মাধ্যমে',
    hero_desc: 'আমরা উদ্ভিদ প্যাথোজেন বুঝতে এবং ফসলের স্বাস্থ্য রক্ষা করতে আণবিক সরঞ্জাম এবং উদ্ভাবনী আইসোথার্মাল পরিবর্ধন পদ্ধতিগুলিকে একীভূত করি।',
    cta_explore: 'আমাদের গবেষণা',
    cta_meet: 'আমাদের ল্যাবে যোগ দিন',
    
    stats_pubs: 'প্রকাশনা',
    stats_citations: 'সাইটেশন',
    stats_patents: 'সক্রিয় পেটেন্ট',
    stats_funding: 'সক্রিয় অর্থায়ন',
    stats_projects: 'সক্রিয় প্রজেক্ট',
    stats_impact: 'কৃষি প্রভাব',
    
    section_research: 'আমাদের গবেষণা ক্ষেত্রসমূহ',
    section_research_desc: 'আমাদের গবেষণাগার ফাঙ্গাল জেনেটিক্স, আইসোথার্মাল ইঞ্জিনিয়ারড প্রাইমার (LAMP), qPCR মলিকুলার অ্যাসেস এবং সুপ্ত ফসল সংক্রমণ মডেলিং নিয়ে কাজ করে।',
    
    timeline_header: 'ল্যাব ইতিহাসের টাইমলাইন',
    gallery_header: 'মাইক্রোস্কোপি ও ফিল্ড গ্যালারি',
    team_header: 'আমাদের ল্যাব টিম',
    careers_header: 'একাডেমিক পদের সুযোগ',
    contact_header: 'ডাঃ সন্দীপন গুহের সাথে যোগাযোগ করুন'
  },
  ja: {
    nav_home: 'ホーム',
    nav_about: 'プロフィール',
    nav_research: '研究領域',
    nav_publications: '研究論文',
    nav_teaching: '担当講義',
    nav_awards: '受賞歴',
    nav_cv: '履歴書',
    nav_contact: '連絡先',
    nav_admin: '管理者CMS',
    
    hero_headline: '植物病理診断の最前線',
    hero_subheadline: '分子生物学によるアプローチ',
    hero_desc: '私たちは分子生物学的手法と等温遺伝子増幅法（LAMP法）を融合させ、植物病原菌の解明と作物の健康保護を目指しています。',
    cta_explore: '研究内容を見る',
    cta_meet: '研究室に参加する',
    
    stats_pubs: '論文発表数',
    stats_citations: '被引用数',
    stats_patents: '取得特許数',
    stats_funding: '研究獲得資金',
    stats_projects: '進行中のプロジェクト',
    stats_impact: '農業へのインパクト',
    
    section_research: '主な研究課題',
    section_research_desc: '当研究室は、糸状菌遺伝学、等温増幅プライマー設計（LAMP）、qPCR分子診断、および潜在性感染モデリングに取り組んでいます。',
    
    timeline_header: '研究室の歴史',
    gallery_header: '顕微鏡イメージ＆フィールド写真',
    team_header: '研究室のメンバー',
    careers_header: '研究員・学生募集',
    contact_header: 'サンドipan・グハ博士への連絡'
  },
  de: {
    nav_home: 'Startseite',
    nav_about: 'Über uns',
    nav_research: 'Forschung',
    nav_publications: 'Publikationen',
    nav_teaching: 'Lehre',
    nav_awards: 'Preise',
    nav_cv: 'CV',
    nav_contact: 'Kontakt',
    nav_admin: 'CMS Portal',
    
    hero_headline: 'Fortschritte in der Pflanzenpathologie',
    hero_subheadline: 'Durch Molekularbiologie',
    hero_desc: 'Wir integrieren molekulare Werkzeuge und innovative isotherme Amplifikationsmethoden, um Pflanzenpathogene zu verstehen und die Pflanzengesundheit zu schützen.',
    cta_explore: 'Unsere Forschung',
    cta_meet: 'Mitmachen im Lab',
    
    stats_pubs: 'Publikationen',
    stats_citations: 'Zitate',
    stats_patents: 'Aktive Patente',
    stats_funding: 'Forschungsgelder',
    stats_projects: 'Aktive Projekte',
    stats_impact: 'Landwirtschaftlicher Impact',
    
    section_research: 'Unsere Forschungsbereiche',
    section_research_desc: 'Unser Labor arbeitet an Pilzgenetik, isotherm entwickelten Primern (LAMP), molekularen qPCR-Assays und latenter Pflanzeninfektionsmodellierung.',
    
    timeline_header: 'Geschichte des Labors',
    gallery_header: 'Mikroskopie & Feldgalerie',
    team_header: 'Unser Labor-Team',
    careers_header: 'Offene akademische Stellen',
    contact_header: 'Kontakt Dr. Surya Ramachandran'
  },
  fr: {
    nav_home: 'Accueil',
    nav_about: 'À propos',
    nav_research: 'Recherche',
    nav_publications: 'Publications',
    nav_teaching: 'Enseignement',
    nav_awards: 'Prix',
    nav_cv: 'CV',
    nav_contact: 'Contact',
    nav_admin: 'Accès CMS',
    
    hero_headline: 'Avancées en diagnostic phytopathologique',
    hero_subheadline: 'Par la biologie moléculaire',
    hero_desc: 'Nous intégrons des outils moléculaires et des approches innovantes d\'amplification isotherme pour comprendre les phytopathogènes et protéger la santé des cultures.',
    cta_explore: 'Notre Recherche',
    cta_meet: 'Rejoindre le Lab',
    
    stats_pubs: 'Publications',
    stats_citations: 'Citations',
    stats_patents: 'Brevets Actifs',
    stats_funding: 'Financement Actif',
    stats_projects: 'Projets Actifs',
    stats_impact: 'Impact Agricole',
    
    section_research: 'Nos Domaines de Recherche',
    section_research_desc: 'Notre laboratoire étudie la génétique des champignons, les amorces isothermes (LAMP), les tests moléculaires qPCR et la modélisation des infections latentes.',
    
    timeline_header: 'Historique du Laboratoire',
    gallery_header: 'Galerie de microscopie et terrain',
    team_header: 'Notre Équipe',
    careers_header: 'Postes Académiques Ouverts',
    contact_header: 'Contacter Dr. Surya Ramachandran'
  },
  es: {
    nav_home: 'Inicio',
    nav_about: 'Acerca de',
    nav_research: 'Investigación',
    nav_publications: 'Publicaciones',
    nav_teaching: 'Docencia',
    nav_awards: 'Premios',
    nav_cv: 'CV',
    nav_contact: 'Contacto',
    nav_admin: 'Entrada CMS',
    
    hero_headline: 'Avances en diagnóstico fitopatológico',
    hero_subheadline: 'A través de la biología molecular',
    hero_desc: 'Integramos herramientas moleculares y enfoques innovadores de amplificación isotérmica para comprender los patógenos de las plantas y proteger la salud de los cultivos.',
    cta_explore: 'Nuestra Investigación',
    cta_meet: 'Únete a nuestro Lab',
    
    stats_pubs: 'Publicaciones',
    stats_citations: 'Citas',
    stats_patents: 'Patentes Activas',
    stats_funding: 'Financiación Activa',
    stats_projects: 'Proyectos Activos',
    stats_impact: 'Impacto Agrícola',
    
    section_research: 'Nuestras Áreas de Investigación',
    section_research_desc: 'Nuestro laboratorio trabaja en genética fúngica, cebadores isotérmicos (LAMP), ensayos moleculares qPCR y modelado de infecciones latentes en cultivos.',
    
    timeline_header: 'Historia del Laboratorio',
    gallery_header: 'Galería de microscopía y campo',
    team_header: 'Nuestro Equipo',
    careers_header: 'Plazas Académicas Vacantes',
    contact_header: 'Contactar al Dr. Surya Ramachandran'
  },
  zh: {
    nav_home: '首页',
    nav_about: '关于我们',
    nav_research: '科学研究',
    nav_publications: '学术成果',
    nav_teaching: '教学工作',
    nav_awards: '荣誉奖项',
    nav_cv: '个人简历',
    nav_contact: '联系我们',
    nav_admin: '管理后台',
    
    hero_headline: '推进植物病理分子诊断',
    hero_subheadline: '应用分子生物学前沿技术',
    hero_desc: '我们结合分子生物学工具和新型恒温基因扩增技术（LAMP），致力于解析植物病原体机制并保障作物健康。',
    cta_explore: '研究课题',
    cta_meet: '加入实验室',
    
    stats_pubs: '发表论文数',
    stats_citations: '论文引用数',
    stats_patents: '活动专利数',
    stats_funding: '在研经费',
    stats_projects: '科研项目数',
    stats_impact: '农业应用转化',
    
    section_research: '核心研究方向',
    section_research_desc: '本实验室主要围绕真菌遗传学、恒温扩增引物开发（LAMP）、qPCR分子检测以及作物潜伏侵染模型开展研究。',
    
    timeline_header: '实验室历史里程碑',
    gallery_header: '显微成像与田间相册',
    team_header: '研究团队',
    careers_header: '学术岗位招聘',
    contact_header: '联系 Surya Ramachandran 博士'
  }
};
