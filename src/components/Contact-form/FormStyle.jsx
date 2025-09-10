import styled from "styled-components";

export const ContactFormHolder = styled.div `
  width: 100%;
  height: 100%; 
  background: #356161;
  display: flex;
   justify-content: space-between;
  
`;
export const ContactFormHolder_left = styled.div `
  width: 40%;
  height: 85vh; 

 
  img {
    width: 100%;
    height:   100%;
  }
  
`;
export const ContactFormHolder_right = styled.div `
  width: 50%;
  height: 100vh; 
  
   display: flex;
   justify-content: center;
   align-items: center;
   flex-direction:column;
   h2 {
      font-size:30px ;
      color:#3F3D56;
   }
      form {
       width: 50%;
      height: 70vh; 
       max-height: max-content; 
       display: flex;
       padding-top: 50px;
       
    
     flex-direction:column;
     border-radius:10px;
    
    box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px;    
    .input{
      padding: 15px 0 15px 20px;
      width: 94%;
      font-size: 16px;
      outline: none;
      border: none;
      margin-bottom:10px;
      
    } 
   h3{
      margin: 15px 0 15px 190px;
      cursor: pointer;
      font-weight: 100;
      
      }
       .button{
        padding: 15px 0;
        width: 100%;
        font-size: 20px;
        font-weight: bold;
        background:black;
         cursor: pointer;
         border: none;
         border-radius: 12px;
         color: white;
       } 
    p{
    font-size: 16px;
    margin: 30px 50px;
    span{
      font-weight: bold;
       cursor: pointer;
    }
    }    
      }


`;
