import React from "react";
import "./Counter.css";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "../Redux/Reducer/Reducer";

function Counter() {
    const count = useSelector((state) => state.counter.value); //useSelector is an inbuilt hook from react-redux to get the state value from the store 
    const dispatch = useDispatch(); //useDispatch is an inbuilt hook from react-redux to dispatch actions to the store
  return (
    <div className="counter-container">
      <h2 className="counter-title">React js Redux Example (Counter App)</h2>
      <p className="counter-value">{count}</p>
      <div className="counter-buttons">
        <button className="counter-button" onClick={() => dispatch(increment())}>increment</button>
        <button className="counter-button" onClick={() => dispatch(decrement())}>decrement</button>
      </div>
    </div>
  );
}

export default Counter;
