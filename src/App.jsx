import './App.scss';
import LengthOption from './components/LengthOption';

const App = () => {
  return (
    <main>
      <div className="container">
        <h1>25 + 5 Clock</h1>
        <div className="length-options-container">
          <LengthOption />
          <LengthOption />
        </div>
      </div>
    </main>
  );
};

export default App;
