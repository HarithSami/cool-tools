import { useState, useEffect } from 'react';
import toolsData from './data/tools.json';
import { ToolCard } from './components/ToolCard';
import { ToolListItem } from './components/ToolListItem';
import './App.css';

interface Tool {
  id: string;
  name: string;
  url: string;
  description: string;
  category: string;
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleViewMode = () => {
    setViewMode(prev => (prev === 'card' ? 'list' : 'card'));
  };

  return (
    <div className="container">
      <header>
        <h1>Cool Tools</h1>
        <div className="controls">
          <button onClick={toggleViewMode}>
            {viewMode === 'card' ? 'Show List' : 'Show Cards'}
          </button>
          <button onClick={toggleTheme}>
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </header>

      <main className={viewMode === 'card' ? 'tools-grid' : 'tools-list'}>
        {(toolsData as Tool[]).map(tool => (
          viewMode === 'card' ? (
            <ToolCard key={tool.id} tool={tool} />
          ) : (
            <ToolListItem key={tool.id} tool={tool} />
          )
        ))}
      </main>
    </div>
  );
}

export default App;
