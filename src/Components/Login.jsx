import React from 'react'
import { FaUser, FaLock } from 'react-icons/fa'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'
import axios from 'axios'

function Login() {
   const [username, setUsername] = useState ('')
    const [password, setPassword] = useState ('')
    const [show, setShow] = useState ('false')
    const navigate = useNavigate()
       
    function handleLogin (Event) {
        Event.preventDefault()
        axios.post("http://localhost:4041/login", {username,password})
        .then(res=> {
            console.log(res.data)
            if(res.data)
                navigate('/Home')
            else
                alert ("wrong password or username")
            })
            .catch (err=>console.log(err))
            }
return (
    <div className="container">
        <div className="Login-card">
            
            {/* Top Circle Icon*/}
            <div className="top-icon">
            <FaUser size={30} />
            </div>

            {/* Email Field  */}
            <div className="input-box">
                <span className="icon-box">
                    <FaUser />
                </span>
                <input type="text" placeholder="Email Id" onChange={e=>setUsername(e.target.value)}/>
            </div>

            {/* Password field  */}
            <div className="input-box">
                <span className="icon-box">
                    <FaLock />
                </span>
                <input type={show ? "text" : "password"} placeholder="Password" onChange={e=>setPassword(e.target.value)} />
            </div>
           
            {/* Options  */}
            <div className="options"> 
                <label>
                    <input type="checkbox" /> 
                </label>
                <span>Forgot Password</span>
            </div>
           
            {/* Button  */}
            <button className="login-btn" onClick={() => navigate('/Home')}>Login</button>
        </div>
    </div>
)
}
export default Login