import './App.scss';
import Countdown from './components/Countdown';
import CountdownButtons from './components/CountdownButtons';
import LengthOption from './components/LengthOption';

const App = () => {
  return (
    <main>
      <div className="container">
        <h1>25 + 5 Clock</h1>
        <div className="length-options-container">
          <LengthOption />
        </div>
        <Countdown />
        <CountdownButtons />
      </div>
    </main>
  );
};

export default App;
