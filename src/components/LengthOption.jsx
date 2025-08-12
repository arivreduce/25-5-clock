import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleUp, faCircleDown } from '@fortawesome/free-solid-svg-icons';

const LengthOption = () => {
  return (
    <div>
      <p>Break Length</p>
      <div className="time-container">
        <FontAwesomeIcon icon={faCircleUp} />
        <span>5</span>
        <FontAwesomeIcon icon={faCircleDown} />
      </div>
    </div>
  );
};
export default LengthOption;
