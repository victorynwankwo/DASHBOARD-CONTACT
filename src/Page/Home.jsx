import React from 'react'
import styled from 'styled-components'
import { MdOutlineShowChart } from "react-icons/md";
const Home = () => {
  return (
    <Home_holder>
       <div className='conatiner'>
          <div className='card'>
              <div className='left'>
                <p>Total Revenue</p>
                <h3>$847,290</h3>
                <p>⬆ +12.5% from</p>
                <p>last month</p>
              </div>
              <div><MdOutlineShowChart /></div>
         </div> 
          <div className='card'style={{background:"#4CAF50"}} >
              <div className='left'>
                <p>Active Users</p>
                <h3>24,689</h3>
                <p>⬆  +8.2% from</p>
                <p>last week</p>
              </div>
              <div><MdOutlineShowChart /></div>
         </div> 
          <div className='card' style={{background:"#4CAF50"}}>
              <div className='left'>
                <p>Orders</p>
                <h3>1,847</h3>
                <p>⬆ -2.1% from</p>
                <p>yesterday</p>
              </div>
              <div><MdOutlineShowChart /></div>
         </div> 
          <div className='card'>
              <div className='left'>
                <p>Conversion Rate</p>
                <h3>3.47%</h3>
                <p>⬆  +0.3% from</p>
                <p>last month</p>
              </div>
              <div><MdOutlineShowChart /></div>
         </div> 
           

      </div> 
    </Home_holder>
  )
}

export default Home
const Home_holder = styled.div `
     
  max-width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  .conatiner{
    width: 90%;
    height: 100%;
    display: flex;
    background-color: blue;
    gap: 10px;
    justify-content: center;
    .card{
        width: 230px;
        height: 150px;
        background-color: #4680FF;
        color: white;
        display: flex;
        align-items: center;
        gap: 30px;
        justify-content: center;
        .left{
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
    }
  }

`