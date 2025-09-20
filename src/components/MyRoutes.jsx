import React from 'react'
import { Route,Routes } from 'react-router-dom'
import MyAppBar from './MyAppBar'
import Login from './Login'
import Cart from './Cart'
import Dishes from './Dishes'
import Home from './Home'
import Order from './Order'
import Profile from './Profile'
import Register from './Register'
import ProtectedRoute from './ProtectedRoute'
import OrderDetails from './OrderDetails'

const MyRoutes = () => {
  return (
    <>
    <Routes>
      <Route path='/'element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/cart' element={
        <ProtectedRoute>
           <Cart/>
        </ProtectedRoute>}/>

      <Route path='/dishes' element={<Dishes/>} />
      <Route path='/order' element={
        <ProtectedRoute>
           <Order/>
        </ProtectedRoute>} />
      <Route path='/dishes' element={<Dishes/>} />
      <Route path='/profile' element={
        <ProtectedRoute>
          <Profile/>
          </ProtectedRoute>
        } />
      <Route path='/register' element={<Register/>} />
      <Route path='/orderdetails'element={<OrderDetails/>} />
    </Routes>
    </>
  )
}

export default MyRoutes