import React, { useState } from 'react';
import { useApp } from '../store/store';
import { Plus, Trash2, Database, Users, FileText, Check, UserPlus, Save, Layout } from 'lucide-react';

export const Admin: React.FC = () => {
  const { 
    profileName, profileRole, profileDept, profileBio, updateProfile,
    publications, addPublication, deletePublication, 
    scientists, addScientist, deleteScientist 
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'pubs' | 'scientists'>('profile');
  const [successMsg, setSuccessMsg] = useState('');

  // PI Profile Form State
  const [piName, setPiName] = useState(profileName);
  const [piRole, setPiRole] = useState(profileRole);
  const [piBio, setPiBio] = useState(profileBio);

  // Publication Form State
  const [pubTitle, setPubTitle] = useState('');
  const [pubAuthors, setPubAuthors] = useState('');
  const [pubJournal, setPubJournal] = useState('');
  const [pubYear, setPubYear] = useState(2026);
  const [pubCitations, setPubCitations] = useState(0);
  const [pubDoi, setPubDoi] = useState('');
  const [pubTopic, setPubTopic] = useState('LAMP Diagnostics');
  const [pubSummary, setPubSummary] = useState('');

  // Scientist Form State
  const [sciName, setSciName] = useState('');
  const [sciRole, setSciRole] = useState('');
  const [sciEducation, setSciEducation] = useState('');
  const [sciBio, setSciBio] = useState('');
  const [sciInterests, setSciInterests] = useState('');
  const [sciImageUrl, setSciImageUrl] = useState('');

  const triggerSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg('');
    }, 3000);
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(piName, piRole, profileDept, piBio);
    triggerSuccess('Professor profile details updated successfully.');
  };

  const handleAddPub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pubTitle || !pubAuthors || !pubJournal || !pubDoi) return;

    addPublication({
      title: pubTitle,
      authors: pubAuthors,
      journal: pubJournal,
      year: Number(pubYear),
      citations: Number(pubCitations),
      doi: pubDoi,
      topic: pubTopic,
      summary: pubSummary || 'No summary registered.'
    });

    // Reset Form
    setPubTitle('');
    setPubAuthors('');
    setPubJournal('');
    setPubYear(2026);
    setPubCitations(0);
    setPubDoi('');
    setPubSummary('');

    triggerSuccess('Publication registered successfully inside database.');
  };

  const handleAddScientist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sciName || !sciRole || !sciEducation) return;

    const interestsArray = sciInterests
      ? sciInterests.split(',').map(i => i.trim()).filter(Boolean)
      : ['Plant Pathology'];

    addScientist({
      name: sciName,
      role: sciRole,
      education: sciEducation,
      bio: sciBio || 'No biography details provided.',
      interests: interestsArray,
      publications: [],
      imageUrl: sciImageUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
    });

    // Reset Form
    setSciName('');
    setSciRole('');
    setSciEducation('');
    setSciBio('');
    setSciInterests('');
    setSciImageUrl('');

    triggerSuccess('Research scholar profile added to lab database.');
  };

  return (
    <div className="space-y-12 text-left py-4">
      
      {/* Intro section */}
      <section className="academic-card rounded-2xl p-6 md:p-8 bg-white space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-xs font-mono tracking-widest uppercase">
          <Database size={12} />
          CMS Dashboard
        </div>
        <h1 className="text-3xl md:text-4.5xl font-extrabold font-space text-[#061C33]">
          Laboratory CMS Panel
        </h1>
        <p className="text-gray-600 text-sm leading-relaxed max-w-4xl font-sans">
          Manage Dr. Sandipan Guha's profile details, publications bibliography, and laboratory scholars directory. Modifications are saved to LocalStorage to mock persistent updates.
        </p>
      </section>

      {/* Success Notification */}
      {successMsg && (
        <div className="bg-[#E8F5E9] border border-[#C5E1A5] text-[#4D831F] text-xs font-mono rounded-xl p-3.5 flex items-center justify-center gap-2 max-w-lg mx-auto shadow-sm">
          <Check size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* CMS Sub-Tabs Navigation */}
      <section className="space-y-6">
        <div className="flex flex-wrap gap-1 border-b border-gray-250 pb-px">
          <button
            onClick={() => setActiveSubTab('profile')}
            className={`px-5 py-3 font-space font-bold text-sm transition-all flex items-center gap-2 border-b-2 -mb-px ${
              activeSubTab === 'profile' 
                ? 'border-[#5C9B27] text-[#5C9B27]' 
                : 'border-transparent text-gray-500 hover:text-[#061C33]'
            }`}
          >
            <Layout size={16} />
            Edit PI Profile
          </button>
          <button
            onClick={() => setActiveSubTab('pubs')}
            className={`px-5 py-3 font-space font-bold text-sm transition-all flex items-center gap-2 border-b-2 -mb-px ${
              activeSubTab === 'pubs' 
                ? 'border-[#5C9B27] text-[#5C9B27]' 
                : 'border-transparent text-gray-500 hover:text-[#061C33]'
            }`}
          >
            <FileText size={16} />
            Publications Registry ({publications.length})
          </button>
          <button
            onClick={() => setActiveSubTab('scientists')}
            className={`px-5 py-3 font-space font-bold text-sm transition-all flex items-center gap-2 border-b-2 -mb-px ${
              activeSubTab === 'scientists' 
                ? 'border-[#5C9B27] text-[#5C9B27]' 
                : 'border-transparent text-gray-500 hover:text-[#061C33]'
            }`}
          >
            <Users size={16} />
            Scholars Directory ({scientists.length})
          </button>
        </div>

        {/* Tab 1: Edit PI Profile */}
        {activeSubTab === 'profile' && (
          <div className="academic-card rounded-2xl p-6 bg-white border border-[#E2E8F0] max-w-3xl">
            <h3 className="text-lg font-bold font-space text-[#061C33] mb-4 flex items-center gap-1.5">
              <Save size={18} className="text-[#5C9B27]" />
              Modify PI Profile Information
            </h3>

            <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs font-mono text-gray-700">
              <div className="space-y-1">
                <label className="text-gray-500 block">PI FULL NAME *</label>
                <input
                  type="text"
                  required
                  value={piName}
                  onChange={e => setPiName(e.target.value)}
                  className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-xs text-gray-800 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-500 block">ACADEMIC ROLE / TITLE *</label>
                <input
                  type="text"
                  required
                  value={piRole}
                  onChange={e => setPiRole(e.target.value)}
                  className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-xs text-gray-800 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-500 block">DEPARTMENT (READ-ONLY)</label>
                <input
                  type="text"
                  readOnly
                  disabled
                  value={profileDept}
                  className="w-full bg-gray-100 border border-gray-200 rounded-xl py-2 px-3 text-xs text-gray-500 cursor-not-allowed outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-500 block">LABORATORY BIO STATEMENT *</label>
                <textarea
                  required
                  value={piBio}
                  onChange={e => setPiBio(e.target.value)}
                  rows={5}
                  className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-xs text-gray-800 focus:outline-none font-sans"
                />
              </div>

              <button
                type="submit"
                className="py-2 px-6 rounded-xl bg-[#5C9B27] hover:bg-[#4D831F] text-white font-space font-bold text-xs transition-colors shadow-sm"
              >
                Save Changes
              </button>
            </form>
          </div>
        )}

        {/* Tab 2: Publications CMS */}
        {activeSubTab === 'pubs' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
            
            {/* Form Column */}
            <div className="lg:col-span-1 academic-card rounded-2xl p-5 bg-white border border-[#E2E8F0] space-y-4">
              <h3 className="text-lg font-bold font-space text-[#061C33] mb-2 flex items-center gap-1.5">
                <Plus size={18} className="text-[#5C9B27]" />
                Add Publication
              </h3>

              <form onSubmit={handleAddPub} className="space-y-4 text-xs font-mono text-gray-700">
                <div className="space-y-1">
                  <label className="text-gray-500 block">PAPER TITLE *</label>
                  <input
                    type="text"
                    required
                    value={pubTitle}
                    onChange={e => setPubTitle(e.target.value)}
                    placeholder="e.g. Development of a LAMP assay..."
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-500 block">AUTHORS LIST *</label>
                  <input
                    type="text"
                    required
                    value={pubAuthors}
                    onChange={e => setPubAuthors(e.target.value)}
                    placeholder="Guha, S., Roy, P., et al."
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-gray-500 block">JOURNAL *</label>
                    <input
                      type="text"
                      required
                      value={pubJournal}
                      onChange={e => setPubJournal(e.target.value)}
                      placeholder="Plant Disease..."
                      className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-500 block">YEAR *</label>
                    <input
                      type="number"
                      required
                      value={pubYear}
                      onChange={e => setPubYear(Number(e.target.value))}
                      className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-gray-500 block">DOI IDENTIFIER *</label>
                    <input
                      type="text"
                      required
                      value={pubDoi}
                      onChange={e => setPubDoi(e.target.value)}
                      placeholder="10.1094/PDIS-..."
                      className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                  />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-500 block">CITATIONS</label>
                    <input
                      type="number"
                      value={pubCitations}
                      onChange={e => setPubCitations(Number(e.target.value))}
                      className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-500 block">RESEARCH FOCUS TOPIC *</label>
                  <select
                    value={pubTopic}
                    onChange={e => setPubTopic(e.target.value)}
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-850 focus:outline-none"
                  >
                    <option value="LAMP Diagnostics">LAMP Diagnostics</option>
                    <option value="Pathogen Genomics">Pathogen Genomics</option>
                    <option value="Molecular Diagnostics">Molecular Diagnostics</option>
                    <option value="Mycology">Mycology & Systematics</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-500 block">ABSTRACT SYNOPSIS</label>
                  <textarea
                    value={pubSummary}
                    onChange={e => setPubSummary(e.target.value)}
                    rows={3}
                    placeholder="Brief description of findings, models..."
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#5C9B27] hover:bg-[#4D831F] text-white font-space font-bold text-xs transition-colors shadow-sm"
                >
                  Write to Bibliography Index
                </button>
              </form>
            </div>

            {/* List Column */}
            <div className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto pr-2">
              <h3 className="text-lg font-bold font-space text-[#061C33]">Registered Publications ({publications.length})</h3>
              {publications.map(pub => (
                <div key={pub.id} className="academic-card rounded-xl p-4 bg-[#FAFBFB] border border-gray-150 flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono bg-[#E8F5E9] text-[#4D831F] border border-[#C5E1A5] px-2 py-0.5 rounded uppercase font-bold">{pub.topic}</span>
                    <h5 className="font-space font-bold text-[#061C33] text-sm mt-1">{pub.title}</h5>
                    <p className="text-[11px] text-gray-500">Journal: {pub.journal} • DOI: {pub.doi}</p>
                  </div>
                  <button
                    onClick={() => deletePublication(pub.id)}
                    className="p-2 bg-red-50 border border-red-150 text-red-600 hover:bg-red-100 rounded-xl transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Tab 3: Scientists CMS */}
        {activeSubTab === 'scientists' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
            
            {/* Form Column */}
            <div className="lg:col-span-1 academic-card rounded-2xl p-5 bg-white border border-[#E2E8F0] space-y-4">
              <h3 className="text-lg font-bold font-space text-[#061C33] mb-2 flex items-center gap-1.5">
                <UserPlus size={18} className="text-[#5C9B27]" />
                Add Scholar Profile
              </h3>

              <form onSubmit={handleAddScientist} className="space-y-4 text-xs font-mono text-gray-700">
                <div className="space-y-1">
                  <label className="text-gray-500 block">SCHOLAR NAME *</label>
                  <input
                    type="text"
                    required
                    value={sciName}
                    onChange={e => setSciName(e.target.value)}
                    placeholder="Enter full name..."
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-500 block">ROLE / POSITION *</label>
                  <input
                    type="text"
                    required
                    value={sciRole}
                    onChange={e => setSciRole(e.target.value)}
                    placeholder="e.g. Senior Research Fellow (SRF)"
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-500 block">EDUCATION BACKGROUND *</label>
                  <input
                    type="text"
                    required
                    value={sciEducation}
                    onChange={e => setSciEducation(e.target.value)}
                    placeholder="M.Sc. in Botany, CU..."
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-500 block">INTERESTS (COMMA SEPARATED)</label>
                  <input
                    type="text"
                    value={sciInterests}
                    onChange={e => setSciInterests(e.target.value)}
                    placeholder="LAMP assays, Spore mapping"
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-500 block">AVATAR IMAGE URL</label>
                  <input
                    type="text"
                    value={sciImageUrl}
                    onChange={e => setSciImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-500 block">RESEARCH BIO BRIEF</label>
                  <textarea
                    value={sciBio}
                    onChange={e => setSciBio(e.target.value)}
                    rows={3}
                    placeholder="Enter academic history, previous work..."
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-gray-800 focus:outline-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#5C9B27] hover:bg-[#4D831F] text-white font-space font-bold text-xs transition-colors shadow-sm"
                >
                  Save Scholar Profile
                </button>
              </form>
            </div>

            {/* List Column */}
            <div className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto pr-2">
              <h3 className="text-lg font-bold font-space text-[#061C33]">Scholars Registry ({scientists.length})</h3>
              {scientists.map(sci => (
                <div key={sci.id} className="academic-card rounded-xl p-4 bg-[#FAFBFB] border border-gray-150 flex justify-between items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-150 border border-gray-200 shrink-0">
                      <img src={sci.imageUrl} alt={sci.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h5 className="font-space font-bold text-[#061C33] text-sm">{sci.name}</h5>
                      <span className="text-[9px] font-mono bg-[#E8F5E9] text-[#4D831F] border border-[#C5E1A5] px-2 py-0.5 rounded font-bold uppercase">{sci.role}</span>
                      <p className="text-[11px] text-gray-500 font-mono mt-0.5">{sci.education}</p>
                    </div>
                  </div>
                  {/* Prevent deleting Dr. Sandipan Guha from scholars list */}
                  {sci.id !== 'sci-1' ? (
                    <button
                      onClick={() => deleteScientist(sci.id)}
                      className="p-2 bg-red-50 border border-red-150 text-red-600 hover:bg-red-100 rounded-xl transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  ) : (
                    <span className="text-[10px] text-gray-400 font-mono italic">Primary PI</span>
                  )}
                </div>
              ))}
            </div>

          </div>
        )}
      </section>

    </div>
  );
};
export default Admin;
