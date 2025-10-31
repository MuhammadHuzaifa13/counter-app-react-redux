import './App.css';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement  } from './redux/counterSlice';

function App() {
  const counter = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className='App'>
      <div className='counter'>
        <button onClick={() => dispatch(decrement())} id='decrease'>-</button>
        <div className='count'>{counter}</div> 
        <button onClick={() => dispatch(increment())} id='increase'>+</button>
      </div>
    </div>
  );
}

export default App;
