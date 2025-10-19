import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import {useSelector} from 'react-redux'
import { selectAuth } from '../app/features/authSlice'
import Loader from '../components/Loader'
import Login from './Login'

const Layout = () => {

  const {user, loading} = useSelector(selectAuth)

  if(loading){
    return <Loader/>
  }

  return (
    <div>
      {
        user ? (
          <div className='min-h-screen bg-gray-50'>
              <Navbar />
              <Outlet />
          </div>
        ) : (
          <Login />
        )
      }
    </div>
  )
}

export default Layout