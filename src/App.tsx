import { useState } from 'react';
// @ts-ignore
import GearDataTable from './components/GearDataTable';
// @ts-ignore
import GearSelectorApp from './components/GearSelectorApp';

function App() {
  const [activeView, setActiveView] = useState('selector'); // 'selector' or 'table'

  return (
    <div>
      {/* Navigation */}
      <div className="bg-slate-800 text-white p-4">
        <div className="max-w-7xl mx-auto flex gap-4">
          <button
            onClick={() => setActiveView('selector')}
            className={`px-4 py-2 rounded ${
              activeView === 'selector' ? 'bg-blue-600' : 'bg-slate-700'
            }`}
          >
            Gear Selector
          </button>
          <button
            onClick={() => setActiveView('table')}
            className={`px-4 py-2 rounded ${
              activeView === 'table' ? 'bg-blue-600' : 'bg-slate-700'
            }`}
          >
            Data Catalogue
          </button>
        </div>
      </div>

      {/* Render active component */}
      {activeView === 'selector' ? <GearSelectorApp /> : <GearDataTable />}
    </div>
  );
}

export default App;