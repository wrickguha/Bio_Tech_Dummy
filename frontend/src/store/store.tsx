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
    title: 'Development of a LAMP assay for rapid detection of Colletotrichum species',
    authors: 'Guha, S. et al.',
    journal: 'Plant Disease',
    year: 2026,
    citations: 18,
    doi: '10.1094/PDIS-10-25-1823-RE',
    topic: 'LAMP Diagnostics',
    summary: 'Details a loop-mediated isothermal amplification (LAMP) pipeline to diagnose post-harvest anthracnose pathogens on mango and chili crops in under 30 minutes in field settings.'
  },
  {
    id: 'pub-2',
    title: 'Genomic diversity analysis of Colletotrichum isolates causing anthracnose in tropical fruits',
    authors: 'Guha, S. et al.',
    journal: 'Fungal Biology',
    year: 2025,
    citations: 24,
    doi: '10.1016/j.funbio.2025.02.008',
    topic: 'Pathogen Genomics',
    summary: 'Presents comparative sequence analysis of ITS, GAPDH, and ACTIN regions across tropical crop isolates to resolve species boundaries in the Colletotrichum gloeosporioides complex.'
  },
  {
    id: 'pub-3',
    title: 'Molecular characterization and pathogenicity study of Colletotrichum truncatum on chili',
    authors: 'Guha, S. et al.',
    journal: 'Journal of Phytopathology',
    year: 2024,
    citations: 32,
    doi: '10.1111/jph.13284',
    topic: 'Molecular Diagnostics',
    summary: 'Isolates and validates C. truncatum virulence factors. Determines target host tissue response during initial appressorium formation stages using confocal laser scanning.'
  }
];

const defaultScientists: Scientist[] = [
  {
    id: 'sci-1',
    name: 'Dr. Sandipan Guha',
    role: 'Assistant Professor & Principal Investigator',
    education: 'Ph.D. in Botany (Mycology & Plant Pathology)',
    bio: 'Sandipan leads the Plant Pathology & Molecular Diagnostics Lab. He focuses on developing field-deployable molecular assay tools to mitigate crop losses caused by fungal anthracnose pathogens.',
    publications: ['Development of a LAMP...', 'Genomic diversity...', 'Molecular characterization...'],
    interests: ['Plant Pathology', 'Molecular Diagnostics', 'Fungal Diversity', 'LAMP Technology', 'Disease Management'],
    imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'sci-2',
    name: 'Priyanath Roy',
    role: 'Senior Research Fellow (SRF)',
    education: 'M.Sc. in Botany, University of Calcutta',
    bio: 'Priyanath concentrates on molecular diagnostics and isothermal amplification assays development. He optimizes target primer configurations for field assays.',
    publications: ['Development of a LAMP...'],
    interests: ['LAMP assays optimization', 'Isothermal biochemistry', 'Pathogen sampling'],
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'sci-3',
    name: 'Anjali Sharma',
    role: 'Ph.D. Scholar',
    education: 'M.Sc. in Plant Pathology, IARI',
    bio: 'Anjali investigates host-pathogen interactions and appressorium development stages during Colletotrichum infections on chili and pepper fruits.',
    publications: ['Molecular characterization...'],
    interests: ['Pathogenicity assays', 'Confocal microscopy', 'Virulence factors'],
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  }
];

const defaultResearchAreas: ResearchArea[] = [
  {
    id: 'res-1',
    title: 'Anthracnose Disease Studies',
    tagline: 'Understanding host-pathogen interactions',
    desc: 'Investigating appressorium formation mechanisms, cell-wall degrading enzymes secretion, and initial penetration dynamics of Colletotrichum species on fruit surfaces.',
    imageUrl: 'https://images.unsplash.com/photo-1576086213241-ff6901694236?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-2',
    title: 'Molecular Diagnostics',
    tagline: 'PCR and qPCR diagnostics protocols development',
    desc: 'Designing highly specific primers targeting ribosomal ITS regions and translation elongation factors (TEF-1a) to diagnose latent crop pathogens before visual symptoms arise.',
    imageUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-3',
    title: 'LAMP Assay Development',
    tagline: 'Isothermal onsite diagnostics platform',
    desc: 'Engineering portable thermal units and visual colorimetric reagents for loop-mediated isothermal amplification (LAMP) detection of crop disease in agricultural fields.',
    imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-4',
    title: 'Plant Pathogen Genomics',
    tagline: 'Resolving cryptic species complexes',
    desc: 'Applying multi-locus sequence typing (MLST) and whole-genome alignments to identify evolutionary lineages and fungicide resistance alleles in tropical pathogen clusters.',
    imageUrl: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=400'
  }
];

const defaultTeaching: TeachingCourse[] = [
  {
    id: 'c-1',
    code: 'BOT-302',
    title: 'Mycology & Plant Pathology',
    level: 'Undergraduate',
    semester: 'Semester V, Autumn',
    description: 'Structure, classification, and life cycles of fungi. Core concepts of plant disease epidemiology, pathogen infection kinetics, and sustainable crop management.'
  },
  {
    id: 'c-2',
    code: 'BOT-504',
    title: 'Advanced Molecular Diagnostics',
    level: 'Postgraduate',
    semester: 'Semester II, Spring',
    description: 'Theory and design of PCR, qPCR, LAMP assays, sequencing libraries prep, and bioinformatics pipelines mapping agricultural diseases.'
  },
  {
    id: 'c-3',
    code: 'BOT-101',
    title: 'Cryptogamic Botany',
    level: 'Undergraduate',
    semester: 'Semester I, Autumn',
    description: 'General morphology, anatomy, reproduction, and evolutionary trends in algae, bryophytes, pteridophytes, and fungi groups.'
  }
];

const defaultAwards: AwardAchievement[] = [
  {
    id: 'aw-1',
    title: 'Young Scientist Award in Plant Sciences',
    issuer: 'Society of Phytopathology & Molecular Biology',
    year: 2025,
    details: 'Recognized for pioneering contributions in isothermal diagnostic primers development for agricultural field settings.'
  },
  {
    id: 'aw-2',
    title: 'CSIR-NET Junior Research Fellowship (JRF)',
    issuer: 'Council of Scientific & Industrial Research',
    year: 2018,
    details: 'National level award representing top 1% rank in Life Sciences fellowship eligibility.'
  },
  {
    id: 'aw-3',
    title: 'Core Research Grant (CRG) - Plant Pathology',
    issuer: 'Science & Engineering Research Board (SERB)',
    year: 2024,
    details: 'Awarded $80,000 research grant funding for 3 years to engineer field kits identifying Colletotrichum species.'
  }
];

const defaultMilestones: LabMilestone[] = [
  { id: 'm-1', year: 2020, title: 'Botany Lab Founded', description: 'Established plant pathology diagnostics center focusing on molecular agricultural diagnostics.' },
  { id: 'm-2', year: 2022, title: 'First SERB Core Research Grant', description: 'Acquired core funding to buy qPCR thermal cyclers and field-deployable LAMP assays.' },
  { id: 'm-3', year: 2024, title: 'Chili Anthracnose Breakthrough', description: 'Published molecular characterization profiles resolving C. truncatum appressorium development stages.' },
  { id: 'm-4', year: 2026, title: 'Field-Trial LAMP Kit Deployment', description: 'Commenced real-world testing of isothermal colorimetric diagnostic reagents in chili farming clusters.' }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<string>('home');
  
  // Profile CMS states
  const [profileName, setProfileName] = useState('Dr. Sandipan Guha');
  const [profileRole, setProfileRole] = useState('Assistant Professor');
  const [profileDept] = useState('Department of Botany (Plant Pathology & Molecular Diagnostics)');
  const [profileBio, setProfileBio] = useState('Dr. Sandipan Guha leads the Plant Pathology & Molecular Diagnostics Lab. He is passionate about plant health, mycology, and developing isothermal field diagnostics to protect crops.');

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
