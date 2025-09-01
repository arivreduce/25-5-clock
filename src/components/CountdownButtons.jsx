import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faRefresh } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { toggleCountdown, tick, reset } from '../store/countdownSlice';
import { useRef, useEffect } from 'react';

const CountdownButtons = () => {
  const dispatch = useDispatch();
  const isPlaying = useSelector((state) => state.countdown.isPlaying);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        dispatch(tick());
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, dispatch]);

  const handleReset = () => {
    clearInterval(intervalRef.current); // stop right away
    intervalRef.current = null;
    dispatch(reset());
  };

  return (
    <div className="countdown-btns">
      <div id="start_stop" onClick={() => dispatch(toggleCountdown())}>
        <FontAwesomeIcon icon={faPlay} />
        <FontAwesomeIcon icon={faPause} className="pause" />
      </div>
      <FontAwesomeIcon id="reset" icon={faRefresh} onClick={handleReset} />
    </div>
  );
};
export default CountdownButtons;
