
function App(){
    return(       
     <>
          <Card>
              Card 1
          </Card>
          <Card>
              Card 2
              Cardssss
          </Card>

         <h5>Higher order components</h5>
         {/* functions that takes a component and returns a new enhanced component
         -Used for code reuse , logic sharing and adding additinal functionalities to components */}
         <FeatureWithAuth/>
         <FeatureWithAuthFn/>

         <h5>Pure Compoents</h5>
         {/* Optimize the rendering performance of components by reducing unnecessary re-renders  */}
         <Counter/>

         <h5>What are Controlled component</h5>
         {/* Value of input field is controlled by react through state  */}

         <ControlledInput/>

         <h5>What are uncontrolled components</h5>
         {/* -Input field maintains it's own state using DOM 
         -React doesn't control the value , but it can still interact with the input using refs  */}
         <UnControlledInput/>

     </>  
    );
}


const ControlledInput = () =>{
    const [value,setValue]= React.useState("");

    function handleChange(e){
        setValue(e.target.value);
    }

    return(
        <React.Fragment>
             <input type="text" value={value} onChange={handleChange}/>
             <p>Value:{value}</p>
        </React.Fragment>
    );
}

const UnControlledInput =()=>{
   
   const inputRef=React.useRef(null);
   function handleClick(){
    console.log(inputRef?.current?.value);
   }

   return(
    <>
       <input type="text" ref={inputRef}/>
       <p onClick={handleClick}>Get Value</p>
    </>
   );
}


class ParentComponent extends React.Component{
    // constructor(props){
    //     super(props)
    // }
    render(){
        return(
            <>
              <ChildComponentFn name="Asth Negi" age={25}/>
            </>
        );
    }
}

function ChildComponentFn(props){
    return(
        <>
            <p>Name:{props.name}</p>   
            <p>Age:{props.age}</p>          
        </>
    );
}

class ChildComponent extends React.Component{
    constructor(props){
        super(props)
    }
    render(){
        return(
         <>  
            <p>Name:{this.props.name}</p>   
            <p>Age:{this.props.age}</p>
          </>

        )
    }
}


// Question : 4
const PhotoGallery=()=>{

    const [photos,setPhotos]= React.useState([]);

    React.useEffect(()=>{
        fetch("https://picsum.photos/v2/list")
        .then((res)=>res.json())
        .then((data)=>{
             console.log("Fetched data:", data);
             setPhotos(data);
        })
        .catch((err)=>console.log("Error is photos api:",err))
        // return ()=>{

        // }
    },[]);

    React.useEffect(()=>{
        console.log("State updated:",photos);
    },[photos]);

    return(
    <>
       <h4>Photo Gallery </h4>
       <div>
           {photos.slice(0,20).map((photo)=>{
            return(
                 <img key ={photo.id} src={photo.download_url} alt={photo.author} width={200} height={200} />
            );
            })}
       </div>
    </>);
}


// Question 5 

const DataListFn=()=>{
    const [data,setData]=React.useState([]);
    const [isLoading,setIsLoading]= React.useState(true);
    const [error,setError]= React.useState(null);

    React.useEffect(()=>{

        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>{
            setData(data);
            setIsLoading(false);
        })
        .catch((error)=>{
            setError("error fetching data list");
            setIsLoading(false);
            console.log("Error fetching data:",error);
        })

    },[]);

    if(isLoading){
            return <div>Loading...</div>
    }

    if(error){
            return <div>{error}</div>
    }

        return(
            <div>
                <h3>Data List</h3>
                <ul style={{backgroundColor:"yellow"}}>
                    {
                        data.splice(0,5).map((user)=>{
                            return(
                                <li key={user.id}>{user?.name} - {user?.email}</li>
                            );
                        })

                    }
                </ul>
            </div>
        );
}

class DataList extends React.Component{
    constructor(props){
       super(props)
       this.state={
        data:[],
        isLoading:true,
        error:null
       }
    }

    componentDidMount(){
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>{
            this.setState({data,isLoading:false})
        })
        .catch((error)=>{
            this.setState({error:"error fetching data",isLoading:false})
            console.log("Error fetching data:",error);
        })
    }

    render(){
          const {data,isLoading,error}=this.state;

          if(isLoading){
            return <div>Loading...</div>
          }

          if(error){
            return <div>{error}</div>
          }

        return(
            <div>
                <h3>Data List</h3>
                <ul style={{backgroundColor:"blue"}}>
                    {
                        data.splice(0,5).map((user)=>{
                            return(
                                <li key={user.id}>{user?.name} - {user?.email}</li>
                            );
                        })

                    }
                </ul>
            </div>
        )
    }
}


// Question 3 : 
// class Counter extends React.Component{

//     constructor(props){
//        super(props)

//        this.state={
//         count:0,
//         count1:0
//        }
//     }

//     incrementCounter=()=>{
//         this.setState({count:this.state.count+1})
//     }

//     incrementCounter1=()=>{
//         this.setState({count1:this.state.count1+1});
//     }

//     componentDidMount(){
//         console.log("Component did mount");
//     }

//     componentDidUpdate(prevProps,prevState){
//         if(prevState.count1 !== this.state.count1){
//             console.log("component update");
//         }
//     }

//     componentWillUnmount(){
//         // clean up work 
//         console.log("component unmount");
//     }

//     render(){
//         return(
//             <div>
//                 <p>Counter : {this.state.count}</p>
//                 <p>Counter 1:{this.state.count1}</p>
//                 <button onClick={this.incrementCounter}>Increase</button>
//                 <button onClick={this.incrementCounter1}>Increase 1</button>
//             </div>
//         )
//     }

// }

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>);


// Question 1: Explain class based components in React 
// -- Lifecycle methods gets executed at different points of the lifecycle of the component 

// Question 2 : Explain constructor and super keywords 

// Qustion : 3 : explain component lifecycle methods by adding them to counter app 

// Question 4 : What are functional based components and hooks 

// Question 5 : convert class based component to function based component 

// Question 6 : explain state vs props in both class and functional components 

// Question 7 : What is children props 

const Card= (props)=>{
    return(
        <>
             <p>this is card</p>
             {props.children}

        </>
    );
}

// Question : 8 : Types of components 
// 1 : Smart /Stateful/Container component 
// 2 : Dumb/Stateless/Presentational Components 
// 3 : Higher order components (HOC)


const withLogin = (WrappedComponent)=>{
  return class extends React.Component{
    login(){
     //login logic
     console.log("Login Successful");
    }
    logout(){
        //logout logic
        console.log("Logout Successful");
    }
    render(){
        return <WrappedComponent login={this.login} logout={this.logout}/>
    }
  }
}

class FeatureComponent extends React.Component{
    render(){
        return(
            <div>
                <button onClick={()=>this.props.login()}>Login</button>
                <button onClick={()=>this.props.logout()}>Logout</button>
            </div>
        );
    }
}

const FeatureWithAuth = withLogin(FeatureComponent);

// HOC using functional component

const withLoginFn = (WrappedComponent)=>{

     function login(){
            console.log("Login");
        }

        function logout(){
            console.log("Logout");
        }

    return (props)=>{
       

        return <WrappedComponent {...props} login={login} logout={logout}/>
    };

};

const FeatureComponentFn =({login,logout})=>{
    return(
        <div>
            <button onClick={()=>login()}>Login</button>
            <button onClick={()=>logout()}>Logout</button>
        </div>
    );
}

const FeatureWithAuthFn =withLoginFn(FeatureComponentFn);


// PUre Components 

// class based Pure Component
// Whenever the state is parent component changes , the Child component is re-rendered again and again 

const Counter = () =>{
    const [count,setCount]= React.useState(0);

    const incrementCount = () =>{
        setCount((prevCount)=>prevCount+1);
    }

    return(
        <div>
            <p>Count:{count}</p>
            <button onClick={incrementCount}>Increment</button>
            <MemoizedComponent/>
            <MemoizedComponentFn/>
        </div>
    );
}; 

// class MemoizedComponent extends React.Component{
//     render(){
//         console.log("Class component rerendered");
//         return <div>Pure Class component</div>
//     }
// }  This will re-render again and again

class MemoizedComponent extends React.PureComponent{
    render(){
        console.log("Class component rerendered");
        return <div> Pure Class Component</div>
    }
}  //This won't re-render 
// Will only re-render if teh prop provided to it changes 


// Pure component , functional based 

// const MemoizedComponentFn =()=>{
//     console.log("Fn Component rerender");
//     return <div>Pure Fn Component</div>
// }// This will re-render whenever the parent component re-renders 

const MemoizedComponentFn = React.memo(()=>{
    console.log("Pure Fn rerender");
    return <div>Pure Fn Component</div>
});
