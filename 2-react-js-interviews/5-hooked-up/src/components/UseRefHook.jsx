import { useRef,useState,useEffect } from "react"

const UseRefHook = () => {
  const ref = useRef(null);
  const [count,setCount] = useState(0);
  const inputRef = useRef(null);
  const inputRef1 = useRef(null);

  console.log("Component rerender");

  useEffect(()=>{
    inputRef1.current.focus()
  },[]);

  return (
    <div>
        <h3>UseRef Hook</h3>

        <h5>1: What is useRef in React</h5>
        {
            /*
             useRef is hook used to create mutable reference that persists across renders
             - It returns a mutable object with .current property            
            */
        }

        <p>Ref Value :{ref.current}</p>
        <button onClick={()=>ref.current+=1}>Increment Ref</button>

        <p>{count}</p>
        <button onClick={()=>setCount(count+1)}>Increment state</button>

        <h5>2: when would you use useRef?</h5>
        {/*
           - Access DOM elemnts or managing focus 
           - storing mutable values that persists without causing rerender
           - Cacheing values to avoid re-initializations on re-renders
        */}
          <input type="text" ref={inputRef} />
           <button onClick={()=>{
              inputRef.current.focus();
              inputRef.current.value=5;
           }}>Set Focus</button>
        
        <h5>3 : How do you access a DOM element using useRef</h5>
         <input type="text" ref={inputRef1} />

         <h5>4 : Difference between useState and useRef</h5>
    </div>
  )
}

export default UseRefHook
