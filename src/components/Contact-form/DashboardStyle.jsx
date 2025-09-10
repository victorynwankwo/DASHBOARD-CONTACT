import styled from "styled-components";
 export const Dashboard_container = styled.div `
  width: 100vw;
  height: 100vh;
  display: flex;
  background: #7D748E;
  display: flex;
  position: relative;
   
  main{
    position: absolute;
    
    left: 19%;
   top: 10%;
    width: 80vw;
    height: 80vh;
  }
  
  `;
 
export const Hader_holder = styled.header `
 width: 100%;
  height: 10vh;
  box-shadow: rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px;
  display: flex;
  align-items: center;
  header{

     width: 100%;
     height: 10vh;
     background-color: blue;
  }
 

`
export const Sidebar_container = styled.div `
    
  width: 20vw;
  height: 90vh;
   display: flex;
 
     aside{
   
    width: 100%;
    height: 100vh;
    header{
      width: 100%;
      height: 10vh;
      background-color: green;
    }
      .nav-holder{
        width: 100%;
        height: 90vh;
        background-color: blueviolet;
         display: flex;
         flex-direction: column;
         gap: 20px;
          text-align: center;
          align-items: center;
      
    }

  }
 
  
  
`
export const SideBarContents = styled.div`
          width: 70%;
          background-color: yellow;
          padding: 10px;
          color: white;
          background-color: ${({active})=> (active ? "grey" : "")};
          cursor: pointer;
          margin-top: 20px;
          border-radius: 8px;
       
  &:hover{
     background-color: ${({active})=> (active ? "grey" : "")};
    }
`



