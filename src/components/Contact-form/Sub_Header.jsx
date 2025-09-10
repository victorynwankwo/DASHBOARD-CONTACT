import React from 'react'
import styled from 'styled-components'

import { IoLanguageOutline,IoNotificationsOutline  } from "react-icons/io5";
import { CiSearch,CiBrightnessUp,CiMenuBurger  } from "react-icons/ci";
import { FaRegCircleUser } from "react-icons/fa6";
import { BsFlower2 } from "react-icons/bs";

const Sub_Header = () => {
  return (
    <Menu_holder>
        <header>
            <div className='left_icons'>
              <i><CiMenuBurger /></i>
              <i><CiSearch /></i>
            </div>
            <div className='right_icons'>
               <i><CiBrightnessUp /></i>
               <i><IoLanguageOutline /></i>
               <i><BsFlower2 /></i>
               <i><IoNotificationsOutline /></i>
               <i><FaRegCircleUser /></i>
            </div>
        </header>
    </Menu_holder>
  )
}

export default Sub_Header
const Menu_holder = styled.div`
display: flex;
justify-content: center;

     header{
        width: 95%;
        height: 10vh;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #888790;
        .left_icons{
            display: flex;
            gap: 20px;
            font-size: 23px;
        }
        .right_icons{
            display: flex;
            gap: 20px;
            font-size: 23px;
        }
        i{
            cursor: pointer;
        }i:hover{
            color:#4680FF ;
        }
     }
`