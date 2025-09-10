
import styled from 'styled-components'
import { BsCart4 } from "react-icons/bs";
import { TbListDetails } from "react-icons/tb";
const Header = () => {
  return (
    <Header_holder>
        <header>
            <div className='left_contents'>
             <h3 className='dp'>dp</h3>
             <h3 className='html'>Admindek HTML Dashboard </h3>
             <p >Live Demo Preview</p>
            </div> 
            <div className='right_icon'>
                <i className='detail'><TbListDetails /></i>
                <i className='cart'><BsCart4 /></i>
                <i className='delete'>x</i>
            </div> 
        </header>  
    </Header_holder>
  )
}

export default Header

const Header_holder = styled.div`
display: flex;
justify-content: center;

     header{
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
         height: 10vh;
        .left_contents{
            display: flex;
            align-items: center;
            gap: 15px;
            margin-left: 10px;
            color: white;
         
            .dp{
                padding: 4px;
                background-color: #6C6BCF;
                font-size: 30px;
                border-radius: 5px;
                color: #d1caca;
                font-weight: lighter;
                cursor: pointer;
            }
            .dp:hover{
                color: white;
            }
            .html{
                font-weight: lighter;
            }
            p{
                color: #888790;
            }
           
            
        }
        .right_icon{
            display: flex;
            gap: 20px;
            text-align: center;
            .detail{
                padding: 10px;
                background-color: #FBC520;
                cursor: pointer;
                font-size: 20px;
                border-radius: 50px;
                
            }
            .cart{
                padding: 10px;
                background-color: #28A745;
                 color: white;
                 font-weight: bold;
                font-size: 20px;
                cursor: pointer;
                border-radius: 50px;
            }
            .delete{
                padding: 10px 20px 10px 20px;
               background-color: #3F414C;
               height: 100%;
                font-size: 25px;
                color: #DC3646;
                cursor: pointer;
              
            }.delete:hover{
                color: white;
                background-color: #56565a;
            }

          }

     }  
`