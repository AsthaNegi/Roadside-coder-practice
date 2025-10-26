import { useState } from "react";

const UseStateHook=()=>{

    const [count,setCount]=useState(0);
    const [value,setValue] = useState("");
    const [formData,setFormData] = useState({firstName:"",lastName:"",email:""});
   
    // function handleIncrement(){
    //   setCount(count+1);  
    //   setCount(count+1);
    //   setCount(count+1);
    // }// This increments only by 1 

    function handleIncrement(){
      setCount((prev)=>prev+1);  
      setCount((prev)=>prev+1);
      setCount((prev)=>prev+1);
    }// This increments by 3 

    const handleInputChange=(e)=>{
    const {name,value}= e.target;
     console.log(name,value);

     setFormData({...formData,[name]:value});
     console.log("Form Data:",formData);

    }


    return(
        <>
            <h5>Usestate what is it</h5>
            <p>Count:{count}</p>
            <button onClick={()=>setCount((prev)=>prev+1)}>Increment</button>
            {/* <button onClick={()=>setCount(count+1)}>Increment</button> */}

            <h5>2:What's teh output and how to fix it</h5>
            <button onClick={handleIncrement}>Incremennt by 3</button>

            <h5>3: What is 2 way data binding ?</h5>
            <p>Input Value :{value}</p>
            <input type="text" value={value} onChange={(e)=>setValue(e.target.value)}/>

            <h5>
                 4: Build form containing first name , last name and email but using only one state
            </h5>

            <form onSubmit={(e)=>{e.preventDefault()}}>
               
                <input type="text" name="firstName"  placeholder="Enter First name" onChange={handleInputChange} />
                
                <input type="text" name="lastName" placeholder="Enter Last name" onChange={handleInputChange} />
                
                <input type="email" name="email" placeholder="Enter email" onChange={handleInputChange} />
                <button type="submit">Submit</button>
            </form>

        </>

    );
}

export default UseStateHook;