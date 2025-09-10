import React from 'react'
import img from '../../assets/profile-pic.jpg'
import { RxDropdownMenu } from "react-icons/rx";
import { MdOutlineSettings } from "react-icons/md";
import { FaRegCircleUser } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import {Dashboard_container,Hader_holder ,Sidebar_container,SideBarContents} from './DashboardStyle'
const Dashboard = () => {
  return (
   <Dashboard_container>
    
      <Sidebar_container >
          <aside>
             <header>
               <h1>VORTEX<span>Code Contact</span></h1>
             </header>
              <div className='nav-holder'>
                   <SideBarContents active>Dashboard</SideBarContents>
                   <SideBarContents>Contacts</SideBarContents>
                   <SideBarContents>Add Contact</SideBarContents>
                   <SideBarContents>All Contact</SideBarContents>
                   <SideBarContents>Profile</SideBarContents>
                   <SideBarContents>Log out</SideBarContents>
                    
              </div>
          </aside> 
        
          
     </Sidebar_container>
     <Hader_holder>
         <header>

         </header>
        
     </Hader_holder>
         <main>
         main
        </main>
  
   </Dashboard_container>
  )
}

export default Dashboard