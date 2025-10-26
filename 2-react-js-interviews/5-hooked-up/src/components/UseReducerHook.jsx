import {useReducer} from "react";

const UseReducerHook = () => {

 const countReducer = (state,action)=>{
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
      count:0 ,
   }

const [state,dispatch] = useReducer(countReducer,initialState);  


  return (
    <div>
           <h5>1: What is useReducer hook</h5>
           <p>{state.count}</p>
           <button onClick={()=>dispatch({type:"INCREMENT"})}>Increment</button>
           <button onClick={()=>dispatch({type:"DECREMENT"})}>Decrement</button>

           <h5>2 : When should we use useReducer instaed of useState</h5>

           <h5>3: Give example of useReducer for shopping cart state </h5>
            <ShoppingCart/>

    </div>
  )
}


const cartReducer = (state,action) =>{
      switch(action.type){
         case "ADD_ITEM":
            return {...state,
                cart:[...state.cart,action.payload]
            }
         case "REMOVE_ITEM":
            return {
                ...state,
                cart:state.cart.filter((item)=>item.id!=action.payload.id)
            }
        case "CLEAR_CART": 
        return{
            ...state,
            cart:[]
        }
        default :
           return state
      }
 }
    

const products =[{id:1,name:"Apple"},{id:2,name:"Orange"},{id:3,name:"Grapes"}]; 


const ShoppingCart = () =>{

    const initialState ={
      cart:[]
    }

    const [state,dispatch] =useReducer(cartReducer,initialState);

    return(
        <div>
            <ul>
                <p>Cart Items :</p>
               {
                state.cart.map((item)=>{
                    return(
                        <li key={item.id}>
                          {item.name} 
                          <button onClick={()=>dispatch({type:"REMOVE_ITEM",payload:item})}>Remove from Cart</button>
                        </li>
                    )
                })
               }
            </ul>
            <p>PRODUCTS :</p>
             <div>
                {
                    products.map((item)=>{
                       return(
                        <div key={item.id}>
                            {item.name}
                            <button onClick={()=>dispatch({type:"ADD_ITEM",payload:item})}>Add Item</button>
                        </div>
                       )
                    })
                }
             </div>
             <button onClick={()=>dispatch({type:"CLEAR_CART"})}>Clear Cart</button>
        </div>
    );
}

export default UseReducerHook
