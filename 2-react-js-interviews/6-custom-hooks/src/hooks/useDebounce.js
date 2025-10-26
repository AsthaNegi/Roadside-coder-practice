import { useState, useEffect } from "react";

const useDebounce = (value, delay,callback=()=>{}) => {
  const [debouncedValue, setDebouncedValue] = useState(value); 

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    callback()  // debouced function 
    console.log("Debounce called");
    // clear previous values when timer or delay changes 
    return ()=> clearTimeout(timer)
  }, [value,delay]);

  return debouncedValue;
};

export default useDebounce;


// Notes : 

// If you remove this line:

// return () => clearTimeout(timer);


// Then:

// Each keystroke sets a new timer.

// So if you type 5 letters, 5 timers are running.

// After the delay, all 5 will execute setDebouncedValue, one after another.

// Result → multiple state updates, unnecessary