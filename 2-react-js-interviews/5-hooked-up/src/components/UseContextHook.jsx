import React,{useContext,createContext,useState} from 'react'

const ThemeContext = createContext("light");
const UserContext = createContext(null);

const UseContextHook = () => {

  const [theme,setTheme]=useState("light");


  const changeTheme =()=>{
      setTheme(theme==="light"?"dark":"light");
  }  

  return (
   <ThemeContext.Provider value={{theme,changeTheme}}>
    <UserContext.Provider value={{isLoggedIn:false}}>
    <div>
        <h5>1:what is useContext in React </h5>
        <GrandparentComponent data="light"/>

         <h5>2:Create an app to change theme in React Js</h5>
         <h5>3: Can you have multiple context in single Component</h5>

    </div>
    </UserContext.Provider>
    </ThemeContext.Provider>
  )
}


const GrandparentComponent = ({data}) => {
  return <ParentComponent data={data} />;
};

// ParentComponent
const ParentComponent = ({data}) => {
  return <ChildComponent data={data} />;
};

// ChildComponent
const ChildComponent = ({data}) => {
  return <GrandchildComponent data={data} />;
};

// GrandchildComponent
const GrandchildComponent = ({data}) => {

  const {theme,changeTheme} = useContext(ThemeContext);
  const {isLoggedIn} =useContext(UserContext);
  return <>
     <p>{theme}</p>
     <button onClick={changeTheme}>Change Theme</button>
     <p>{isLoggedIn?"User logged IN":"User not logged In"}</p>
  </>;
};


export default UseContextHook;
