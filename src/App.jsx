import React from 'react';
import { AuthProvider } from './Pages/AuthProvider';
import {Header,Footer} from './Components';
import { AllRoutes } from './Routes/AllRoutes';

export const App = () => {
  return (
    <div className='min-h-screen  flex flex-col justify-between bg-orange-50  '>
      <AuthProvider>
      <Header/>
      <AllRoutes/>
      <Footer/>
      </AuthProvider>
    </div>
  )
}
