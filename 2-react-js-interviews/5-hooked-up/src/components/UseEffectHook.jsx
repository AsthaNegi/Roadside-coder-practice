import React,{useEffect,useState} from 'react'

const UseEffectHook = () => {

    const [users,setUsers]= useState([]);
    const [seconds,setSeconds] = useState(0);
 
  useEffect(()=>{
    // side effect logic here
    return ()=>{
        // cleanup function
    }
  },[
    // dependency array
  ]);

  useEffect(()=>{
    fetchUsers();
    // performance optimization since users eeds to be fetched only on first render
  },[]);

  useEffect(()=>{
    const interval =setInterval(()=>{
        setSeconds(prevCounter=>prevCounter+1);
    },1000);
    return ()=>{
        // clean up to avoid memory leaks
        clearInterval(interval);
        console.log("Interval cleared");
    }
  },[]);

  const fetchUsers=async()=>{
    const response=await fetch('https://dummyjson.com/users');
    const data =await response.json();
    console.log(data);
    setUsers(data.users);
  }

  return (
    <div>
      <h5>1:What is useEffect</h5>

      <h5>2:Why is dependency array used in useEffect</h5>
      We have 3 examples 

      <h5>3: example of useEffect for data fetching</h5>
      <p>{users[0]?.firstName}</p>

      <h5>4:Convert major lifecycle methods into useEffect</h5>

      <h5>5: How to perform cleanup in useEffect, explain</h5>
      {seconds}

      <h5>6 : Explain useLayoutEffect. and how it is different than useEffect</h5>
    </div>
  )
}

export default UseEffectHook;
