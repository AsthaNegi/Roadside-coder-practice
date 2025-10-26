import React from 'react';

import useWindowSize from '../hooks/useWindowSize';


const WindowSize = () => {
  const {width,height} =useWindowSize();
  return (
    <div>
        <p>Window Height:{height}</p>
        <p>Window Width:{width}</p>
    </div>
  )
}

export default WindowSize
