import React from "react";
import { useState,useEffect,useRef } from "react";

const Carousel = ({
  images=[],
  isLoading=false,
  imgPerSlide=1,
  imagesLimit=images.length-1,
  customPrevButton,
  customNextButton,
}) => {
  
    const [currentIndex,setCurrentIndex] = useState(0);
    const [imgWidth,setImgWidth] = useState(0);
    console.log(currentIndex);
    const imgRef = useRef(null);

    useEffect(()=>{
        if(images.length>0){
            setCurrentIndex(0);
        }
    },[images])

    const goToPrev=()=>{
        setCurrentIndex(prevIndex=>{
            return prevIndex-1%images.length;
        })
    }

    const goToNext=()=>{
         setCurrentIndex(prevIndex=>prevIndex+1%images.length)
    }

    console.log(imgRef?.current?.offsetWidth);

  return (
    isLoading?<div>Loading...</div>:
    <div className="carousel" style={{width:imgPerSlide*imgWidth}}>
        <div className="image-container" >
            {images.slice(0,imagesLimit>images.length?images.length:imagesLimit).map((img)=>{
                return(
                    
                        <img 
                        onLoad={()=>setImgWidth(imgRef?.current?.offsetWidth)}
                        ref={imgRef}
                        key={img.id}
                        src={img.download_url} 
                        alt={img.title} 
                        className="image"
                        
                        />
                        
                );
            })}
            <div>
                <button className="btn prev" onClick={goToPrev}>Prev</button>
                <button className="btn next" onClick={goToNext}>Next</button>
            </div>
        </div>
    </div>
  );
};

export default Carousel;
