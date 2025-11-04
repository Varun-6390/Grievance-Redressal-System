import React from 'react'
import Header from '../../components/Header'
import { useState } from 'react'
import {Link} from 'react-router'
import axios from 'axios'

function Admin() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await axios.post('http://localhost:5000/api/admin/login', form);
        try {
            if (res.data.message == "Login Successfully") {
                alert("Login Successfully");
                localStorage.setItem("role", res.data.admin.role);
                localStorage.setItem("email", res.data.admin.email);
                localStorage.setItem("id", res.data.admin.id);
                localStorage.setItem("adminName",res.data.admin.name);
                window.location.href = '/dashboard';
            }
            else {
                alert("Enter Correctly");
            }
        }
        catch (e) {
            alert("Server down sorry!!!");
        }

    }

    return (
        <>
            <Header />
            <div className="row m-0 d-flex align-item-center justify-content-end bgadmin">
                <div className="col-sm-3 p-5 d-flex align-items-center">
                    <fieldset border="1">
                        <legend><h2 className='fw-bold'>Admin Login</h2></legend>
                        <form method='post' onSubmit={handleSubmit}>
                            <label htmlFor="" className='mt-3 fs-5 fw-semibold'>Email/Mobile Number</label>
                            <input type="text" className='w-100 mt-3 form-control' name="email" onChange={handleChange} placeholder='Enter email/number' required />
                            <label htmlFor="" className='mt-3 fs-5 fw-semibold'>Password</label>
                            <input type="password" className='w-100 mt-3 form-control' name="password" onChange={handleChange} placeholder='Enter password' required />
                            <div className="mt-4 d-flex align-items-center justify-content-between"><span><Link to="#">Forget Password?</Link></span>
                                <button type="submit" class="ms-5 py-2 px-4 rounded-4 text-light border-0 button back-color btn-lg">Login</button></div>
                        </form>
                    </fieldset>
                </div>
                <div className="col-sm-3"></div>
            </div>
        </>

    )
}

export default Admin