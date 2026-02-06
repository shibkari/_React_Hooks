import { useState, useMemo, useRef } from 'react';

const calculatePrime = (n) => {
  let count = 0;
  let num = 2;
  
  while (count < n) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) count++;
    if (count < n) num++;
  }
  
  return num;
};

function WithoutMemoization() {
  const [number, setNumber] = useState(100);
  const [counter, setCounter] = useState(0);
  const renderCount = useRef(0);
  renderCount.current++;

  const prime = calculatePrime(number);

  return (
    <div className="demo-section unoptimized">
      <h3>
        БЕЗ useMemo
        <span className="render-count">Рендерів: {renderCount.current}</span>
      </h3>
      
      <div className="controls">
        <input 
          type="number" 
          value={number} 
          onChange={(e) => setNumber(Number(e.target.value))}
          min="1"
          max="1000"
        />
        <button onClick={() => setCounter(c => c + 1)}>
          Лічильник: {counter}
        </button>
      </div>

      <div className="result">
        {number}-е просте число = {prime}
      </div>
    </div>
  );
}

function WithMemoization() {
  const [number, setNumber] = useState(100);
  const [counter, setCounter] = useState(0);
  const renderCount = useRef(0);
  renderCount.current++;

  const prime = useMemo(() => {
    return calculatePrime(number);
  }, [number]);

  return (
    <div className="demo-section optimized">
      <h3>
        З useMemo
        <span className="render-count">Рендерів: {renderCount.current}</span>
      </h3>
      
      <div className="controls">
        <input 
          type="number" 
          value={number} 
          onChange={(e) => setNumber(Number(e.target.value))}
          min="1"
          max="1000"
        />
        <button onClick={() => setCounter(c => c + 1)}>
          Лічильник: {counter}
        </button>
      </div>

      <div className="result">
        {number}-е просте число = {prime}
      </div>
    </div>
  );
}

export default function UseMemoDemo() {
  return (
    <div>
      <h2>useMemo</h2>
      <WithMemoization />
      <WithoutMemoization />
    </div>
  );
}
