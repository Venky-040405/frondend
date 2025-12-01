import React from 'react'
import './CreateAccount.css'
import checked from "./assets/checked.png"
const Create = (props) => {
  return (
    <div id='middle'>
    {props.errors1 && props.err1 ?<p id="pe"><i id='ids' class="fa-solid fa-triangle-exclamation"></i> {props.errors1} </p> : null}
    {props.isVisible && props.register ? (<p id='p'> <i id='ids' class="fa-solid fa-circle-check"></i> {props.register} </p>) : null} 
            <form  id='form' onSubmit={props.handleSubmit}>
                <div className="firstpg hii">
                    <h1 className='title'>Secure User Authentication system</h1>
                </div>
                <div className='secondpg bye'>
                    <div className="one">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name='UserName'
                            value={props.formValue.UserName}
                            onChange={props.handleValue}
                            required
                        />
                    </div>
                    <div className="one">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name='PassWord'
                            value={props.formValue.PassWord}
                            onChange={props.handleValue}
                            required
                        />
                    </div>
                    

                    <div className="btn">
                        <button type="submit" className='btn btn2s'>submit</button>
                    </div>
                    <p className="change">Already have an account signup? </p>
                </div>
            </form >
        </div >
  )
}

export default Create