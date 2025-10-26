import { useState } from "react";


const useCounter = ({initialCount=0,step=1}) =>{
  const [count,setCount] = useState(initialCount);

  function incrementCount(){
    setCount(count+step);
  }
  
  function decrementCount(){
    setCount(count-step);
  }

  function resetCount(){
    setCount(initialCount);
  }


  return{
    count,
    incrementCount,
    decrementCount,
    resetCount
  }

}

export default useCounter ;