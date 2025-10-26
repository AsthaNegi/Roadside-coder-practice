import React,{useState,useEffect} from 'react'

const useFetch = (url,options={METHOD:"GET"}) => {
    const [data,setData] = useState(null);
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);

    useEffect(()=>{
      const fetchData= async()=>{
        if(!data)setLoading(true);// This caused flickering because we updated setLoadin(true) without checking the condition, 
        //when React re-runs the effect (due to Strict Mode or new object reference),
       // data already has a value — so it skips resetting loading, and you never see that extra “loading” frame.
        try{
            const response = await fetch(url,{...options});
            if(!response.ok) throw new Error("response not ok")            
            const result = await response.json();
            setData(result);
        }
        catch(error){
           setError(error);
        }
        finally{
             setLoading(false);
        }
    }

    if(url) fetchData();

    },[url,options]);

    return {data,loading,error};
}

export default useFetch;







// OUR OWN 

// import React,{useState,useEffect} from 'react'

// const useFetch = (url) => {
//     const [fetchData,setFetchData]= useState({data:null,loading:true,error:null});

//     useEffect(()=>{
//        const fetchData = async()=>{
//             try{ 
//                   const response =  await fetch(url);
//                   if(!response.ok) throw new Error("Response not OK");
//                   const fetchedData = await response.json();
//                   setFetchData({data:fetchedData,loading:false,error:null});
//             }
//             catch(error){
//                console.log("Error fetching api:",error);
//                setFetchData({data:null,loading:false,error:error});
//             }
//        } 

//        fetchData();
//     },[url]);
 
//    return fetchData;
// }

// export default useFetch;






///----WROONG BEACUSE OF STALE STATE -------

// import React,{useState,useEffect} from 'react'

// const useFetch = (url) => {
//     const [fetchData,setFetchData]= useState({data:null,loading:true,error:null});

//     useEffect(()=>{
//        const fetchData = async()=>{
//             try{ 
//                   const response =  await fetch(url);
//                   if(!response.ok) throw new Error("Response not OK");
//                   const fetchedData = await response.json();
//                   setFetchData({...fetchData,loading:false});
//                   setFetchData({...fetchData,data:fetchedData});
//             }
//             catch(error){
//                console.log("Error fetching api:",error);
//                setFetchData({...fetchData,data:null,loading:false,error:error})
//             }
//        } 

//        fetchData();
//     },[url]);
 
//    return fetchData;
// }

// export default useFetch;






