import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleUp, faCircleDown } from '@fortawesome/free-solid-svg-icons';
import { lengthData } from '../utils/data';
import { useSelector, useDispatch } from 'react-redux';
import {
  incrementBreak,
  decrementBreak,
  incrementSession,
  decrementSession,
} from '../store/countdownSlice';

const LengthOption = () => {
  const dispatch = useDispatch();
  const breakLength = useSelector((state) => state.countdown.break);
  const sessionLength = useSelector((state) => state.countdown.session);
  const isPlaying = useSelector((state) => state.countdown.isPlaying);

  return lengthData.map((length, index) => {
    const { label, prefix } = length;
    return (
      <div key={index}>
        <p id={`${prefix}-label`}>{label}</p>
        <div className="time-container">
          <FontAwesomeIcon
            id={`${prefix}-decrement`}
            icon={faCircleDown}
            onClick={() => {
              if (isPlaying) return;
              if (prefix === 'break' && !isPlaying) {
                dispatch(decrementBreak());
              } else {
                dispatch(decrementSession());
              }
            }}
          />
          <span id={`${prefix}-length`}>
            {prefix === 'break' ? breakLength : sessionLength}
          </span>
          <FontAwesomeIcon
            id={`${prefix}-increment`}
            icon={faCircleUp}
            onClick={() => {
              if (isPlaying) return;
              if (prefix === 'break') {
                dispatch(incrementBreak());
              } else {
                dispatch(incrementSession());
              }
            }}
          />
        </div>
      </div>
    );
  });
};
export default LengthOption;
