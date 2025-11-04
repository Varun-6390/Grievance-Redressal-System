import React, { useEffect, useState } from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import axios from 'axios'

const Register = () => {
    const [College, setCollege] = useState([]);
    const [branch, setBranch] = useState([]);
    const [session, setSession] = useState([]);
    const [department, setDepartment] = useState([]);
    const [course, setCourse] = useState([]);

    const handleFetch = async () => {
        const [collegeRes, branchRes, sessionRes, departmentRes, courseRes] = await Promise.all([
            axios.get('http://localhost:5000/api/college'),
            axios.get('http://localhost:5000/api/branch'),
            axios.get('http://localhost:5000/api/session'),
            axios.get('http://localhost:5000/api/department'),
            axios.get('http://localhost:5000/api/course')
        ])
        setCollege(collegeRes.data)
        setBranch(branchRes.data)
        setDepartment(departmentRes.data)
        setSession(sessionRes.data)
        setCourse(courseRes.data)
    }

    useEffect(() => {
        handleFetch();
    }, [])

    const [form, setForm] = useState({
        name: '',
        fname: '',
        mname: '',
        dob: '',
        department: '',
        aadhar: '',
        course: '',
        mobile: '',
        email: '',
        password: '',
        branch: '',
        college: '',
        gender: '',
        session: ''
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const submitChange = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/user', form);
            console.log(res.data);
            alert("Registered Successfully");
            console.log("hello");
            setForm({
                name: '',
                fname: '',
                mname: '',
                dob: '',
                department: '',
                aadhar: '',
                course: '',
                mobile: '',
                email: '',
                password: '',
                branch: '',
                college: '',
                gender: '',
                session: ''
            });
        }
        catch (err) {
            alert("Sorry :( Server Down!!!");
            console.log(err);
        }
    }

    useEffect(() => {
        document.querySelectorAll('.trigger-underline').forEach(select => {
            select.addEventListener('change', function () {
                if (this.value !== "") {
                    this.parentElement.classList.add('active');
                } else {
                    this.parentElement.classList.remove('active');
                }
            });
        });
    }, [])

    return (
        <>
            <Header />
            <div className="container-fluid w-100 p-0 my-4">
                <div className="row m-0 p-0 stureg-outer mx-auto border">
                    <h2 className='text-center mb-3 border-bottom border-2'>Registration Form</h2>
                    <form className='m-0 px-5 fs-5 text-success' method='post' onSubmit={submitChange}>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="name" >Student Name</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative"><input type="text" placeholder=' ' id='name' name='name' className='border-0 bg-transparent px-2' required value={form.name} onChange={handleChange} />
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="fname" >Father's Name</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative"><input type="text" placeholder=' ' id='fname' name='fname' className='border-0 bg-transparent px-2' required value={form.fname} onChange={handleChange} />
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="mname" >Mother's Name</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative"><input type="text" placeholder=' ' id='mname' name='mname' className='border-0 bg-transparent px-2' required value={form.mname} onChange={handleChange} />
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="dob" >Date Of Birth</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative"><input type="date" placeholder=' ' id='dob' name='dob' className='border-0 bg-transparent px-2' required value={form.dob} onChange={handleChange} />
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="gender" >Gender</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative">
                                <select name="gender" id="gender" className='border-0 bg-transparent px-2 trigger-underline' required value={form.gender} onChange={handleChange}>
                                    <option value="">--Select Gender--</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="email" >Email</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative"><input type="email" placeholder=' ' id='email' name='email' className='border-0 bg-transparent px-2' required value={form.email} onChange={handleChange} />
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="password" >Password</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative"><input type="password" placeholder=' ' id='password' name='password' className='border-0 bg-transparent px-2' required value={form.password} onChange={handleChange} />
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="mobile" >Mobile Number</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative"><input type="text" placeholder=' ' id='mobile' name='mobile' className='border-0 bg-transparent px-2' required value={form.mobile} onChange={handleChange} />
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="aadhar" >Aadhar Number</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative"><input type="text" placeholder=' ' id='aadhar' name='aadhar' className='border-0 bg-transparent px-2' required value={form.aadhar} onChange={handleChange} />
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="department" >Department</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative">
                                <select name="department" id="department" className='border-0 bg-transparent px-2 trigger-underline' required value={form.department} onChange={handleChange}>
                                    <option value="">--Select Department--</option>
                                    {department.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="course" >Programme / Course</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative">
                                <select name="course" id="course" className='border-0 bg-transparent px-2 trigger-underline' required value={form.course} onChange={handleChange}>
                                    <option value="">--Select Programme/Course--</option>
                                    {course.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="branch" >Branch</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative">
                                <select name="branch" id="branch" className='border-0 bg-transparent px-2 trigger-underline' required value={form.branch} onChange={handleChange}>
                                    <option value="">--Select Branch--</option>
                                    {branch.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="college" >College</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative">
                                <select name="college" id="college" className='border-0 bg-transparent px-2 trigger-underline' required value={form.college} onChange={handleChange}>
                                    <option value="">--Select College--</option>
                                    {College.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                                <i></i></div>
                        </div>
                        <div className="row stureg-inputbox w-100 my-3">
                            <div className="col-sm-4 px-3 m-0 p-0 stureg-inputbox-left"><label htmlFor="session" >Academic Session</label></div>
                            <div className="col-sm-8 m-0 p-0 stureg-inputbox-right position-relative">
                                <select name="session" id="session" className='border-0 bg-transparent px-2 trigger-underline' required value={form.session} onChange={handleChange}>
                                    <option value="">--Select Academic Session--</option>
                                    {session.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                                <i></i></div>
                        </div>
                        <input type="submit" className='border-0 bg-success text-light px-5 py-2 my-3 rounded-4 button' />
                    </form>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Register


{/* <div className="row m-0 studentreg py-5">
                <div className="col-sm-6 row offset-3 border border-2 border-dark rounded-5 py-5 fs-5">
                    <form action="" className='row' method='post' onSubmit={submitChange}>
                        <div className="col-sm-6 fw-bold">
                            <div className="">
                                <label htmlFor="name" >Student Name</label>
                                <input type="text" className='form-control' id='name' name='name' placeholder='Enter Your Name' onChange={handleChange} />
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="">Father Name</label>
                                <input type="text" className='form-control' placeholder="Enter Father's name" name="fname" onChange={handleChange} />
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="">Date of birth</label>
                                <input type="date" className='form-control' name='dob' onChange={handleChange} />
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="">Department</label>
                                <select name="department" id="" className='form-control' onChange={handleChange}>
                                    <option>Select Department</option>
                                    {department.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="">Programme/Course</label>
                                <select name="course" id="" className='form-control' onChange={handleChange}>
                                    <option>Select Programme/Course</option>
                                    {course.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group my-4">
                                <label htmlFor="">Aadhar Number</label>
                                <input type="text" name='aadhar' className='form-control' placeholder='aadhar no.' onChange={handleChange} />
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="">Mobile Number</label>
                                <input type="text" name='mobile' className='form-control' placeholder='mobile no.' onChange={handleChange} />
                            </div>
                        </div>
                        <div className="col-sm-6 fw-bold">

                            <div className="form-group my-4">
                                <label htmlFor="">Mother Name</label>
                                <input type="text" className='form-control' placeholder="Enter Mother's name" name="mname" onChange={handleChange} />
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="email">Email</label>
                                <input type="email" name='email' className='form-control' placeholder='Enter Email' onChange={handleChange} />
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="password">Password</label>
                                <input type="password" name='password' placeholder='Enter password' className='form-control' onChange={handleChange} />
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="">Branch/Faculty</label>
                                <select name="branch" id="" className='form-control' onChange={handleChange}>
                                    <option>Select Branch</option>
                                    {branch.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="">College</label>
                                <select name="college" id="" className='form-control' onChange={handleChange}>
                                    <option>Select College</option>
                                    {College.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="">Gender</label>
                                <select name="gender" id="" className='form-control' onChange={handleChange}>
                                    <option>Select Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div className="form-group my-4">
                                <label htmlFor="">Admission Session</label>
                                <select name="session" id="" className='form-control' onChange={handleChange}>
                                    <option>Admission Session</option>
                                    {session.map((item) => (
                                        <option value={item._id}>{item.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <input type="submit" className='border-0 bg-success text-light w-50 py-2 rounded-4 button'/>
                    </form>
                </div>
            </div> */}