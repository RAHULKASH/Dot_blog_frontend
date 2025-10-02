import React from 'react'
import {useState,useContext} from 'react';

import { AuthContext } from './AuthProvider';
import { HeroContainer,HighLight,Story,StatsSection } from '../Components';


export const Home = () => {

const {token,user,isOpen,setIsOpen}=useContext(AuthContext);

  return (
    <div className='min-h-screen bg-orange-50 flex flex-col items-center'>
      <HeroContainer/>
      <StatsSection/>
      <HighLight/>
      <Story/>
    </div>
  )
}
