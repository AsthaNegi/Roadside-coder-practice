import { createContext, useContext, useState } from "react";

const NameContext = createContext();

const ThemeContext = createContext();

const UseContext1 = () => {
  const [theme, setTheme] = useState("light");

  const [user, setUser] = useState({ name: "Astha Negi", age: 25 });

  const changeName = (name) => {
    setUser({
      ...user,
      name: [name],
    });
  };

  const changeTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <>
      <ThemeContext.Provider value={{ theme, changeTheme }}>
        <NameContext.Provider value={{ user, changeName }}>
          <GrandParent name="astha" />
        </NameContext.Provider>
      </ThemeContext.Provider>
    </>
  );
};

export default UseContext1;

const GrandParent = ({ name }) => {
  return (
    <>
      GrandParent <br />
      <Parent name={name} />
    </>
  );
};

const Parent = ({ name }) => {
  const { user, changeName } = useContext(NameContext);
  const { theme, changeTheme } = useContext(ThemeContext);
  return (
    <>
      Parent <br />
      <p>Context Name: {user.name}</p>
      <p>Theme : {theme}</p>
      <button onClick={changeTheme}>Change Theme</button>
      <Child name={name} />
    </>
  );
};

const Child = ({ name }) => {
  return (
    <>
      Child <br />
      <GrandChild name={name} />
    </>
  );
};

const GrandChild = ({ name }) => {
  const { user, changeName } = useContext(NameContext);

  return (
    <>
      GrandChild
      <p>Name:{name}</p>
      <p>Context Name:{user.name}</p>
      <input
        type="text"
        value={user.name}
        onChange={(e) => changeName(e.target.value)}
      />
    </>
  );
};

// /* eslint-disable react/prop-types */
// import {createContext, useContext, useState} from "react";

// const ThemeContext = createContext("light");
// const UserContext = createContext(null);

// const UseContextHook = () => {
//   const [theme, setTheme] = useState("dark");

//   const changeTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

//   return (
//     <ThemeContext.Provider value={{theme, changeTheme}}>
//       <GrandparentComponent data="light"/>
//     </ThemeContext.Provider>
//   );
// };

// // Prop Drilling
// // GrandparentComponent
// const GrandparentComponent = ({data}) => {
//   return <ParentComponent data={data} />;
// };

// // ParentComponent
// const ParentComponent = ({data}) => {
//   return <ChildComponent data={data} />;
// };

// // ChildComponent
// const ChildComponent = ({data}) => {
//   return <GrandchildComponent data={data} />;
// };

// // GrandchildComponent
// const GrandchildComponent = ({data}) => {
//   const {theme, changeTheme} = useContext(ThemeContext);
//   const {isLoggedin} = useContext(UserContext);

//   return (
//     <div>
//       <p>Data : {data}</p>
//       {/* <p>value from context : {theme}</p>
//       <button onClick={changeTheme}>Change Theme</button>
//       <p>{isLoggedin ? "User is Loggen in" : "User is not logged in"}</p> */}
//     </div>
//   );
// };

// export default UseContextHook;
