import React from 'react'
import styled from 'styled-components'
import Header from './Header'
import Sub_Header from './Sub_Header'
import SideBar from './SideBar'
import Home from '../../Page/Home' 
import { Outlet } from 'react-router-dom'


const Dashboard2 = () => {
 
  return (
    <Dashboard_container>
      <Header_container><Header/> </Header_container>
     
      <Sidebar_container>< SideBar/></Sidebar_container> 
      <Subheader_container><Sub_Header/></Subheader_container>
        <Home_container >
         
          <Outlet/>
        </Home_container> 
     
    </Dashboard_container>
  )
}

export default Dashboard2
const Dashboard_container = styled.div`
  width: 100%;
  height: 100vh;
  overflow: hidden; 
`;


const Header_container = styled.div`
  width: 100%;
  height: 10vh;
  background-color: #252733;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 3;
`;


const Sidebar_container = styled.div`
  width: 20vw;

  height: 90vh;
  background-color: #263544;
  position: fixed;
  top: 10vh;
  left: 0;
  overflow-y: auto;
`;

const Subheader_container = styled.div`
  width: 80vw;
  height: 11vh;
  background-color: whitesmoke;
  position: fixed;
  top: 10vh;
  right: 0;
  z-index: 2;
`;


const Home_container = styled.div`
  width: 80vw;
  height: calc(100vh - 21vh);
  margin-left: 20vw; 
  margin-top: 21vh;  
  background-color: #F4F7FA;
  overflow-y: auto; 
  position: relative;
`;
