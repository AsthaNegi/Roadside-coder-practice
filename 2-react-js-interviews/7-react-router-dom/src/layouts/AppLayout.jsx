import React from 'react'
import {Outlet,useNavigation} from "react-router-dom";
import Header from '../components/Header';

const AppLayout = () => {
  const navigation = useNavigation();

  const isLoading = navigation.state === "loading";

  return (
    <div>
         {/* Heading  */}
         <Header/>
         {/* Loading   */}
         {isLoading&& <div>Loading...</div>}
         {/* pages  */}
        <Outlet/>
    </div>
  )
}

export default AppLayout
