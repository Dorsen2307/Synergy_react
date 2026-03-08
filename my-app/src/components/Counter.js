import {useEffect, useState} from 'react';
import './Counter.css';

const Counter = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowUp':
        case '+':
        case '=':
          increment();
          break;
        case 'ArrowDown':
        case '-':
          decrement();
          break;
        case ' ':
          reset();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [count]);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="component-card counter-card">
      <h2 className="component-title">Счетчик</h2>
      <div className="counter-value">{count}</div>
      <div className="button-group">
        <button
          className="btn btn-decrement"
          onClick={() => setCount(count - 1)}
        >
          <span className="btn-icon">−</span>
        </button>
        <button
          className="btn btn-increment"
          onClick={() => setCount(count + 1)}
        >
          <span className="btn-icon">+</span>
        </button>
      </div>
    </div>
  );
}



export default Counter;