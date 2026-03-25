import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Layout, 
  Search, 
  ExternalLink, 
  Award, 
  Wrench, 
  Compass, 
  Star,
  Zap,
  ChevronRight,
  Users 
} from 'lucide-react';

// ASSETS DATA
const ASSETS = [
  { id: 1, title: 'SE Foundations Handbook', category: 'Foundations', type: 'Handbook', owner: 'Shreya', link: 'https://docs.google.com/document/d/1e310MLljlbSTWk7DzIrBnLUhF2SfGRVqnMgvy2La7cg/edit?tab=t.0' },
  { id: 2, title: 'Solution Excellence Wheel', category: 'Foundations', type: 'Strategy', owner: 'Team', link: 'https://docs.google.com/document/d/1e310MLljlbSTWk7DzIrBnLUhF2SfGRVqnMgvy2La7cg/edit?tab=t.0' },
  { id: 3, title: 'Standard Demo Storyline', category: 'Execution', type: 'Script', owner: 'Priya', link: 'https://docs.google.com/document/d/1e310MLljlbSTWk7DzIrBnLUhF2SfGRVqnMgvy2La7cg/edit?tab=t.0' },
  { id: 4, title: 'Leadership & Product Champions', category: 'Foundations', type: 'Directory', owner: 'Leadership', link: 'https://docs.google.com/document/d/1e310MLljlbSTWk7DzIrBnLUhF2SfGRVqnMgvy2La7cg/edit?tab=t.0' },
  { id: 5, title: 'Expertise Discovery Framework', category: 'Expertise', type: 'Best Practice', owner: 'Champions', link: 'https://docs.google.com/document/d/1e310MLljlbSTWk7DzIrBnLUhF2SfGRVqnMgvy2La7cg/edit?tab=t.0' },
  { id: 6, title: 'Cross-Functional Team Map', category: 'Foundations', type: 'Doc', owner: 'Freshworks', link: 'https://docs.google.com/document/d/1e310MLljlbSTWk7DzIrBnLUhF2SfGRVqnMgvy2La7cg/edit?tab=t.0' },
  { id: 7, title: 'Seismic Asset Repository', category: 'Execution', type: 'Tools', owner: 'Shreya', link: 'https://docs.google.com/document/d/1e310MLljlbSTWk7DzIrBnLUhF2SfGRVqnMgvy2La7cg/edit?tab=t.0' },
  { id: 8, title: 'Growth & Development Path', category: 'Expertise', type: 'Career', owner: 'HR/Leadership', link: 'https://docs.google.com/document/d/1e310MLljlbSTWk7DzIrBnLUhF2SfGRVqnMgvy2La7cg/edit?tab=t.0' },
];

// --- DYNAMIC ORG CHART COMPONENT ---
const InteractiveOrgChart = () => {
  const chartContainer = useRef(null);

  useEffect(() => {
    // Small delay to ensure the DOM and the external script are fully ready
    const timer = setTimeout(() => {
      if (chartContainer.current && window.OrgChart) {
        // 1. Create the Root (VP)
        const nodes = [
          { 
            id: "vp_1", 
            name: "Jordan Rivers", 
            title: "VP, Solution Excellence", 
            img: "https://cdn.balkan.app/shared/1.jpg" 
          }
        ];

        // 2. Loop to create 8 Directors
        for (let i = 1; i <= 8; i++) {
          const directorId = `dir_${i}`;
          nodes.push({
            id: directorId,
            pid: "vp_1",
            name: `Director ${String.fromCharCode(64 + i)}`,
            title: "Director, SE",
            img: `https://cdn.balkan.app/shared/${i + 1}.jpg`
          });

          // 3. Loop to create 8 Senior SEs for EACH Director
          for (let j = 1; j <= 8; j++) {
            nodes.push({
              id: `se_${i}_${j}`,
              pid: directorId,
              name: `Senior SE ${j}`,
              title: "Sr. Solution Engineer",
              img: "https://cdn.balkan.app/shared/m.jpg"
            });
          }
        }

        // 4. Draw the Chart
        new window.OrgChart(chartContainer.current, {
          mouseWheel: { zoom: true },
          layout: window.OrgChart.treeLeftOffset, // This handles 73 people vertically
          search: true,
          nodeBinding: {
            field_0: "name",
            field_1: "title",
            img_0: "img"
          },
          nodes: nodes
        });
      }
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-full min-h-[600px] relative bg-gray-50 rounded-[2rem]">
      <div ref={chartContainer} style={{ width: '100%', height: '100%' }} />
      <div className="absolute top-4 left-4 z-10">
        <span className="bg-white/80 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-gray-400 border border-gray-100 uppercase tracking-widest shadow-sm">
          Interactive Hierarchy: 73 Members
        </span>
      </div>
    </div>
  );
};

// --- MAIN PORTAL COMPONENT ---
export default function SEPortal() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [view, setView] = useState('dashboard');

  const filteredAssets = ASSETS.filter(asset => 
    (filter === 'All' || asset.category === filter) &&
    asset.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-[#e0f2fe] font-sans text-gray-900 overflow-hidden">
      
      {/* SIDEBAR */}
      <div className="w-80 bg-white p-8 flex flex-col border-r border-gray-100 shadow-sm relative z-20">
        <div className="mb-14 px-1 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 via-rose-500 via-sky-500 to-indigo-600 shadow-sm flex-shrink-0"></div>
          <div>
            <h1 className="text-3xl font-bold text-black tracking-tighter leading-none">freshworks</h1>
            <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-[0.2em] font-black">Solution Excellence</p>
          </div>
        </div>
        
        <nav className="space-y-1.5 flex-grow">
          <button 
            onClick={() => { setView('dashboard'); setFilter('All'); }} 
            className={`flex items-center justify-between w-full p-4 rounded-2xl transition-all duration-300 group ${view === 'dashboard' && filter === 'All' ? 'bg-gradient-to-r from-amber-400 via-rose-500 to-indigo-600 text-white shadow-lg' : 'hover:bg-gray-50 text-gray-700 font-semibold'}`}
          >
            <div className="flex items-center gap-3"><Layout size={20}/> <span className="text-sm">Dashboard</span></div>
          </button>

          <button 
            onClick={() => setView('orgchart')} 
            className={`flex items-center justify-between w-full p-4 rounded-2xl transition-all duration-300 group ${view === 'orgchart' ? 'bg-gradient-to-r from-amber-400 via-rose-500 to-indigo-600 text-white shadow-lg' : 'hover:bg-gray-50 text-gray-700 font-semibold'}`}
          >
            <div className="flex items-center gap-3"><Users size={20}/> <span className="text-sm">Org Chart</span></div>
          </button>
          
          <div className="pt-10 pb-3 px-4 text-[10px] uppercase text-gray-400 font-black tracking-[0.15em]">The SE Wheel</div>
          
          {['Foundations', 'Execution', 'Expertise'].map((cat) => (
            <button 
              key={cat}
              onClick={() => { setView('dashboard'); setFilter(cat); }} 
              className={`flex items-center w-full p-4 rounded-2xl transition-all group ${view === 'dashboard' && filter === cat ? 'bg-gray-100 text-black font-bold' : 'hover:bg-gray-50 text-gray-600'}`}
            >
              <span className="text-sm">{cat}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 bg-gray-50 rounded-[1.5rem] border border-gray-100 mt-auto flex items-start gap-3">
          <Star className="text-amber-400 mt-1" size={16} fill="#fbbf24"/>
          <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
            Supporting <span className="text-black font-bold text-[10px]">Shreya & Priya</span> in building the SE Wheel.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT CANVAS */}
      <div className="flex-1 bg-white m-4 ml-0 rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-white/20 relative z-10">
        
        <header className="h-24 border-b border-gray-50 flex items-center justify-between px-12 shrink-0 bg-white">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
            <input 
              type="text" 
              placeholder="Search scripts, assets, or champions..." 
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-sky-400 outline-none transition-all text-sm font-medium"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="text-right">
              <p className="text-xs font-black text-black uppercase tracking-tighter italic">SE Intern Portal</p>
              <p className="text-[10px] text-sky-500 font-bold tracking-widest uppercase">Beta Release</p>
          </div>
        </header>

        <main className="p-12 overflow-y-auto bg-white flex-grow">
          {view === 'dashboard' ? (
            <>
              <div className="mb-12">
                <h2 className="text-4xl font-black text-black tracking-tighter uppercase italic">{filter}</h2>
                <div className="h-1 w-24 bg-gradient-to-r from-amber-400 via-rose-500 to-sky-500 mt-3 rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 pb-20">
                {filteredAssets.map(asset => (
                  <div 
                    key={asset.id} 
                    onClick={() => window.open(asset.link, '_blank')}
                    className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-2 transition-all duration-500 group cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-8">
                      <span className="px-5 py-2 bg-[#e0f2fe] text-sky-700 text-[10px] font-black rounded-full uppercase border border-sky-100">{asset.type}</span>
                      <ExternalLink size={16} className="text-gray-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-black mb-4 tracking-tighter leading-[1.1]">{asset.title}</h3>
                    <div className="flex items-center gap-3 mt-auto pt-8 border-t border-gray-50">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black italic uppercase">{asset.owner[0]}</div>
                      <p className="text-xs text-black font-black uppercase italic tracking-tighter">{asset.owner}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* THE ORG CHART BOX */
            <div className="h-full w-full min-h-[600px]">
               <InteractiveOrgChart />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}