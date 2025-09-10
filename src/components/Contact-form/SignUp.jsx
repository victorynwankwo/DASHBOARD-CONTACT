import React, { useState ,useEffect} from 'react'
  import {ContactFormHolder,ContactFormHolder_left,ContactFormHolder_right} from './FormStyle'
  import FormInput from '../Contact-form/FormInput'
  import Image from '../../assets/Personal.svg'
  import Button from './Button' 
  import Password from './Password'
  import { Link } from 'react-router-dom'
  import { useNavigate } from 'react-router-dom'

const SignUp = () => {
  const [firstname, setfirstName] = useState("")
  const [lastname, setlastname] = useState("")
  const [username, setusername] = useState("")
  const [email, setemail] = useState("")
   const [password,setPassword] = useState ("")
  const [ dataBase, setDataBase] = useState([])

    let nav = useNavigate() 
    useEffect(()=>{
        const localStore = JSON.parse(localStorage.getItem('allData'));
          setDataBase(localStore || [])
     },[])
        
   const CreateData =(e)=>{
          e.preventDefault();

            if (firstname ===""
            || lastname ===""
            || username ===""
            ||email ===""
            ||password===""
          )
          {
            return alert("you must fill in all details")
          }
          const data = {
            firstname,
            lastname,
            username,
            email,
            password,
            
          };
          
       const newData = [...dataBase, data]  
       localStorage.setItem('allData',JSON.stringify(newData)); 
      
       nav('/')                                                                 
   }  
   console.log(dataBase)
  return (
     <ContactFormHolder>
        <ContactFormHolder_left>
          <img src={Image} alt="" />
        </ContactFormHolder_left>
        <ContactFormHolder_right>
          <h2>VORTEX<span>Contact APP</span></h2>
           <form onSubmit={CreateData}>
               <FormInput 
               type= "text"
               value = {firstname}
               onChange = {(e)=>setfirstName(e.target.value)}
               placeholder = "First Name"
               className = "input"
               />
             
                 <FormInput
                   type= "text"
                   value= {lastname}
                   onChange={(e) =>  setlastname(e.target.value)}
                   placeholder="Last Name"
                   className="input"
                 />
                 <FormInput
                   type= "text"
                   value= {username}
                   onChange={(e) =>  setusername(e.target.value)}
                   placeholder=" Username"
                   className="input"
                 />
                 <FormInput
                   value={email}
                   type = "text"
                   onChange={(e) => setemail(e.target.value)}
                   placeholder="Enter your Email"
                   className="input"
                 />
                  <Password  password = {password} setPassword = {setPassword}/>
                 
                 
                  <Button text ='SIGN UP' className='button' onClick= {CreateData}/>
                  <p>Already have an account?  <Link to = "/Login "><span>LOGIN</span></Link></p>
                
               
            </form> 
        </ContactFormHolder_right>
     </ContactFormHolder>
  )
}

export default SignUp