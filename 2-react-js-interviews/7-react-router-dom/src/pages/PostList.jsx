import { useEffect,useState } from 'react';
import axios from "axios";
import React from 'react';
import PostCard from "../components/PostCard";
import {useLoaderData} from "react-router-dom";

const  url ="https://jsonplaceholder.typicode.com/posts";
const PostList = () => {
  const {data:posts} =useLoaderData();
  // const  url ="https://jsonplaceholder.typicode.com/posts";

  // const [posts,setPosts]= useState([]);
  // const [error,setError]=useState(null);
  // const [loading,setLoading]= useState(false);

  useEffect(()=>{

    // async function fetchPosts(){
    //     setLoading(true);
    //     try{
    //         const response = await axios(url);
    //         setPosts(response.data);
    //     }
    //     catch(error){
    //         setError(error);
    //         console.log("Api fetch failed:",error);
    //     }
    //     finally{
    //         setLoading(false)
    //     }
    // }
    // fetchPosts() 
  },[]);


  return (
    <div>
         {
            posts.slice(0,10).map((post)=>(
                <div key={post.id}>
                <PostCard  post={post}/>
                </div>
                ))
         }
    </div>
  )
}

export async function postLoader(){
  const response = await axios.get(url);
  return response;
}

export default PostList;
