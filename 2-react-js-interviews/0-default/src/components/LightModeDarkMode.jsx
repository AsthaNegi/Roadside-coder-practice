import "./styles.css";
import Home from "./components/Home.jsx"; 
import About from "./components/About.jsx";
import Blog from "./components/Blog.jsx";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"; 
import { useState, useContext, createContext } from "react"; 

const ThemeContext = createContext();

const Navigation = () => { 
const { theme, setTheme } = useContext(ThemeContext);
return (
<nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", }} >
<div> 
    <ul style={{ display: "flex", gap: "10px", listStyle: "none" }}> 
        <li> <Link to="/">Home</Link> </li>
         <li> <Link to="/about"> About</Link> </li>
          <li> <Link to="/blog">Blog</Link> </li>
    </ul>
</div> 
<div> 
    <button style={{ margin: "5px", padding: "3px", width: "80px", backgroundColor: theme === "light" ? "black" : "yellow", }} onClick={() => setTheme(theme === "light" ? "dark" : "light")} > {theme === "light" ? "🌙" : "🌞"} 
    </button> 
</div>
</nav> ); 
};

export default function App() { 
const [theme, setTheme] = useState("light"); 

return ( 
<ThemeContext.Provider value={{ theme, setTheme }}>
<BrowserRouter>
 <div className={`App ${theme}`}> 
    <Navigation /> 
 <Routes> 
    <Route path="/" element={<Home />} /> 
    <Route path="about" element={<About />} /> 
    <Route path="blog" element={<Blog />} /> 
 </Routes>
 </div>
</BrowserRouter> 
</ThemeContext.Provider> ) ;
}