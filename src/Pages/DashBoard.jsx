import React from 'react'
import { useContext } from 'react';
import { AuthContext } from './AuthProvider';


export const DashBoard = () => {

  const {token,user,isOpen,setIsOpen}=useContext(AuthContext);

  return (
    <div className='min-h-screen'>DashBoard</div>
  )
}
