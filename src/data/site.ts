export type Locale = 'id' | 'en';

export interface NavChildItem {
  key: 'founderStory' | 'team';
  label: string;
  href: string;
}

export interface NavItem {
  key: 'about' | 'services' | 'news' | 'contact';
  label: string;
  href?: string;
  children?: NavChildItem[];
}

export interface PracticePillar {
  id: string;
  number: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  scope: Record<Locale, string[]>;
  coveredAreas: Record<Locale, string>;
}

export interface EngagementModel {
  id: 'project' | 'retainer';
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  suitableFor: Record<Locale, string[]>;
}

export interface ExperienceItem {
  id: string;
  sector: Record<Locale, string>;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}

export interface PartnerProfile {
  name: string;
  role: Record<Locale, string>;
  portrait: string | null;
  bio: Record<Locale, string[]>;
  focusAreas: Record<Locale, string[]>;
  languages: Record<Locale, string>;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: Record<Locale, string>;
  portrait: string | null;
}

export const firmMeta = {
  name: 'Balukea Wijaya & Partners',
  shortName: 'BWP',
  foundedYear: 2021,
  transformedYear: 2022,
  formerName: 'Senandika Samitra Law Office',
  motto: {
    id: 'Personal · Strategis · Terukur',
    en: 'Personal · Strategic · Measurable',
  } satisfies Record<Locale, string>,
  address: {
    building: 'Menara 165 Lt. 4 Kav. 1',
    street: 'Jln. TB Simatupang, Cilandak Timur, Pasar Minggu',
    city: 'Jakarta Selatan, DKI Jakarta',
    country: 'Indonesia',
    full: 'Menara 165 Lt. 4 Kav. 1, Jln. TB Simatupang, Cilandak Timur, Pasar Minggu, Jakarta Selatan, DKI Jakarta, Indonesia',
  },
  contact: {
    phoneDisplay: '021-50812001 (EXT. 706)',
    phoneHref: 'tel:+622150812001',
    mobileDisplay: '0821-1372-8594',
    mobileHref: 'tel:+6282113728594',
    whatsappDisplay: '0821-1372-8594',
    whatsappHref: 'https://wa.me/6282113728594',
    email: 'info@balukeawijaya.com',
    emailHref: 'mailto:info@balukeawijaya.com',
    companyProfilePdf: '/files/company-profile.pdf',
  },
} as const;

export const navigation: Record<Locale, NavItem[]> = {
  id: [
    {
      key: 'about',
      label: 'Tentang Kami',
      children: [
        {
          key: 'founderStory',
          label: 'Kisah Pendiri',
          href: '/kisah-pendiri',
        },
        {
          key: 'team',
          label: 'Tim Kami',
          href: '/tim',
        },
      ],
    },
    { key: 'services', label: 'Layanan', href: '/layanan' },
    { key: 'news', label: 'Berita', href: '/berita' },
    { key: 'contact', label: 'Kontak', href: '/kontak' },
  ],
  en: [
    {
      key: 'about',
      label: 'About Us',
      children: [
        {
          key: 'founderStory',
          label: 'Founder Story',
          href: '/en/founder-story',
        },
        {
          key: 'team',
          label: 'Our Team',
          href: '/en/our-team',
        },
      ],
    },
    { key: 'services', label: 'Services', href: '/en/services' },
    { key: 'news', label: 'News', href: '/en/news' },
    { key: 'contact', label: 'Contact', href: '/en/contact' },
  ],
};

export type RouteKey = 'home' | 'about' | 'founderStory' | 'team' | 'services' | 'partners' | 'news' | 'contact';

export const routeMap: Record<Locale, Record<RouteKey, string>> = {
  id: {
    home: '/',
    about: '/kisah-pendiri',
    founderStory: '/kisah-pendiri',
    team: '/tim',
    services: '/layanan',
    partners: '/kisah-pendiri',
    news: '/berita',
    contact: '/kontak',
  },
  en: {
    home: '/en',
    about: '/en/founder-story',
    founderStory: '/en/founder-story',
    team: '/en/our-team',
    services: '/en/services',
    partners: '/en/founder-story',
    news: '/en/news',
    contact: '/en/contact',
  },
};

export const idToEnMap: Record<string, string> = {
  '/': '/en',
  '/kisah-pendiri': '/en/founder-story',
  '/tim': '/en/our-team',
  '/layanan': '/en/services',
  '/berita': '/en/news',
  '/kontak': '/en/contact',
};

export const enToIdMap: Record<string, string> = {
  '/en': '/',
  '/en/founder-story': '/kisah-pendiri',
  '/en/our-team': '/tim',
  '/en/services': '/layanan',
  '/en/news': '/berita',
  '/en/contact': '/kontak',
};

export function mapToId(path: string): string {
  if (enToIdMap[path]) return enToIdMap[path];
  if (path.startsWith('/en/news/')) return path.replace(/^\/en\/news\//, '/berita/');
  return path.replace(/^\/en/, '') || '/';
}

export function mapToEn(path: string): string {
  if (idToEnMap[path]) return idToEnMap[path];
  if (path.startsWith('/berita/')) return path.replace(/^\/berita\//, '/en/news/');
  return path === '/' ? '/en' : `/en${path}`;
}

export const practicePillars: PracticePillar[] = [
  {
    id: 'commercial-litigation',
    number: '01',
    title: {
      id: 'Litigasi Bisnis, Komersial & Penyelesaian Sengketa Alternatif',
      en: 'Commercial Litigation & Dispute Resolution',
    },
    summary: {
      id: 'Representasi hukum dan strategi penyelesaian sengketa kontrak, keperdataan, dan niaga di pengadilan maupun forum arbitrase dan mediasi.',
      en: 'Legal representation and dispute resolution strategy for contractual, civil, and commercial matters in court, arbitration, and mediation.',
    },
    coveredAreas: {
      id: 'Mencakup litigasi bisnis, sengketa komersial, perdata umum, serta mediasi, negosiasi, dan arbitrase.',
      en: 'Covers business litigation, commercial disputes, general civil matters, mediation, negotiation, and arbitration.',
    },
    scope: {
      id: [
        'Sengketa antarperusahaan, wanprestasi, dan perbuatan melawan hukum dari Pengadilan Negeri hingga Mahkamah Agung',
        'Pendampingan perkara niaga, kepailitan, dan penundaan kewajiban pembayaran utang (PKPU)',
        'Arbitrase komersial serta perundingan mediasi dan negosiasi penyelesaian di luar pengadilan',
        'Penyusunan strategi pembuktian, opini risiko litigasi, dan eksekusi putusan',
      ],
      en: [
        'Inter-company disputes, breach of contract, and tort claims from District Court through the Supreme Court',
        'Commercial court proceedings, bankruptcy, and suspension of debt payment obligations (PKPU)',
        'Commercial arbitration as well as structured mediation and out-of-court settlement negotiations',
        'Evidentiary strategy, litigation risk assessment, and enforcement of judgments or awards',
      ],
    },
  },
  {
    id: 'corporate-ma-investment',
    number: '02',
    title: {
      id: 'Hukum Korporasi, Investasi, Pendampingan Strategis Usaha & Imigrasi',
      en: 'Corporate, M&A & Investment',
    },
    summary: {
      id: 'Pendampingan menyeluruh atas aksi korporasi, transaksi investasi domestik maupun asing, tata kelola perusahaan, dan kepatuhan keimigrasian usaha.',
      en: 'Comprehensive counsel for corporate actions, domestic and foreign investment transactions, corporate governance, and business immigration compliance.',
    },
    coveredAreas: {
      id: 'Mencakup hukum korporasi, investasi, merger dan akuisisi, kontrak komersial, serta pendampingan strategis usaha dan imigrasi.',
      en: 'Covers corporate law, investment, mergers and acquisitions, commercial contracts, strategic business advisory, and immigration.',
    },
    scope: {
      id: [
        'Pendirian badan usaha, perizinan berusaha, restrukturisasi korporasi, serta merger dan akuisisi',
        'Uji tuntas hukum (legal due diligence) untuk transaksi investasi skala besar dan kemitraan strategis',
        'Penyusunan dan peninjauan perjanjian komersial lintas sektor bagi perusahaan domestik dan asing',
        'Pendampingan aspek keimigrasian bagi tenaga kerja dan perwakilan investor asing di Indonesia',
      ],
      en: [
        'Entity establishment, business licensing, corporate restructuring, and mergers and acquisitions',
        'Legal due diligence for large-scale investment transactions and strategic joint ventures',
        'Drafting and reviewing cross-sector commercial agreements for domestic and foreign enterprises',
        'Business immigration compliance for foreign executives and investor representatives in Indonesia',
      ],
    },
  },
  {
    id: 'banking-finance-security',
    number: '03',
    title: {
      id: 'Hukum Perbankan, Lembaga Pembiayaan & Penjaminan Aset',
      en: 'Banking, Finance & Asset Security',
    },
    summary: {
      id: 'Nasihat hukum dan dokumentasi fasilitas pembiayaan, struktur jaminan aset, serta penanganan kredit bermasalah dan restrukturisasi utang.',
      en: 'Legal advisory and documentation for financing facilities, asset security structures, non-performing loan handling, and debt restructuring.',
    },
    coveredAreas: {
      id: 'Mencakup hukum perbankan, lembaga pembiayaan, struktur jaminan kebendaan, dan restrukturisasi kewajiban.',
      en: 'Covers banking law, financing institutions, collateral security structures, and debt restructuring.',
    },
    scope: {
      id: [
        'Peninjauan perjanjian kredit, fasilitas pembiayaan korporasi, dan instrumen penjaminan',
        'Pengikatan dan verifikasi jaminan aset, termasuk hak tanggungan, fidusia, dan gadai',
        'Pendampingan restrukturisasi pembiayaan serta negosiasi penyelesaian kewajiban kredit',
        'Mitigasi risiko kepatuhan regulasi jasa keuangan bagi kreditur maupun debitur korporasi',
      ],
      en: [
        'Review of credit agreements, corporate financing facilities, and security documentation',
        'Structuring and verification of asset collateral, including land mortgages, fiduciary security, and pledges',
        'Debt restructuring advisory and negotiated settlement of financing obligations',
        'Regulatory compliance risk mitigation for both financial institutions and corporate borrowers',
      ],
    },
  },
  {
    id: 'property-land-energy',
    number: '04',
    title: {
      id: 'Hukum Properti, Pertanahan, Pertambangan & Migas',
      en: 'Property, Land & Energy',
    },
    summary: {
      id: 'Pemeriksaan legalitas tanah, transaksi properti komersial, perizinan sektor sumber daya alam, serta penyelesaian sengketa kepemilikan dan konsesi.',
      en: 'Land legality verification, commercial property transactions, natural resources licensing, and resolution of ownership and concession disputes.',
    },
    coveredAreas: {
      id: 'Mencakup hukum properti, pertanahan, pertambangan, energi, serta minyak dan gas bumi.',
      en: 'Covers property, agrarian and land law, mining, energy, and oil and gas.',
    },
    scope: {
      id: [
        'Uji tuntas dan verifikasi legalitas sertifikat tanah, pengadaan lahan, serta pengurusan alih hak',
        'Penyusunan perjanjian pengembangan properti, konstruksi, sewa komersial, dan kerja sama lahan',
        'Litigasi dan penyelesaian sengketa kepemilikan tanah, batas lahan, serta pembatalan sertifikat',
        'Pendampingan perizinan, kontrak kerja sama operasi, dan kepatuhan sektor pertambangan dan migas',
      ],
      en: [
        'Land title due diligence and legality verification, land acquisition, and title transfer management',
        'Drafting property development, construction, commercial lease, and land cooperation agreements',
        'Litigation and resolution of land ownership, boundary, and certificate disputes',
        'Licensing advisory, joint operation contracts, and compliance in mining and oil and gas sectors',
      ],
    },
  },
  {
    id: 'employment-industrial-relations',
    number: '05',
    title: {
      id: 'Hukum Ketenagakerjaan & Hubungan Industrial',
      en: 'Employment & Industrial Relations',
    },
    summary: {
      id: 'Tata kelola hubungan kerja, penyusunan Peraturan Perusahaan dan PKB, hingga penanganan perselisihan hubungan industrial dan prosedur PHK.',
      en: 'Employment governance, drafting of Company Regulations and Collective Labor Agreements, industrial relations disputes, and termination procedures.',
    },
    coveredAreas: {
      id: 'Mencakup hubungan kerja, kontrak PKWT/PKWTT, Peraturan Perusahaan, PKB, dan penyelesaian perselisihan industrial.',
      en: 'Covers employment relations, fixed and indefinite contracts, Company Regulations, PKB, and industrial dispute resolution.',
    },
    scope: {
      id: [
        'Penyusunan dan peninjauan perjanjian kerja (PKWT dan PKWTT), Peraturan Perusahaan, dan PKB',
        'Pendampingan kepatuhan prosedur pemutusan hubungan kerja (PHK) dan perhitungan hak normatif',
        'Perundingan bipartit serta mediasi dan konsiliasi ketenagakerjaan di Dinas Tenaga Kerja',
        'Representasi dalam perkara perselisihan hubungan industrial di Pengadilan Hubungan Industrial',
      ],
      en: [
        'Drafting and review of employment contracts (PKWT and PKWTT), Company Regulations, and Collective Labor Agreements (PKB)',
        'Compliance advisory for termination (PHK) procedures and statutory severance calculations',
        'Bipartite negotiations and tripartite mediation or conciliation at the Manpower Office',
        'Representation in industrial relations disputes before the Industrial Relations Court',
      ],
    },
  },
  {
    id: 'technology-data-privacy',
    number: '06',
    title: {
      id: 'Hukum Teknologi, Data Pribadi & Kepatuhan Regulasi',
      en: 'Technology, Data Privacy & Regulatory Compliance',
    },
    summary: {
      id: 'Kepatuhan pelindungan data pribadi, pendaftaran PSE, transaksi teknologi dan start-up, pencegahan tindak pidana korupsi korporasi, serta kajian hukum publik.',
      en: 'Personal data protection compliance, PSE registration, technology and start-up transactions, corporate anti-corruption mitigation, and constitutional review.',
    },
    coveredAreas: {
      id: 'Mencakup hukum teknologi dan start-up, pelindungan data pribadi, perizinan PSE, anti-korupsi korporat, serta hukum konstitusi.',
      en: 'Covers technology and start-up law, personal data protection, PSE licensing, corporate anti-corruption, and constitutional law.',
    },
    scope: {
      id: [
        'Implementasi kepatuhan UU Pelindungan Data Pribadi (UU No. 27/2022) dan pendaftaran PSE Lingkup Privat',
        'Penyusunan kontrak teknologi, lisensi perangkat lunak, perjanjian layanan digital, dan struktur pendanaan start-up',
        'Mitigasi risiko anti-fraud, kebijakan anti-suap korporasi, serta pendampingan investigasi anti-korupsi',
        'Kajian kesesuaian peraturan perundang-undangan, uji materi, dan pendampingan perkara hukum konstitusi',
      ],
      en: [
        'Implementation of Personal Data Protection Law (Law No. 27/2022) compliance and Private PSE registration',
        'Technology agreements, software licensing, digital terms of service, and start-up financing documentation',
        'Anti-fraud risk mitigation, corporate anti-bribery governance, and anti-corruption investigation defense',
        'Statutory regulatory reviews, judicial review petitions, and public or constitutional law representation',
      ],
    },
  },
];

export const engagementModels: EngagementModel[] = [
  {
    id: 'project',
    title: {
      id: 'Pendampingan Berbasis Proyek (Project Basis)',
      en: 'Project Basis',
    },
    subtitle: {
      id: 'Penanganan terarah untuk perkara atau transaksi spesifik',
      en: 'Targeted counsel for defined matters or transactions',
    },
    description: {
      id: 'Dirancang untuk kebutuhan hukum dengan ruang lingkup, tenggat, dan sasaran yang terdefinisi secara jelas, baik pada ranah transaksi korporasi maupun penyelesaian sengketa.',
      en: 'Designed for legal mandates with a clearly defined scope, timeline, and deliverable, across corporate transactions or dispute resolution.',
    },
    suitableFor: {
      id: [
        'Aksi korporasi taktis, restrukturisasi, atau uji tuntas hukum untuk transaksi investasi',
        'Penyusunan dan peninjauan kontrak komersial strategis',
        'Representasi litigasi dari tingkat Pengadilan Negeri hingga Mahkamah Agung',
        'Pendampingan mediasi, negosiasi komersial, dan arbitrase',
      ],
      en: [
        'Tactical corporate actions, restructuring, or legal due diligence for investment transactions',
        'Drafting and reviewing strategic commercial contracts',
        'Litigation representation from the District Court through the Supreme Court',
        'Mediation, commercial negotiation, and arbitration proceedings',
      ],
    },
  },
  {
    id: 'retainer',
    title: {
      id: 'Pendampingan Berkelanjutan (Retainer Basis)',
      en: 'Retainer Basis',
    },
    subtitle: {
      id: 'Konsultan hukum eksternal yang terintegrasi dengan dinamika bisnis',
      en: 'Ongoing flexible counsel aligned with daily business operations',
    },
    description: {
      id: 'Memberikan akses berkelanjutan dan fleksibel kepada Partner dan tim hukum kami untuk menjaga kepatuhan operasional, mempercepat tinjauan komersial, serta mengantisipasi risiko sengketa sejak dini.',
      en: 'Provides continuous, flexible access to our Partners and legal team to maintain operational compliance, accelerate contract review, and manage dispute risk before escalation.',
    },
    suitableFor: {
      id: [
        'Konsultasi hukum reguler bagi direksi, manajemen, dan tim operasional perusahaan',
        'Peninjauan kontrak harian serta penyusunan opini hukum (legal opinion) atas kebijakan usaha',
        'Negosiasi awal sengketa bisnis sebelum berkembang menjadi perkara litigasi',
        'Pengawasan kepatuhan legalitas korporasi, perizinan, dan ketenagakerjaan',
      ],
      en: [
        'Regular legal consultation for directors, management, and operational teams',
        'Ongoing contract review and written legal opinions on commercial decisions',
        'Early-stage dispute negotiation to resolve issues before formal litigation',
        'Continuous oversight of corporate legality, licensing, and employment compliance',
      ],
    },
  },
];

export const representativeExperience: ExperienceItem[] = [
  {
    id: 'commercial-disputes',
    sector: {
      id: 'Litigasi & Arbitrase',
      en: 'Litigation & Arbitration',
    },
    title: {
      id: 'Sengketa Komersial Bernilai Tinggi di Pengadilan dan Arbitrase',
      en: 'High-Value Commercial Disputes in Court and Arbitration',
    },
    description: {
      id: 'Mewakili korporasi domestik maupun pihak investor dalam sengketa wanprestasi kontrak komersial, perbuatan melawan hukum, dan tuntutan ganti rugi melalui jalur pengadilan maupun forum arbitrase.',
      en: 'Represented domestic corporations and investor parties in contractual breach, tort, and commercial recovery disputes before civil courts and arbitral tribunals.',
    },
  },
  {
    id: 'corporate-restructuring',
    sector: {
      id: 'Korporasi & Investasi',
      en: 'Corporate & Investment',
    },
    title: {
      id: 'Pendampingan Hukum Korporasi dan Restrukturisasi Usaha',
      en: 'Corporate Counsel and Business Restructuring',
    },
    description: {
      id: 'Memberikan asistensi berkelanjutan dan uji tuntas hukum dalam penataan struktur kepemilikan saham, penyesuaian tata kelola perusahaan, serta transaksi investasi lintas sektor.',
      en: 'Provided ongoing corporate counsel and legal due diligence for shareholding restructuring, corporate governance alignment, and cross-sector investment transactions.',
    },
  },
  {
    id: 'strategic-agreements',
    sector: {
      id: 'Kontrak Komersial',
      en: 'Commercial Agreements',
    },
    title: {
      id: 'Perancangan Perjanjian Strategis Lintas Sektor',
      en: 'Cross-Sector Strategic Agreements',
    },
    description: {
      id: 'Menyusun dan menegosiasikan perjanjian kerja sama usaha, distribusi, pembiayaan, serta aliansi komersial untuk memitigasi risiko pelaksanaan kontrak jangka panjang.',
      en: 'Drafted and negotiated joint venture, distribution, financing, and commercial alliance agreements designed to mitigate long-term performance and counterparty risk.',
    },
  },
  {
    id: 'land-property',
    sector: {
      id: 'Properti & Pertanahan',
      en: 'Property & Land',
    },
    title: {
      id: 'Verifikasi Legalitas Lahan dan Sengketa Properti',
      en: 'Land Legality Verification and Property Disputes',
    },
    description: {
      id: 'Melakukan pemeriksaan riwayat hak atas tanah untuk keperluan akuisisi aset serta mendampingi penyelesaian sengketa kepemilikan dan penguasaan lahan.',
      en: 'Conducted land title history verification for asset acquisitions and represented clients in ownership, title validity, and possession disputes.',
    },
  },
  {
    id: 'tech-pdp-pse',
    sector: {
      id: 'Teknologi & Data Pribadi',
      en: 'Technology & Data Privacy',
    },
    title: {
      id: 'Kepatuhan Start-up, Hukum Digital, PSE, dan Data Pribadi',
      en: 'Startup and Technology Compliance (Digital Law, PSE, and Data Privacy)',
    },
    description: {
      id: 'Mendampingi perusahaan rintisan dan penyedia layanan digital dalam penyusunan kebijakan privasi, pemenuhan kewajiban pelindungan data pribadi, serta pendaftaran PSE.',
      en: 'Advised technology startups and digital platforms on privacy governance, personal data protection compliance, and Private PSE regulatory registration.',
    },
  },
  {
    id: 'industrial-civil',
    sector: {
      id: 'Ketenagakerjaan & Perdata',
      en: 'Employment & Civil',
    },
    title: {
      id: 'Hubungan Industrial dan Sengketa Keperdataan Umum',
      en: 'Industrial Relations and General Civil Disputes',
    },
    description: {
      id: 'Menangani perundingan bipartit, mediasi ketenagakerjaan, pembaruan peraturan perusahaan, serta penyelesaian sengketa perdata umum bagi pelaku usaha dan profesional.',
      en: 'Handled bipartite negotiations, manpower mediation, company regulation updates, and general civil claims for corporate employers and executives.',
    },
  },
];

export const managingPartner: PartnerProfile = {
  name: 'Rizcki D.S.P. Balukea, S.H.',
  role: {
    id: 'Managing Partner & Founder',
    en: 'Managing Partner & Founder',
  },
  portrait: '/images/partners/rizcki-balukea.jpg',
  bio: {
    id: [
      'Rizcki D.S.P. Balukea, S.H. adalah Managing Partner dan Founder Balukea Wijaya & Partners dengan pengalaman praktik mendekati satu dekade di bidang hukum bisnis, keperdataan, niaga, dan pertanahan.',
      'Dalam praktiknya, beliau memimpin penanganan perkara litigasi komersial dan properti, memfasilitasi mediasi serta negosiasi penyelesaian sengketa, dan mendampingi transaksi investasi berskala besar bagi perusahaan domestik maupun asing di Indonesia.',
      'Selain litigasi, beliau secara aktif menyusun serta meninjau kontrak bisnis strategis dan memimpin pelaksanaan uji tuntas hukum (legal due diligence) agar setiap keputusan usaha klien bertumpu pada landasan hukum yang terukur.',
    ],
    en: [
      'Rizcki D.S.P. Balukea, S.H. is the Managing Partner and Founder of Balukea Wijaya & Partners, bringing nearly a decade of experience across business, civil, commercial (niaga), and property law.',
      'In his practice, he leads commercial and property litigation mandates, conducts dispute mediation and settlement negotiations, and advises on large-scale investment transactions for domestic and foreign companies operating in Indonesia.',
      'Alongside dispute resolution, he regularly drafts and reviews strategic commercial contracts and directs legal due diligence exercises so that client business decisions rest on clear, measurable legal footing.',
    ],
  },
  focusAreas: {
    id: [
      'Litigasi bisnis, perdata, niaga, dan properti',
      'Mediasi dan negosiasi penyelesaian sengketa',
      'Transaksi investasi berskala besar dan uji tuntas hukum',
      'Perancangan dan peninjauan kontrak komersial',
    ],
    en: [
      'Business, civil, commercial (niaga), and property litigation',
      'Mediation and commercial dispute negotiation',
      'Large-scale investment transactions and legal due diligence',
      'Commercial contract drafting and review',
    ],
  },
  languages: {
    id: 'Bahasa Indonesia, Bahasa Inggris',
    en: 'Indonesian, English',
  },
};

/* Draft narrative slot — replace with the Managing Partner's final statement & brand story copy */
export const founderPerspective: Record<
  Locale,
  {
    heading: string;
    quote: string;
    paragraphs: string[];
  }
> = {
  id: {
    heading: 'Mengapa Firma Ini Dibangun dengan Pendekatan Personal',
    quote:
      '“Klien tidak sekadar membutuhkan opini hukum di atas kertas. Mereka membutuhkan pendamping yang memahami tekanan bisnis di balik setiap keputusan.”',
    paragraphs: [
      'Slot narasi ini disiapkan untuk cerita pribadi Managing Partner tentang latar belakang pendirian Senandika Samitra Law Office pada 2021, transformasi menjadi Balukea Wijaya & Partners pada 2022, serta nilai yang membentuk identitas firma hari ini.',
      'Di bagian ini, beliau dapat memaparkan pandangannya mengenai standar pelayanan boutique, keterlibatan langsung Partner sejak hari pertama, dan komitmen firma terhadap solusi hukum yang strategis dan terukur.',
    ],
  },
  en: {
    heading: 'Why This Firm Was Built Around Personal Counsel',
    quote:
      '“Clients do not merely need a legal memorandum. They need counsel who understands the commercial weight behind every decision.”',
    paragraphs: [
      'This narrative slot is prepared for the Managing Partner’s first-hand perspective on founding Senandika Samitra Law Office in 2021, transforming it into Balukea Wijaya & Partners in 2022, and shaping the brand philosophy today.',
      'Here, he can share his view on boutique legal practice standards, hands-on Partner oversight from day one, and the firm’s commitment to strategic, measurable outcomes.',
    ],
  },
};

export const teamMembers: TeamMember[] = [
  {
    id: 'adhittama-guruh-syahputra',
    name: 'Adhittama Guruh Syahputra, S.H.',
    initials: 'AG',
    role: {
      id: 'Pengacara',
      en: 'Lawyer',
    },
    portrait: '/images/team/adhittama-guruh-syahputra.jpg',
  },
  {
    id: 'ariyanto-nugroho',
    name: 'Ariyanto Nugroho, S.H.',
    initials: 'AN',
    role: {
      id: 'Pengacara',
      en: 'Lawyer',
    },
    portrait: '/images/team/ariyanto-nugroho.jpg',
  },
  {
    id: 'avio-ardianto-wicaksono',
    name: 'Avio Ardianto Wicaksono, S.H.',
    initials: 'AA',
    role: {
      id: 'Pengacara',
      en: 'Lawyer',
    },
    portrait: '/images/team/avio-ardianto-wicaksono.jpg',
  },
  {
    id: 'dina-luthfika',
    name: 'Dina Luthfika, S.H.',
    initials: 'DL',
    role: {
      id: 'Pengacara',
      en: 'Lawyer',
    },
    portrait: '/images/team/dina-luthfika.jpg',
  },
  {
    id: 'rahmat-nur-najib',
    name: 'Rahmat Nur Najib, S.H.',
    initials: 'RN',
    role: {
      id: 'Pengacara',
      en: 'Lawyer',
    },
    portrait: '/images/team/rahmat-nur-najib.jpg',
  },
  {
    id: 'muhammad-balukea',
    name: 'Muhammad H.T.B.S. Balukea, S.Ak.',
    initials: 'MB',
    role: {
      id: 'Operasional & Keuangan',
      en: 'Operations & Finance',
    },
    portrait: '/images/team/muhammad-balukea.jpg',
  },
];

export const firmCopy: Record<
  Locale,
  {
    siteTitle: string;
    siteDescription: string;
    hero: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
    };
    about: {
      title: string;
      lead: string;
      body: string[];
      visionTitle: string;
      visionBody: string;
      approachTitle: string;
      approachBody: string;
    };
    sections: {
      homeAboutTitle: string;
      viewAboutPage: string;
      servicesTitle: string;
      servicesIntro: string;
      viewAllServices: string;
      engagementTitle: string;
      engagementIntro: string;
      experienceTitle: string;
      experienceIntro: string;
      partnerTitle: string;
      partnerIntro: string;
      viewPartnerProfile: string;
      newsTitle: string;
      newsIntro: string;
      viewAllNews: string;
      contactTitle: string;
      contactIntro: string;
      downloadProfile: string;
    };
    footer: {
      summary: string;
      quickLinksLabel: string;
      officeLabel: string;
      contactLabel: string;
      profileLabel: string;
      copyright: string;
    };
  }
> = {
  id: {
    siteTitle: 'Balukea Wijaya & Partners | Konsultan Hukum & Advokat Jakarta',
    siteDescription:
      'Balukea Wijaya & Partners adalah firma hukum boutique di Jakarta Selatan yang menyediakan layanan litigasi komersial, korporasi, investasi, properti, ketenagakerjaan, dan kepatuhan teknologi.',
    hero: {
      eyebrow: 'Firma Hukum Boutique · Jakarta Selatan · Berdiri 2021',
      headline: 'Mitra Strategis Solusi Hukum Anda',
      subheadline:
        'Pendampingan hukum yang personal, strategis, dan terukur untuk korporasi, pelaku usaha, dan investor di Indonesia.',
      primaryCta: 'Jadwalkan Konsultasi',
      secondaryCta: 'Jelajahi Layanan Kami',
    },
    about: {
      title: 'Tentang Balukea Wijaya & Partners',
      lead: 'Didirikan pada tahun 2021 sebagai Senandika Samitra Law Office dan bertransformasi pada tahun 2022 menjadi firma hukum boutique yang berfokus pada ketajaman analisis dan keterlibatan langsung Partner.',
      body: [
        'Kami meyakini bahwa solusi hukum yang efektif lahir dari pemahaman menyeluruh atas konteks bisnis, risiko operasional, dan sasaran jangka panjang setiap klien.',
        'Setiap perkara maupun transaksi ditangani secara kolaboratif dengan keterlibatan langsung Managing Partner dan tim hukum berpengalaman di bidang litigasi maupun non-litigasi.',
      ],
      visionTitle: 'Visi dan Misi',
      visionBody:
        'Menjadi firma hukum boutique yang dipercaya karena ketepatan strategi hukum, kedalaman analisis regulasi, dan pendekatan personal dalam membangun hubungan jangka panjang bersama klien.',
      approachTitle: 'Cara Kami Bekerja',
      approachBody:
        'Kami mengedepankan komunikasi yang terbuka, responsif, dan tepat waktu. Setiap langkah hukum disusun secara proporsional agar mendukung kepastian berusaha dan melindungi kepentingan klien.',
    },
    sections: {
      homeAboutTitle: 'Tentang Kami',
      viewAboutPage: 'Pelajari lebih lanjut tentang kami',
      servicesTitle: 'Layanan & Bidang Praktik',
      servicesIntro:
        'Layanan hukum terpadu yang mencakup litigasi komersial, transaksi korporasi, dan kepatuhan regulasi.',
      viewAllServices: 'Lihat seluruh ruang lingkup layanan',
      engagementTitle: 'Skema Pendampingan',
      engagementIntro:
        'Struktur pendampingan fleksibel yang disesuaikan dengan sifat kebutuhan hukum perusahaan Anda.',
      experienceTitle: 'Pengalaman Representatif',
      experienceIntro:
        'Rekam jejak penanganan perkara dan transaksi lintas sektor yang diringkas untuk menjaga kerahasiaan klien.',
      partnerTitle: 'Kepemimpinan Firma',
      partnerIntro:
        'Setiap mandat ditangani dengan pengawasan langsung oleh Managing Partner.',
      viewPartnerProfile: 'Lihat profil lengkap Partner',
      newsTitle: 'Berita',
      newsIntro:
        'Publikasi hukum, pembaruan regulasi, dan catatan praktik bagi manajemen perusahaan serta penasihat hukum internal.',
      viewAllNews: 'Baca seluruh berita',
      contactTitle: 'Hubungi Kami',
      contactIntro:
        'Diskusikan kebutuhan hukum perusahaan Anda dengan tim kami melalui konsultasi tatap muka di Menara 165 atau secara daring.',
      downloadProfile: 'Unduh Company Profile (PDF)',
    },
    footer: {
      summary:
        'Firma hukum boutique di Jakarta Selatan yang berdiri sejak 2021, menghadirkan pendampingan litigasi dan korporasi dengan pendekatan personal, strategis, dan terukur.',
      quickLinksLabel: 'Navigasi',
      officeLabel: 'Kantor Jakarta',
      contactLabel: 'Kontak Langsung',
      profileLabel: 'Dokumen Firma',
      copyright: 'Balukea Wijaya & Partners. Seluruh hak cipta dilindungi.',
    },
  },
  en: {
    siteTitle: 'Balukea Wijaya & Partners | Boutique Law Firm Jakarta',
    siteDescription:
      'Balukea Wijaya & Partners is a boutique law firm in South Jakarta advising corporations, investors, and businesses on commercial litigation, corporate law, property, employment, and tech compliance.',
    hero: {
      eyebrow: 'Boutique Law Firm · South Jakarta · Established 2021',
      headline: 'Strategic Partner for Your Legal Solutions',
      subheadline:
        'Personal, strategic, and measurable legal counsel for corporations, business leaders, and investors in Indonesia.',
      primaryCta: 'Schedule a Consultation',
      secondaryCta: 'Explore Our Services',
    },
    about: {
      title: 'About Balukea Wijaya & Partners',
      lead: 'Founded in 2021 as Senandika Samitra Law Office and transformed in 2022 into a boutique law firm focused on analytical rigor and direct Partner involvement.',
      body: [
        'We believe effective legal solutions begin with a thorough grasp of each client’s commercial realities, operational risks, and long-term objectives.',
        'Every dispute and transaction is handled collaboratively with direct oversight from our Managing Partner and experienced litigation and corporate practitioners.',
      ],
      visionTitle: 'Vision and Mission',
      visionBody:
        'To serve as a trusted boutique law firm recognized for sound legal strategy, regulatory depth, and personal commitment in building enduring client partnerships.',
      approachTitle: 'How We Work',
      approachBody:
        'We prioritize clear, responsive, and timely communication. Each legal step is structured to protect client interests while supporting commercial certainty.',
    },
    sections: {
      homeAboutTitle: 'About Us',
      viewAboutPage: 'More about our firm',
      servicesTitle: 'Services & Practices',
      servicesIntro:
        'Integrated legal counsel spanning commercial litigation, corporate transactions, and regulatory compliance.',
      viewAllServices: 'View full scope of services',
      engagementTitle: 'Engagement Options',
      engagementIntro:
        'Flexible engagement structures tailored to your organization’s transactional or ongoing operational requirements.',
      experienceTitle: 'Representative Experience',
      experienceIntro:
        'Selected cross-sector mandates summarized on an anonymized basis to preserve client confidentiality.',
      partnerTitle: 'Firm Leadership',
      partnerIntro:
        'Every engagement benefits from direct supervision by our Managing Partner.',
      viewPartnerProfile: 'View Partner profile',
      newsTitle: 'News',
      newsIntro:
        'Legal briefings, regulatory updates, and practice notes prepared for corporate executives and in-house counsel.',
      viewAllNews: 'Read all news',
      contactTitle: 'Contact Us',
      contactIntro:
        'Discuss your company’s legal needs with our team in person at Menara 165 or via an online consultation.',
      downloadProfile: 'Download Company Profile (PDF)',
    },
    footer: {
      summary:
        'A South Jakarta boutique law firm established in 2021, delivering litigation and corporate counsel through a personal, strategic, and measurable approach.',
      quickLinksLabel: 'Navigation',
      officeLabel: 'Jakarta Office',
      contactLabel: 'Direct Contact',
      profileLabel: 'Firm Profile',
      copyright: 'Balukea Wijaya & Partners. All rights reserved.',
    },
  },
};
