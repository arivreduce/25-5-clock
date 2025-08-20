import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faRefresh } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { toggleCountdown, tick, reset } from '../store/countdownSlice';
import { useEffect } from 'react';

const CountdownButtons = () => {
  const dispatch = useDispatch();
  const isPlaying = useSelector((state) => state.countdown.isPlaying);

  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        dispatch(tick());
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, dispatch]);

  return (
    <div className="countdown-btns">
      <div id="start_stop" onClick={() => dispatch(toggleCountdown())}>
        <FontAwesomeIcon icon={faPlay} />
        <FontAwesomeIcon icon={faPause} className="pause" />
      </div>
      <FontAwesomeIcon
        id="reset"
        icon={faRefresh}
        onClick={() => dispatch(reset())}
      />
    </div>
  );
};
export default CountdownButtons;
