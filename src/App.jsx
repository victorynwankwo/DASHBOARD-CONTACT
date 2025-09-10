import React from 'react'
   
import Login from './components/Contact-form/Login'
import SignUp from './components/Contact-form/SignUp'
import Dashboard2 from './components/Contact-form/Dashboard2'
import {HashRouter,Routes,Route,  } from 'react-router-dom'
import Home from './Page/Home'
import Layout from './Page/Layout'
import Membership from './Page/Membership'
export const App = () => {
  return (
     < HashRouter>
        < Routes>
         <Route path='/' element = { <Login/>}/>
         <Route path='/SignUp' element = { <SignUp/>}/>
         <Route path='/Dashboard2/:userName' element = { <Dashboard2/>}>
         <Route path='' element={<Home/>}/>
         <Route path='Layout' element={<Layout/>}/>
         <Route path='Membership' element={<Membership/>}/>
         </Route>
         
        </Routes>

     </HashRouter>
   
  )
}
export default App

