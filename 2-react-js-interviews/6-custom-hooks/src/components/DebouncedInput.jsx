import React from 'react'
import { useState,useEffect } from 'react'

import useDebounce from '../hooks/useDebounce';



const DebouncedInput = () => {
 const [inputText,setInputText]=useState("");
 const [counter,setCounter] = useState(0);

 const handleInputChange =(e)=>{
    setInputText(e.target.value);
 }

 const debouncedValue = useDebounce(inputText,2000,()=>{
   // callback 
 });

 useEffect(()=>{
    console.log("Debounced API ");
 },[debouncedValue]);

  return (
    <div>
       <p>Input text:{debouncedValue}</p>
       <input type="text" placholder="Type something..." value={inputText} 
       onChange={handleInputChange}/>
       <p>Count:{counter}</p>
       <button onClick={()=>setCounter(counter+1)}>Increment</button>
    </div>
  )
}

export default DebouncedInput;
