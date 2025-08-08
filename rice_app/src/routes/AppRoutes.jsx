import React from 'react'
import { Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom'// to apply routing functanolity
import { Suspense } from 'react' //fallback ui (Loading spiners etc....)
import { useAuth } from '../store/context/AuthContext'
import PrivateRoutes from './PrivateRoutes'
// import Login from '../pages/auth/Login'
import Navbar from '../components/common/Navbar'


let Home = React.lazy(() => import("../pages/users/Home"))
let About = React.lazy(() => import("../pages/users/About"))
let Blog = React.lazy(() => import("../pages/users/Blog"))
let Contact = React.lazy(() => import("../pages/users/Contact"))
let Profile = React.lazy(() => import("../components/common/Profile"))
let Shop = React.lazy(() => import("../pages/users/Shop"))
let AdminLayout = React.lazy(() => import("../layouts/admin/AdminLayout"))
let VanderDashboard = React.lazy(() => import("../layouts/vendor/VendorDashboard"))
let Cart = React.lazy(() => import("../components/common/Cart"))
let Footer = React.lazy(() => import("../components/common/Footer"))
// let Navbar = React.lazy(() => import("../components/common/Navbar"))
let Orders = React.lazy(() => import("../components/common/Orders"))
let PageLoader = React.lazy(() => import("../components/common/PageLoader"))
let PageNotFound = React.lazy(() => import("../components/common/PageNotFound"))
let Unauthorized = React.lazy(() => import("../components/common/Unauthorized"))
let TermsAndConditions = React.lazy(() => import("../pages/users/TermsAndConditions"))
let PrivacyAndPolicy = React.lazy(() => import("../pages/users/PrivacyPolicy"))

let AuthPage = React.lazy(() => import("../pages/auth/Login"))


const Approutes = () => {

  // access the context of user like authnticated and role
  let { isAuthenticated, role } = useAuth()
  // uselocation hook to acces the current url path
  let location = useLocation()
  // console.log(url);

  let hideNavbar = ['/auth' ,"/admin"]
  let shouldHideNav = hideNavbar.includes(location.pathname) // retuns the true or false values


  return (
    <>
      {!shouldHideNav && <Navbar />}
      <Suspense fallback={<div class="spinner-border" ><span class="visually-hidden">Loading...</span></div>}>
        <Routes>
          {/* public routes  */}
          <Route path='/' element={<Navigate to={'/shop'} replace />} />
          <Route path='/home' element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/about' element={<About />} />
          <Route path='/terms' element={<TermsAndConditions />} />
          <Route path='/privacy' element={<PrivacyAndPolicy />} />
          <Route path='/profile' element={<Profile />} />


          {/* auth routes (Roll Based access)  */}
          {/* after authentication path will be like localhost:5174/admin localhost:5274/vendor  */}
          <Route path='/auth' element={isAuthenticated ? (`/${role == "vendor" ? "vendor" : role == "admin" ? "admin" : "shop"}`) : (<AuthPage />)}>

          </Route>
          {/* protected routes (denied access to pages all users before login)  */}
          <Route element={<PrivateRoutes allowedUser={["public", "admin", "vendor"]} />}>
            <Route path='/cart' element={<Cart />} />
          </Route>
          {/* Admin Routes  */}
          <Route element={<PrivateRoutes allowedUser={["admin"]} />}>
            <Route path='/admin' element={<AdminLayout />} />
          </Route>
          {/* Vendor Routes  */}
          <Route element={<PrivateRoutes allowedUser={["vendor"]} />}>
            <Route path='/vendor' element={<VanderDashboard />} />
          </Route>
          {/* Falback Routes  */}
          <Route path='*' element={<PageNotFound />} />
          <Route path='/unauthorized' element={<Unauthorized />} />

        </Routes>
      </Suspense>
    </>
  )
}

export default Approutes
