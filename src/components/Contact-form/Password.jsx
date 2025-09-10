import React from 'react'
import styled from 'styled-components'
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from 'react';
import Button from './Button';


const Password = ({ password, setPassword }) => {
  const [Show, SetShow] = useState(false);
  return (
    <PasswordContainer>
      <PasswordInput
        type={Show ? "text" : "password"}
        value={password}
        placeholder='Enter your password'
        onChange={(e) => setPassword(e.target.value)}
      />
      <ToggleEyeIcon onClick={() => SetShow(!Show)}>
        {Show ? <FaEye /> : <FaEyeSlash />}
      </ToggleEyeIcon>
    </PasswordContainer>
  );
}

export default Password
    const PasswordContainer = styled.div`
      display: flex;
      align-items: center;
      padding: 15px 0 15px 20px;
      width: 94%;
      font-size: 16px;
      outline: none;
      border: none;
      gap: 70px;
      margin-bottom:10px;
      
      background:#FFFFFF;
      

`;
const PasswordInput = styled.input`
  

      width: 60%;
      font-size: 16px;
       outline: none;
        border: none;
//       margin-bottom:10px;
//       border-radius: 12px;
`;

const ToggleEyeIcon = styled.span`
  cursor: pointer;
  color: #3F3D56;
  display: flex;
  align-items: center;
  font-size: 20px;
 
  
`;