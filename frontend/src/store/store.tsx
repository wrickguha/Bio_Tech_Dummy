import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Language } from './translations';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  citations: number;
  doi: string;
  topic: string;
  summary: string;
}

export interface Scientist {
  id: string;
  name: string;
  role: string;
  education: string;
  bio: string;
  publications: string[];
  interests: string[];
  imageUrl: string;
}

export interface ResearchArea {
  id: string;
  title: string;
  tagline: string;
  desc: string;
  imageUrl: string;
}

export interface TeachingCourse {
  id: string;
  code: string;
  title: string;
  level: 'Undergraduate' | 'Postgraduate';
  semester: string;
  description: string;
}

export interface AwardAchievement {
  id: string;
  title: string;
  issuer: string;
  year: number;
  details: string;
}

export interface LabMilestone {
  id: string;
  year: number;
  title: string;
  description: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profileName: string;
  profileRole: string;
  profileDept: string;
  profileBio: string;
  updateProfile: (name: string, role: string, _dept: string, bio: string) => void;
  publications: Publication[];
  addPublication: (pub: Omit<Publication, 'id'>) => void;
  deletePublication: (id: string) => void;
  scientists: Scientist[];
  addScientist: (sci: Omit<Scientist, 'id'>) => void;
  deleteScientist: (id: string) => void;
  researchAreas: ResearchArea[];
  teachingCourses: TeachingCourse[];
  awards: AwardAchievement[];
  milestones: LabMilestone[];
}

const defaultPublications: Publication[] = [
  {
    id: 'pub-1',
    title: 'Differential expression of lipid metabolic genes in hypercholesterolemic rabbit placenta predisposes the offspring to develop atherosclerosis in early adulthood',
    authors: 'Jayalekshmi, V. S., Jaikumar, V. S., Mehra, P., Thulaseedharan, T., Vinod, V., & Ramachandran, S.*',
    journal: 'Life Sciences',
    year: 2024,
    citations: 12,
    doi: '10.1016/j.lfs.2023.121823',
    topic: 'Cardiovascular Biology',
    summary: 'Investigates how maternal hypercholesterolemia alters placental lipid gene expression and predisposes offspring to early atherosclerosis.'
  },
  {
    id: 'pub-2',
    title: 'Cyclophilin A impairs efferocytosis and accelerates atherosclerosis by overexpressing CD47 and down-regulating calreticulin',
    authors: 'Anandan, V., Thulaseedharan, T., Suresh Kumar, A., Chandran Latha, K., Revikumar, A., Mullasari, A., Kartha, C. C., Jaleel, A., & Ramachandran, S.*',
    journal: 'Cells',
    year: 2021,
    citations: 27,
    doi: '10.3390/cells10123598',
    topic: 'Atherosclerosis',
    summary: 'Demonstrates how cyclophilin A promotes defective efferocytosis and vascular inflammation, accelerating atherosclerotic progression.'
  },
  {
    id: 'pub-3',
    title: 'Plasma level of cyclophilin A is increased in patients with type 2 diabetes mellitus and suggests presence of vascular disease',
    authors: 'Ramachandran, S., Venugopal, A., Kutty, V. R., Vinitha, A., Divya, G., Chitrasree, V., Mullassari, A., Pratapchandran, N. S., Santosh, K. R., Pillai, M. R., & Kartha, C. C.',
    journal: 'Cardiovascular Diabetology',
    year: 2014,
    citations: 51,
    doi: '10.1186/s12933-014-0136-9',
    topic: 'Diabetes & Vascular Disease',
    summary: 'A key clinical finding linking elevated cyclophilin A with vascular disease in diabetes and revealing a potential biomarker pathway.'
  }
];

const defaultScientists: Scientist[] = [
  {
    id: 'sci-1',
    name: 'Dr. Surya Ramachandran',
    role: 'Associate Professor & Principal Investigator',
    education: 'Ph.D. in Tumor Biology; Postdoctoral Research in Cardiovascular Diseases and Diabetes Biology',
    bio: 'Dr. Surya Ramachandran is a disease biologist and translational researcher working at the interface of molecular biology, clinical cardiology, and public health. Her work focuses on mechanistic biomarkers and therapeutic targets in vascular disease, diabetes, and maternal cardiometabolic risk.',
    publications: ['Cyclophilin A impairs efferocytosis...', 'Differential expression of lipid metabolic genes...', 'Plasma level of cyclophilin A is increased...'],
    interests: ['Cardiovascular Disease Biology', 'Diabetes & Vascular Risk', 'Single-Cell RNA-Seq', 'Spatial Transcriptomics', 'Maternal Hypercholesterolemia'],
    imageUrl: 'https://gbu.edu.in/wp-content/uploads/2025/06/Dr.-surya-scaled-Copy-1024x731.jpg'
  },
  {
    id: 'sci-2',
    name: 'Dr. Jayalekshmi V. S.',
    role: 'Postdoctoral Fellow',
    education: 'Ph.D. in Biomedical Sciences',
    bio: 'Dr. Jayalekshmi works on lipid metabolism and placental programming of cardiovascular risk in offspring exposed to maternal hypercholesterolemia.',
    publications: ['Maternal hypercholesterolemia during gestation...'],
    interests: ['Placental biology', 'Lipid metabolism', 'Fetal programming'],
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'sci-3',
    name: 'Ms. Jeeva Prasannan',
    role: 'Ph.D. Scholar',
    education: 'M.Sc. Biotechnology',
    bio: 'Jeeva is studying translational biomarker discovery in cardiovascular disease and paediatric hypertrophic cardiomyopathy.',
    publications: ['Paediatric hypertrophic cardiomyopathy biomarker analysis'],
    interests: ['Epigenetics', 'Heart disease biomarkers', 'Precision medicine'],
    imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=400'
  }
];

const defaultResearchAreas: ResearchArea[] = [
  {
    id: 'res-1',
    title: 'Cardiovascular Disease Biology',
    tagline: 'Mechanistic biomarker discovery',
    desc: 'Investigating molecular pathways in atherosclerosis, unstable plaque rupture, and vascular inflammation to identify early diagnostic triggers and therapeutic targets.',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-2',
    title: 'Diabetes & Vascular Risk',
    tagline: 'Cyclophilin-A driven disease mechanisms',
    desc: 'Studying how oxidative stress and metabolic dysfunction exacerbate macrophage activation, lipid uptake, and atherosclerotic progression in type 2 diabetes.',
    imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-3',
    title: 'Maternal Hypercholesterolemia & Fetal Programming',
    tagline: 'Placental and developmental risk pathways',
    desc: 'Exploring how maternal cholesterol exposure reprograms placental lipid handling and influences offspring cardiovascular susceptibility across the life course.',
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-4',
    title: 'High-Throughput Translational Omics',
    tagline: 'Single-cell and spatial profiling',
    desc: 'Using methylome sequencing, single-cell RNA sequencing, spatial transcriptomics, and electrophysiology to uncover disease signatures in inherited and acquired cardiac disorders.',
    imageUrl: 'https://images.unsplash.com/photo-1579154341098-e4e9f1c0d2b4?auto=format&fit=crop&q=80&w=400'
  }
];

const defaultTeaching: TeachingCourse[] = [
  {
    id: 'c-1',
    code: 'MBT-501',
    title: 'Medical Biotechnology',
    level: 'Postgraduate',
    semester: 'Semester I, Autumn',
    description: 'Foundations of molecular medicine, diagnostics, gene regulation, disease mechanisms and translational biomedical research strategies.'
  },
  {
    id: 'c-2',
    code: 'MBT-610',
    title: 'Cardiovascular Diseases and Diabetes Biology',
    level: 'Postgraduate',
    semester: 'Semester II, Spring',
    description: 'Mechanisms of atherosclerosis, diabetic vascular injury, biomarker discovery, and therapeutic targeting in cardiovascular disease.'
  },
  {
    id: 'c-3',
    code: 'MBT-201',
    title: 'Cell Biology & Molecular Techniques',
    level: 'Undergraduate',
    semester: 'Semester III, Autumn',
    description: 'Cell signaling, molecular assays, high-throughput techniques, and experimental design for modern biomedical sciences.'
  }
];

const defaultAwards: AwardAchievement[] = [
  {
    id: 'aw-1',
    title: 'Indian Council of Medical Research – Chaturvedi Kalawati Jagmohan Das Memorial Award',
    issuer: 'ICMR',
    year: 2018,
    details: 'Recognized for outstanding research contributions in cardiovascular diseases.'
  },
  {
    id: 'aw-2',
    title: 'Distinguished Service Award in Cardiovascular Science Medicine and Surgery',
    issuer: 'International Academy of Cardiovascular Sciences, Canada',
    year: 2015,
    details: 'Awarded for sustained contributions to cardiovascular science and translational medicine.'
  },
  {
    id: 'aw-3',
    title: 'Paul Dudley White Award',
    issuer: 'American Heart Association Scientific Sessions',
    year: 2022,
    details: 'Recognized for research excellence in maternal hypercholesterolemia and fetal cardiac programming.'
  }
];

const defaultMilestones: LabMilestone[] = [
  { id: 'm-1', year: 2009, title: 'Postdoctoral Research in Cardiovascular Biology', description: 'Advanced studies in vascular disease biology and diabetes-linked cardiac risk at RGCB.' },
  { id: 'm-2', year: 2012, title: 'Visiting Scientist at OMRF', description: 'Conducted research collaborations in cardiovascular disease mechanisms and translational biomarker development.' },
  { id: 'm-3', year: 2016, title: 'Secretary General, IACS-India Section', description: 'Led cardiovascular science network building and regional research collaboration initiatives.' },
  { id: 'm-4', year: 2022, title: 'Associate Professor at GBU', description: 'Expanded efforts in cardiovascular omics, precision medicine, and public health innovation at Gujarat Biotechnology University.' }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<string>('home');
  
  // Profile CMS states
  const [profileName, setProfileName] = useState('Dr. Surya Ramachandran');
  const [profileRole, setProfileRole] = useState('Associate Professor');
  const [profileDept] = useState('Gujarat Biotechnology University • Medical Biotechnology');
  const [profileBio, setProfileBio] = useState('Dr. Surya Ramachandran is a disease biologist and translational researcher committed to cardiovascular science, diabetes-linked vascular risk, maternal health, and precision medicine. Her lab focuses on biomarker discovery and therapeutic targets for cardiac disorders and metabolic disease.');

  const [publications, setPublications] = useState<Publication[]>(defaultPublications);
  const [scientists, setScientists] = useState<Scientist[]>(defaultScientists);
  const [researchAreas] = useState<ResearchArea[]>(defaultResearchAreas);
  const [teachingCourses] = useState<TeachingCourse[]>(defaultTeaching);
  const [awards] = useState<AwardAchievement[]>(defaultAwards);
  const [milestones] = useState<LabMilestone[]>(defaultMilestones);

  // Sync with LocalStorage on init
  useEffect(() => {
    const storedPubs = localStorage.getItem('guha_publications');
    const storedScientists = localStorage.getItem('guha_scientists');
    const storedName = localStorage.getItem('guha_prof_name');
    const storedRole = localStorage.getItem('guha_prof_role');
    const storedBio = localStorage.getItem('guha_prof_bio');
    const storedLang = localStorage.getItem('guha_language') as Language;

    if (storedPubs) setPublications(JSON.parse(storedPubs));
    if (storedScientists) setScientists(JSON.parse(storedScientists));
    if (storedName) setProfileName(storedName);
    if (storedRole) setProfileRole(storedRole);
    if (storedBio) setProfileBio(storedBio);
    if (storedLang) setLanguage(storedLang);
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('guha_language', lang);
  };

  const updateProfile = (name: string, role: string, _dept: string, bio: string) => {
    setProfileName(name);
    setProfileRole(role);
    setProfileBio(bio);
    localStorage.setItem('guha_prof_name', name);
    localStorage.setItem('guha_prof_role', role);
    localStorage.setItem('guha_prof_bio', bio);
  };

  const addPublication = (pub: Omit<Publication, 'id'>) => {
    const newPub = { ...pub, id: `pub-${Date.now()}` };
    const updated = [newPub, ...publications];
    setPublications(updated);
    localStorage.setItem('guha_publications', JSON.stringify(updated));
  };

  const deletePublication = (id: string) => {
    const updated = publications.filter(p => p.id !== id);
    setPublications(updated);
    localStorage.setItem('guha_publications', JSON.stringify(updated));
  };

  const addScientist = (sci: Omit<Scientist, 'id'>) => {
    const newSci = { ...sci, id: `sci-${Date.now()}` };
    const updated = [...scientists, newSci];
    setScientists(updated);
    localStorage.setItem('guha_scientists', JSON.stringify(updated));
  };

  const deleteScientist = (id: string) => {
    const updated = scientists.filter(s => s.id !== id);
    setScientists(updated);
    localStorage.setItem('guha_scientists', JSON.stringify(updated));
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage: changeLanguage,
        activeTab,
        setActiveTab,
        profileName,
        profileRole,
        profileDept,
        profileBio,
        updateProfile,
        publications,
        addPublication,
        deletePublication,
        scientists,
        addScientist,
        deleteScientist,
        researchAreas,
        teachingCourses,
        awards,
        milestones
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
