import { useSelector } from 'react-redux';

const Countdown = () => {
  const countdown = useSelector((state) => state.countdown.timeLeft);
  const formatCountdown = (cd) => {
    const minutes = String(Math.floor(cd / 60)).padStart(2, '0');
    const seconds = String(cd % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  return (
    <section className="countdown-container">
      <p id="timer-label">Session</p>
      <p id="time-left">{formatCountdown(countdown)}</p>
    </section>
  );
};
export default Countdown;
