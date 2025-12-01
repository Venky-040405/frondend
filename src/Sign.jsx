import React from 'react'
import './CreateAccount.css'
import checked from './assets/checked.png'
const Sign = (props) => {
    return(
            <div id='middle'>
            {props.errors && props.err ?<p id="pe"><i id='ids' class="fa-solid fa-triangle-exclamation"></i> {props.errors} </p> : null}
            {props.isVisible1 && props.register1 ? (<p id='p'> <i id='ids' class="fa-solid fa-circle-check"></i> {props.register1} </p>) : null}
            <form  id='form2' onSubmit={props.handleSubmitSign}>
                <div className="firstpg hii1">
                    <h1 className='title t1'>Secure User Authentication system</h1>
                </div>
                <div className='secondpg2 bye2'>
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
                    <p className="change">you want to create account click the create?</p>
                </div>
            </form >
        </div >
            
    )
}

export default Sign