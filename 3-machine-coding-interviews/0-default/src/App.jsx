import { useState,useEffect } from 'react'
import Carousel from './components/Carousel';
import { imgLimit,imgUrl } from './constants/constants';


import './App.css'


function App() {

  const [images,setImgages] = useState([]);
  const [loading,setLoading]=useState(false);
  const [error,setError] = useState(null);


  const fetchImages = async(imgLimit)=>{
    setLoading(true);
    try{
        const response=await fetch(`${imgUrl}?limit=${imgLimit}`);
        const data = await response.json()
        setImgages(data);
    }
    catch(error){
            console.log("Error fetching images :",error);
            setError(error);
    }
    finally{
      setLoading(false);
    }
  }

  useEffect(()=>{
    fetchImages(imgLimit)
  },[]);

  return (
    <>
      <div className="carousel-container">
         <Carousel 
        images={images} 
        isLoading={loading}
        // imgPerSlide={}
        // imageLimit={} 
        // customPrevButton={}
        // customNextButton={} 

        />

      </div>
       
    </>
  )
}

export default App
