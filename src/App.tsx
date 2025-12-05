import './App.css';
import EmailEditor from './editor/EmailEditor';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Internal tool</p>
          <h1>React Email Drag & Drop Builder</h1>
          <p className="muted">Assemble marketing-ready emails with React Email primitives.</p>
        </div>
      </header>
      <EmailEditor />
    </div>
  );
}

export default App;
