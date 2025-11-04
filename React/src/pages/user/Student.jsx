import React, { useState } from 'react'
import stnlogin from '../../assets/images/studentlogin.png'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import axios from 'axios'
import {Link} from 'react-router'

function Student() {

    const [form,setForm]=useState({
        email:"",
        password:""
    })

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
        console.log(form);
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();
        const res=await axios.post('http://localhost:5000/api/user/login',form);
        try{
            if(res.data.message=="Login Successfully"){
                alert("Login Successfully");
                localStorage.setItem("userRole",res.data.user.role);
                localStorage.setItem("userEmail",res.data.user.email);
                localStorage.setItem("userId",res.data.user.id);
                localStorage.setItem("userName",res.data.user.name);
                window.location.href='/studentdashboard';
            }
            else{
                alert("Enter Correct details");
            }
        }
        catch(e){
            alert("Server out for service!!!");
        }
    }

    return (
        <>
            <Header />
            <div className="row m-0 py-5">
                <div className="col-sm-3 offset-sm-2 mt-5 d-flex align-items-center">
                    <fieldset className='studentlogin rounded-5 p-5'>
                        <legend>Student Login</legend>
                        <form method='post' onSubmit={handleSubmit}>
                            <label htmlFor="" className='mt-3 fs-5 fw-semibold'>Email/Mobile Number</label>
                            <input type="text" className=' mt-3 form-control' placeholder='Enter email/number' name='email' onChange={handleChange} required/>
                            <label htmlFor="" className='mt-3 fs-5 fw-semibold'>Password</label>
                            <input type="password" className=' mt-3 form-control' placeholder='Enter password' name='password' onChange={handleChange} required/>
                            <div className="mt-4 d-flex align-items-center justify-content-between"><span><Link to="#">Forget Password?</Link></span>
                                <input type="submit" value="Login" className='button py-2 px-4 ms-4 rounded-4 border-0 text-white'/>
                            </div>
                            <Link to='/Register' class="btn btn-secondary w-100 mt-5 " type="button">New User?</Link>
                        </form>
                    </fieldset>
                </div>
                <div className="col-sm-6 py-5">
                    <img src={stnlogin} alt="Student Login " className='w-100 mt-5' height={400} />
                </div>
            </div >
        </>
    )
}

export default Student