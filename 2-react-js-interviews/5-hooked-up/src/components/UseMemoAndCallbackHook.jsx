import React,{useState,useMemo, useCallback} from 'react'

const UseMemoAndCallbackHook = () => {
 const [count,setCount] = useState(0);
 const [count1,setCount1] = useState(100);
 

//  function changeCount(){
//   console.log("Expensive calculation...");
//   return count*count;
//  } // this will rerender even if the count1 changes 

const squaredValue = ()=>{
  console.log("Expensive calculation...",count1);
  return count*count;
}

const squaredValueUseMemo = useMemo(squaredValue,[count]);
const squaredValueUseCallback = useCallback(squaredValue,[count]);


  return (
    <div>
        <h5>1 : What is useMemo Hook</h5>
        <p>useMemo:{squaredValueUseMemo}</p>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        <p>Count1: {count1}</p>
        <button onClick={()=>setCount1(count1+1)}>Increment</button>

        <h5>2: When should you use useMemo Hook </h5>

        <h5>3 : Difference between useMemo and useState</h5>

        <h5>4: what is useCallback() and difference between useMemo and useCallback</h5>
        <p>Usecallback : {squaredValueUseCallback()}</p>

        <h5>5 : what happens when you use useCallback with empty dependencies </h5>

        <h5>6 : when should you not use useMemo or useCallback hook </h5>
       {/*
          -- Event handlers , inlien functiosn 
          - excessive memory consumption 
          - garbage collection concerns 
       */}


    </div>
  )
}

export default UseMemoAndCallbackHook
