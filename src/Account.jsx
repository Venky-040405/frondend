import React, { useEffect, useState} from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Sign from './Sign';
import Create from './Create';
import Profile from './Profile';

const Account = () => {
    const navigate = useNavigate()
    const [formValue, setFormValue] = useState({
        UserName: '',
        PassWord: '',
    })

    const handleValue = async (e) => {
        setFormValue({
            ...formValue,
            [e.target.name]: e.target.value
        })
    }

    const [isVisible, setIsVisible] = useState(false);
    const [isVisible1, setIsVisible1] = useState(false);
    const [register,setRegister] = useState()
    const [register1,setRegister1] = useState()
    const [datas,setDatas] = useState(false)
    const [errors1,setErrors1] = useState('')
    const [err1,seterr1] = useState(false)
    const handleSubmit = async (e) => {
        e.preventDefault(); 
        try {
            const res = await fetch('http://localhost:4000/create', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formValue)
            });

            const data = await res.json();
            console.log(data)
            setRegister(data.register)
            setErrors1(data.error1)
            if(data.error1){
                seterr1(true)
                setTimeout(()=>{seterr1(false)},2000)
            }
            setIsVisible(true)
            
            setTimeout(()=>{
                setIsVisible(false)
            },3000)
            
            setFormValue({
                UserName:'',
                PassWord:'',
            })

        } catch (err) {
            console.error("Error:", err);
        }
    };


    const [torf,setTorf] = useState(false)
    const [errors,setErrors] = useState('')
    const [err,seterr] = useState(false)
    const handleSubmitSign = async (e) => {
        e.preventDefault(); 
        try {
            
            const res = await fetch('http://localhost:4000/signup', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formValue)
            });

            const data = await res.json();
            console.log(data);
            setRegister1(data.register1)
            setErrors(data.error)
            if(data.error){
                seterr(true)
                setTimeout(()=>{seterr(false)},2000)
            }
            setIsVisible1(true)

            setTimeout(()=>{
                setIsVisible1(false)
            },3000)
            if(data.token){
                localStorage.setItem("token",data.token)
                console.log("logined")
                setTorf(true)
                setFormValue({
                UserName:'',
                PassWord:'',
            })
            }
            
        } catch (err) {
            console.error("Error:", err);
        }
    };

    const [datass,setDatass] = useState('')
    useEffect(()=>{
    if(torf){
        console.log("starting the useeffect");
        
        const token1 = localStorage.getItem('token')
        if (!token1) console.log("not receive a token");
        const value = async ()=> {
            try {
                const res = await fetch('http://localhost:4000/profile',{
                    method:"POST",
                    headers:{
                        authorization:`Bearer ${token1}`,
                    },
                })
                
                const data1 = await res.json()
                console.log(data1)
                setDatass(data1.message)
                setTimeout(() => {
                    navigate("/profile")
                },2000);
                
            }catch(err){
                console.log(err);
            }
        }
        value()
        setTorf(false)
    }
    },[torf,navigate])

    return(
    <>
    <div className='header'>
    <nav id='nav'>
        <Link id={datas === false ? 'active' : 'li'} to="/" onClick={()=>setDatas(false)}>Create</Link>
        <Link id={datas === true ? 'active' : 'li'} to="/signup" onClick={()=>setDatas(true)}>Sign_up</Link>
    </nav>
    </div>
    <Routes>
        <Route path='/signup' element={<Sign 
        formValue={formValue} 
        handleValue={handleValue}  
        setFormValue={setFormValue}
        handleSubmitSign={handleSubmitSign}
        register1={register1}
        isVisible1 = {isVisible1}
        errors = {errors}
        err = {err}
        /> }>
        </Route>   
        <Route path='/' element={ <Create
        formValue={formValue} 
        handleValue={handleValue}  
        setFormValue={setFormValue}
        handleSubmit={handleSubmit}
        register={register}
        isVisible = {isVisible}
        errors1 = {errors1}
        err1 = {err1}
        /> }>
        </Route>
        <Route path='/profile' element={<Profile
            datass={datass}/>}></Route>
    </Routes>
    </>
    )
}

export default Account 