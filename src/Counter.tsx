import React, { useReducer } from 'react'
const initialState={
    count:0
}
type counterStateType={
    count:number
}
const INCREMENT='INCREMENT';
const INCREMENTBYVALUE='INCREMENTBYVALUE';
const DECREMENT='DECREMENT';
const RESET='RESET';

type IncrementActionType ={type: typeof INCREMENT}
type IncrementByValueActionType ={type: typeof INCREMENTBYVALUE ,
    payload:number
}
type decrementActionType ={type: typeof DECREMENT}
type resetActionType ={type: typeof RESET}
type CounterActionType= IncrementActionType
|decrementActionType
|IncrementByValueActionType
|resetActionType;
const reducer =(state : counterStateType, action:CounterActionType)=>{
    switch (action.type) {
        case INCREMENT:
            return {...state,
                count:state.count+1}
        case INCREMENTBYVALUE:
            return {...state,
                count:state.count + action.payload};
        case RESET:
            return {count:0}
        case DECREMENT:
            return {...state,count:state.count-1}
        default:
            throw new Error();
            // new Error();
    }
}
const Counter = () => {
    const [state, dispatch]=useReducer(reducer, initialState )
  return (
    <div>
        <h1>Count: {state.count}</h1>
        <button onClick={()=> {dispatch({type:INCREMENT})}}>Increment</button>
        <button onClick={()=> {dispatch({type:INCREMENTBYVALUE,
            payload:5
        })}}>
            IncrementByValue</button>
        <button onClick={()=> {dispatch({type:RESET})}}>Reset</button>
        <button onClick={()=> {dispatch({type:DECREMENT})}}>Decrement</button>
    </div>
  )
}

export default Counter

// https://www.youtube.com/watch?v=Tu7wnSzQifA&list=PLgH5QX0i9K3rGtitufynBKMy5gAFpa1y8&index=101