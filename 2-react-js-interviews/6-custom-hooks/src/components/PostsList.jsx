import React from 'react'
import useFetch from '../hooks/useFetch';

const PostsList = () => {

    const url ="https://jsonplaceholder.typicode.com/posts";
  
    const {data,loading,error} = useFetch(url);

    if(loading) return <p> Loading ...</p>

    if(error) return <p>{error.message}</p>  

  return (
    <div>
         <h5>Posts List:</h5>
         {data&&(
            <ul>
            {data.slice(0,5).map((item)=>{
                return(
                    <li key={item.id}>{item.body}</li>
                );
            })}
            </ul>
         )}
    </div>
  )
}

export default PostsList
