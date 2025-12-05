import EmailEditor from './editor/EmailEditor';

const App = () => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>React Email Builder</h1>
          <p className="muted">Drag-and-drop builder powered by react-email.</p>
        </div>
      </header>
      <EmailEditor />
    </div>
  );
};

export default App;
