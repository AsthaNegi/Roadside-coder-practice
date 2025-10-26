import React,{useRef} from 'react'

const useCustomEffect = (cb,deps) => {
  
    const isFirstRender = useRef(true);
    const prevDeps = useRef([]);

    // first render case
    if(isFirstRender.current){
        isFirstRender.current=false;
        const cleanup = cb();
        return ()=>{
            if(cleanup && typeof cleanup === "function"){
                cleanup();
            }
        }
    }

    // no dependency array or when depency changes 

    const depsChanged = deps?(JSON.stringify(deps)!==JSON.stringify(prevDeps.current)):true;

    if(depsChanged){
        const cleanup = cb();
        if(cleanup && typeof cleanup === "function" && deps){
            cleanup();
        }
    }
    
    //cleanup 

    prevDeps.current=deps||[];
}

export default useCustomEffect
