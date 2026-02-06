import { useState, useRef, memo } from 'react';

function RegularComponent({ title, value }) {
  const renderCount = useRef(0);
  renderCount.current++;

  return (
    <div style={{ padding: '12px', background: 'white', border: '1px solid #ddd' }}>
      <h4 style={{ marginBottom: '8px', fontSize: '14px' }}>Звичайний компонент</h4>
      <div>{title}: {value}</div>
      <div style={{ fontSize: '11px', marginTop: '5px', color: '#666' }}>
        Рендерів: {renderCount.current}
      </div>
    </div>
  );
}

const MemoizedComponent = memo(function MemoizedComponent({ title, value }) {
  const renderCount = useRef(0);
  renderCount.current++;

  return (
    <div style={{ padding: '10px', background: '#f9f9f9', margin: '5px 0' }}>
      <h4 style={{ marginBottom: '8px', fontSize: '14px' }}>Мемоізований компонент</h4>
      <div>{title}: {value}</div>
      <div style={{ fontSize: '11px', marginTop: '5px', color: '#666' }}>
        Рендерів: {renderCount.current}
      </div>
    </div>
  );
});

const MemoizedWithComparison = memo(
  function MemoizedWithComparison({ user }) {
    const renderCount = useRef(0);
    renderCount.current++;

    return (
      <div style={{ padding: '10px', background: '#f9f9f9', margin: '5px 0' }}>
        <h4 style={{ marginBottom: '8px', fontSize: '14px' }}>З custom порівнянням</h4>
        <div>Ім'я: {user.name}</div>
        <div>Вік: {user.age}</div>
        <div style={{ fontSize: '11px', marginTop: '5px', color: '#666' }}>
          Рендерів: {renderCount.current}
        </div>
      </div>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.user.name === nextProps.user.name && 
           prevProps.user.age === nextProps.user.age;
  }
);

export default function ReactMemoDemo() {
  const [counter, setCounter] = useState(0);
  const [name, setName] = useState('Іван');
  const [age, setAge] = useState(25);
  const [unimportantField, setUnimportantField] = useState(0);

  const parentRenderCount = useRef(0);
  parentRenderCount.current++;

  const user = { name, age, timestamp: Date.now(), unimportantField };

  return (
    <div>
      <h2>React.memo</h2>

      <div className="demo-section">
        <h3>
          Батьківський компонент
          <span className="render-count">Рендерів: {parentRenderCount.current}</span>
        </h3>

        <div className="controls">
          <button onClick={() => setCounter(c => c + 1)}>
            Лічильник: {counter}
          </button>
          <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ім'я"
          />
          <input 
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            placeholder="Вік"
          />
          <button onClick={() => setUnimportantField(f => f + 1)}>
            Поле: {unimportantField}
          </button>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginTop: '15px'
        }}>
          <RegularComponent 
            title="Лічильник" 
            value={counter} 
          />
          
          <MemoizedComponent 
            title="Лічильник" 
            value={counter} 
          />
          
          <MemoizedWithComparison 
            user={user}
          />
        </div>
      </div>
    </div>
  );
}
