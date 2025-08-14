import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faRefresh } from '@fortawesome/free-solid-svg-icons';
import { useDispatch } from 'react-redux';
import { startCountdown } from '../store/countdownSlice';

const CountdownButtons = () => {
  const dispatch = useDispatch();
  return (
    <div className="countdown-btns">
      <div id="start_stop" onClick={() => dispatch(startCountdown())}>
        <FontAwesomeIcon icon={faPlay} />
        <FontAwesomeIcon icon={faPause} className="pause" />
      </div>
      <FontAwesomeIcon id="reset" icon={faRefresh} />
    </div>
  );
};
export default CountdownButtons;
