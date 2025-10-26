import {useReducer} from "react";

const UseReducerHook1 = () =>{
   
    const countReducer = (state,action) =>{
        switch(action.type){
            case "INCREMENT":
                return {
                    ...state,
                    count:state.count+1
                }
            case "DECREMENT":
                return {
                    ...state,
                    count:state.count-1
                }
            default :
            return state;
        }

    }
    
    const initialState = {
        count:0
    }

    const [state,dispatch] =useReducer(countReducer,initialState);



    return (
        <>
            <h3>UseReducer Hook</h3>
            <p>Count :{state.count}</p>
            <button onClick={()=>dispatch({type:"INCREMENT"})}>Incremennt</button>
            <button onClick={()=>dispatch({type:"DECREMENT"})}>Decrement</button>

        </>
    );
}

export default UseReducerHook1;