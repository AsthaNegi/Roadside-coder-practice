import React from 'react'
import {useState,useParams} from "react-router-dom";

const PostComments = () => {
 
const  url ="https://jsonplaceholder.typicode.com/posts";
 const [post,setPost] =useState(null);
 const [loading,setLoading] = useState(false);
 const [comments,setComments] = useState([]);

  const {postId} = useParams();


  const fetchData=()=>{
    setLoading(true);
    
    try{ 
        axios.get();
    }catch(error){

    }
    

  return (
    <div>
       Post comments 
    </div>
  )
}

export default PostComments
