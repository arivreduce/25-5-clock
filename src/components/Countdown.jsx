import { useSelector } from 'react-redux';

const Countdown = () => {
  const countdown = useSelector((state) => state.countdown.timeLeft);
  const current = useSelector((state) => state.countdown.current);
  const formatCountdown = (cd) => {
    const safe = Math.max(cd, 0);
    const minutes = String(Math.floor(safe / 60)).padStart(2, '0');
    const seconds = String(safe % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  return (
    <section
      className="countdown-container"
      style={{ color: countdown <= 60 ? 'red' : '#f1f5f9' }}
    >
      <p id="timer-label">{current}</p>
      <p id="time-left">{formatCountdown(countdown)}</p>
    </section>
  );
};
export default Countdown;
