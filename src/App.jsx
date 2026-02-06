import { useState } from 'react';
import UseMemoDemo from './components/UseMemoDemo';
import UseCallbackDemo from './components/UseCallbackDemo';
import ReactMemoDemo from './components/ReactMemoDemo';
import ComparisonDemo from './components/ComparisonDemo';

function App() {
  const [activeTab, setActiveTab] = useState('useMemo');

  return (
    <div className="container">
      <h1>React Мемоізація</h1>

      <div className="controls">
        <button 
          onClick={() => setActiveTab('useMemo')}
          style={{ 
            background: activeTab === 'useMemo' ? '#333' : '#999',
          }}
        >
          useMemo
        </button>
        <button 
          onClick={() => setActiveTab('useCallback')}
          style={{ 
            background: activeTab === 'useCallback' ? '#333' : '#999',
          }}
        >
          useCallback
        </button>
        <button 
          onClick={() => setActiveTab('reactMemo')}
          style={{ 
            background: activeTab === 'reactMemo' ? '#333' : '#999',
          }}
        >
          React.memo
        </button>
        <button 
          onClick={() => setActiveTab('comparison')}
          style={{ 
            background: activeTab === 'comparison' ? '#333' : '#999',
          }}
        >
          Порівняння
        </button>
      </div>

      {activeTab === 'useMemo' && <UseMemoDemo />}
      {activeTab === 'useCallback' && <UseCallbackDemo />}
      {activeTab === 'reactMemo' && <ReactMemoDemo />}
      {activeTab === 'comparison' && <ComparisonDemo />}
    </div>
  );
}

export default App;
