import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import CreateMandate from './components/CreateMandate';
import MandateDetails from './components/MandateDetails';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <h1>Interface Mandataire</h1>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<CreateMandate />} />
            <Route path="/case/:caseId" element={<MandateDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
