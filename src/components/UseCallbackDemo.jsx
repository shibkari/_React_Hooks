import { useState, useCallback, useRef, memo } from 'react';

function ListItemWithoutMemo({ item, onSelect, isSelected }) {
  const renderCount = useRef(0);
  renderCount.current++;

  return (
    <div 
      className={`list-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(item.id)}
    >
      <div>{item.name}</div>
      <div style={{ fontSize: '11px', marginTop: '5px', opacity: 0.7 }}>
        Рендерів: {renderCount.current}
      </div>
    </div>
  );
}

const ListItemWithMemo = memo(function ListItemWithMemo({ item, onSelect, isSelected }) {
  const renderCount = useRef(0);
  renderCount.current++;

  return (
    <div 
      className={`list-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(item.id)}
    >
      <div>{item.name}</div>
      <div style={{ fontSize: '11px', marginTop: '5px', opacity: 0.7 }}>
        Рендерів: {renderCount.current}
      </div>
    </div>
  );
});

const generateItems = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Елемент ${i + 1}`
  }));
};

function WithoutCallback() {
  const [items] = useState(() => generateItems(12));
  const [selectedId, setSelectedId] = useState(null);
  const [counter, setCounter] = useState(0);
  const renderCount = useRef(0);
  renderCount.current++;

  const handleSelect = (id) => {
    setSelectedId(id);
  };

  return (
    <div className="demo-section unoptimized">
      <h3>
        БЕЗ useCallback
        <span className="render-count">Рендерів батька: {renderCount.current}</span>
      </h3>
      
      <div className="controls">
        <button onClick={() => setCounter(c => c + 1)}>
          Лічильник: {counter}
        </button>
        <button onClick={() => setSelectedId(null)}>
          Скинути
        </button>
      </div>

      <div className="stats">
        <div className="stat-item">
          <div className="stat-label">Обрано</div>
          <div className="stat-value">{selectedId || '—'}</div>
        </div>
      </div>

      <div className="list">
        {items.map(item => (
          <ListItemWithoutMemo
            key={item.id}
            item={item}
            onSelect={handleSelect}
            isSelected={item.id === selectedId}
          />
        ))}
      </div>
    </div>
  );
}

function WithCallback() {
  const [items] = useState(() => generateItems(12));
  const [selectedId, setSelectedId] = useState(null);
  const [counter, setCounter] = useState(0);
  const renderCount = useRef(0);
  renderCount.current++;

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
  }, []);

  return (
    <div className="demo-section optimized">
      <h3>
        З useCallback + React.memo
        <span className="render-count">Рендерів батька: {renderCount.current}</span>
      </h3>
      
      <div className="controls">
        <button onClick={() => setCounter(c => c + 1)}>
          Лічильник: {counter}
        </button>
        <button onClick={() => setSelectedId(null)}>
          Скинути
        </button>
      </div>

      <div className="stats">
        <div className="stat-item">
          <div className="stat-label">Обрано</div>
          <div className="stat-value">{selectedId || '—'}</div>
        </div>
      </div>

      <div className="list">
        {items.map(item => (
          <ListItemWithMemo
            key={item.id}
            item={item}
            onSelect={handleSelect}
            isSelected={item.id === selectedId}
          />
        ))}
      </div>
    </div>
  );
}

export default function UseCallbackDemo() {
  return (
    <div>
      <h2>useCallback</h2>
      <WithCallback />
      <WithoutCallback />
    </div>
  );
}
