import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faRefresh } from '@fortawesome/free-solid-svg-icons';

const CountdownButtons = () => {
  return (
    <div className="countdown-btns">
      <div id="start_stop">
        <FontAwesomeIcon icon={faPlay} />
        <FontAwesomeIcon icon={faPause} className="pause" />
      </div>
      <FontAwesomeIcon id="reset" icon={faRefresh} />
    </div>
  );
};
export default CountdownButtons;
