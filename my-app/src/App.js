import './App.css';
import Counter from "./components/Counter";
import Timer from "./components/Timer";


function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="components-container">
          <Counter />
          <Timer />
        </div>
      </header>
    </div>
  );
}

export default App;
