import React from 'react'

const FormInput = (props) => {
  return (
    <div>
        <input type={props.type} 
        value={props.value}
         className={props.className}
         onChange={props.onChange}
         placeholder={props.placeholder
         }
         />

    </div>
  )
}

export default FormInput