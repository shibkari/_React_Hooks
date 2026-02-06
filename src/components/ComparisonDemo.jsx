import { useState, useMemo, useCallback, useRef, memo } from 'react';

const fibonacci = (n) => {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
};

const ChildComponent = memo(({ value, onClick, label }) => {
  const renderCount = useRef(0);
  renderCount.current++;
  
  return (
    <div style={{ padding: '10px', background: '#f9f9f9', marginTop: '10px' }}>
      <div>{label}: {value}</div>
      <button onClick={onClick} style={{ marginTop: '5px', padding: '5px 10px', fontSize: '12px' }}>
        Кнопка
      </button>
      <div style={{ fontSize: '11px', color: '#666', marginTop: '5px' }}>
        Рендерів дочірнього: {renderCount.current}
      </div>
    </div>
  );
});

function Unoptimized() {
  const [fibNumber, setFibNumber] = useState(35);
  const [counter, setCounter] = useState(0);
  const [text, setText] = useState('');
  const renderCount = useRef(0);
  renderCount.current++;

  const fibResult = fibonacci(fibNumber);

  const handleClick = () => {
  };

  return (
    <div className="demo-section unoptimized">
      <h3>
        БЕЗ оптимізації
        <span className="render-count">Рендерів батька: {renderCount.current}</span>
      </h3>
      
      <div className="controls">
        <input 
          type="number" 
          value={fibNumber}
          onChange={(e) => setFibNumber(Number(e.target.value))}
          min="1"
          max="40"
        />
        <button onClick={() => setCounter(c => c + 1)}>
          Лічильник: {counter}
        </button>
        <input 
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Текст"
        />
      </div>

      <div className="result">
        Fibonacci({fibNumber}) = {fibResult}
      </div>

      <ChildComponent 
        value={counter}
        onClick={handleClick}
        label="Лічильник"
      />
    </div>
  );
}

function Optimized() {
  const [fibNumber, setFibNumber] = useState(35);
  const [counter, setCounter] = useState(0);
  const [text, setText] = useState('');
  const renderCount = useRef(0);
  renderCount.current++;

  const fibResult = useMemo(() => {
    return fibonacci(fibNumber);
  }, [fibNumber]);

  const handleClick = useCallback(() => {
  }, []);

  return (
    <div className="demo-section optimized">
      <h3>
        З оптимізацією
        <span className="render-count">Рендерів батька: {renderCount.current}</span>
      </h3>
      
      <div className="controls">
        <input 
          type="number" 
          value={fibNumber}
          onChange={(e) => setFibNumber(Number(e.target.value))}
          min="1"
          max="40"
        />
        <button onClick={() => setCounter(c => c + 1)}>
          Лічильник: {counter}
        </button>
        <input 
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Текст"
        />
      </div>

      <div className="result">
        Fibonacci({fibNumber}) = {fibResult}
      </div>

      <ChildComponent 
        value={counter}
        onClick={handleClick}
        label="Лічильник"
      />

      <p>Fibonacci НЕ обчислюється при введенні тексту. Дочірній компонент НЕ рендериться.</p>
    </div>
  );
}

export default function ComparisonDemo() {
  return (
    <div>
      <h2>Порівняння</h2>

      <Optimized />
      <Unoptimized />
    </div>
  );
}
