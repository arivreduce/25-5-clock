import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleUp, faCircleDown } from '@fortawesome/free-solid-svg-icons';
import { lengthData } from '../utils/data';

const LengthOption = () => {
  return lengthData.map((length) => {
    const { label, prefix } = length;
    return (
      <div>
        <p id={`${prefix}-label`}>{label}</p>
        <div className="time-container">
          <FontAwesomeIcon id={`${prefix}-decrement`} icon={faCircleDown} />
          <span id={`${prefix}-length`}>5</span>
          <FontAwesomeIcon id={`${prefix}-increment`} icon={faCircleUp} />
        </div>
      </div>
    );
  });
};
export default LengthOption;
