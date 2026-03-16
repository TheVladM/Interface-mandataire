import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import CreateMandate from './components/CreateMandate';
import MandateDetails from './components/MandateDetails';

/**
 * Composant principal de l'application Interface Mandataire
 * Configure le routing et la structure globale de l'interface
 */
function App() {
  return (
    // Router pour la navigation entre les pages
    <Router>
      <div className="min-h-screen bg-green-50">
        {/* Header de l'application avec titre */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <h1 className="text-2xl font-bold text-green-600">Interface Mandataire</h1>
            </div>
          </div>
        </header>

        {/* Contenu principal avec routes */}
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Routes>
            {/* Route par défaut : tableau de bord */}
            <Route path="/" element={<Dashboard />} />
            {/* Route pour créer un nouveau mandat */}
            <Route path="/create" element={<CreateMandate />} />
            {/* Route pour voir les détails d'un mandat spécifique */}
            <Route path="/case/:caseId" element={<MandateDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
