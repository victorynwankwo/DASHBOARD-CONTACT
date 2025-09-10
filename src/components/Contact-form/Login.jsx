import React, { useEffect, useState } from 'react'
  import {ContactFormHolder,ContactFormHolder_left,ContactFormHolder_right} from './FormStyle'
  import { Link , useNavigate} from 'react-router-dom'
  import FormInput from '../Contact-form/FormInput'
  import Image from '../../assets/Personal.svg'
  import Button from './Button' 
    import Password from './Password'
    
const Login = () => {
  const [userEmail, setuserEmail] = useState("")
   const [password,setPassword] = useState ("")
   const [ dataBase, setDataBase] = useState([])
   
      let nav = useNavigate() 
        useEffect(()=>{
            const localStore = JSON.parse(localStorage.getItem('allData'));
              setDataBase(localStore || [])
         },[])
            
     const handleLogin = (e)=>{
              e.preventDefault()
             const userInfor = dataBase.find(User=> User.email === userEmail || User.Password === password) 
             if(!userInfor){
              return  alert ("Account not found")
             }
              alert("Loging Successful")
              nav("/Dashboard2/:userName")
     }
     
  return (
     <ContactFormHolder>
        <ContactFormHolder_left>
          <img src={Image} alt="" />
        </ContactFormHolder_left>
        <ContactFormHolder_right>
          <h2>VORTEX<span>CONTACT APP</span></h2>
           <form>
               <FormInput 
               type="text" 
               value = {userEmail}
               onChange = {(e)=>setuserEmail(e.target.value)}
               placeholder = "Enter your Email"
               className = "input"
               />
             
               
                 <Password password = {password} setPassword = {setPassword}/>
                  <h3>Forgot Password?</h3>
                  <Button text ='LOGIN' className='button ' onClick={handleLogin}/>
                  <p>Don't have an account? <Link to = "/SignUp "><span>SIGN UP</span></Link> </p>
                
               
             
              
            </form> 
        </ContactFormHolder_right>
     </ContactFormHolder>
  )
}

export default Login