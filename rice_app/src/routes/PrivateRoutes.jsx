import React from 'react'
import { useNavigate,Navigate, useLocation ,Outlet } from 'react-router-dom';
import { useAuth } from '../store/context/AuthContext';

const PrivateRoutes = ({allowedUser}) => {
  console.log("alloweduser", allowedUser);
  let {isAuthenticated , role , loading}=useAuth() //accessing the data of user from centerlized 

  // accessing current url to redirect the user to different pages 
  let location=useLocation()

  // making app wait untill auth checks are done
  if(loading) return null

  //  if not logged in redirect
  if (!isAuthenticated){
  return <Navigate to={'/auth'} state={{from:location}} replace/>

}

// role  verification
if(allowedUser&&!allowedUser.includes(role)){
  return<Navigate to='/unauthorized' replace/>
}
return <Outlet/>
}

export default PrivateRoutes
