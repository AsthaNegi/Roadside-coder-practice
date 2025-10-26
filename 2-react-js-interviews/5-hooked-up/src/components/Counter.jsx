import React,{useState,useEffect} from 'react'

import useCustomEffect from '../hooks/useCustomEffect';

const Counter = () => {
  const [count ,setCount]=useState(0);  
  const [count1,setCount1] = useState(0);

  useCustomEffect(()=>{
    console.log("Effect triggered:",count);

    return ()=>{
        console.log("Cleanup triggered");
    }
  },[]);

  function increment(){
    setCount(count+1);
  }

  function decrement(){
    setCount(count-1);
  }

  console.log("Rerendered");

  return (
    <div>
         <p>count :{count}</p>
         <button onClick={increment}>Increment</button>
         <button onClick={decrement}>Decrement</button>
         
    </div>
  )
}

export default Counter
