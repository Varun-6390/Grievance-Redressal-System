import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const EditProfile = () => {

    const userId = localStorage.getItem('userId');
    const [data, setData] = useState([]);
    const handleFetch = async () => {
        const res = await axios.get(`http://localhost:5000/api/user/${userId}`)
        setData(res.data);
    }
    useEffect(() => {
        handleFetch()
    }, [])
    console.log(data)

    // const userId=localStorage.getItem('userId');
    // console.log(userId);

    // const [form, setForm] = useState({
    //     name: '',
    //     description: '',
    //     status: ''
    // })

    // const [edit, setEdit] = useState(null)

    // const [id, setId] = useState({
    //     id: ''
    // });

    // const handleChange = (e) => {
    //     setForm({ ...form, [e.target.name]: e.target.value });
    // }

    // const submitChange = async (e) => {
    //     e.preventDefault();
    //     try {
    //         if (edit) {
    //             const res = await axios.post('http://localhost:5000/api/user', form);
    //             console.log(res.data);
    //             alert("Submitted Successfully :>");
    //         }
    //         setForm({
    //             name: '',
    //             description: '',
    //             status: ''
    //         })
    //     }
    //     catch (err) {
    //         alert("Sorry! Server Down :(");
    //         console.log(err);
    //     }
    // }

    // useEffect(() => {
    //     setForm({
    //         name: item.name,
    //         description: item.description,
    //         status: item.status
    //     })
    //     setId({ id: item._id });
    //     setEdit(true);
    // })

    return (
        <>
            <div className="row m-0 px-5">
                <div className="container p-0">
                    <div className="row m-0 d-flex align-items-center justify-content-center">
                        <div className="col-sm-5 p-0 position-relative rounded-4 mt-5 outer">
                            <form className='position-absolute top-0 start-0 m-1 p-5 z-2 rounded-4 d-flex flex-column' >
                                <h2 class="text-dark text-center fw-semibold ls-lg">Edit Profile</h2>
                                <div className="inputBox position-relative mt-4">
                                    <input id='name' type="text" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='name' />
                                    <label htmlFor='name' class="position-absolute text-success ms-3">Name</label>
                                </div>
                                <div className="inputBox position-relative mt-4">
                                    <input id='fname' type="text" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='fname' />
                                    <label htmlFor='fname' class="position-absolute text-success ms-3">Father's Name</label>
                                </div>
                                <div className="inputBox position-relative mt-4">
                                    <input id='mname' type="text" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='mname' />
                                    <label htmlFor='mname' class="position-absolute text-success ms-3">Mother's Name</label>
                                </div>
                                <div className="inputBox position-relative mt-4">
                                    <input id='aadhar' type="text" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='aadhar' />
                                    <label htmlFor='aadhar' class="position-absolute text-success ms-3">Aadhar Number</label>
                                </div>
                                <div className="inputBox position-relative mt-4">
                                    <input id='mobile' type="text" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='mobile' />
                                    <label htmlFor='mobile' class="position-absolute text-success ms-3">Mobile Number</label>
                                </div>
                                <div className="inputBox position-relative mt-4">
                                    <input id='dob' type="date" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='dob' />
                                    <label htmlFor='dob' class="position-absolute text-success ms-3">Date of Birth</label>
                                </div>
                                <div className="inputBox position-relative mt-4">
                                    <input id='email' type="email" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='email' />
                                    <label htmlFor='email' class="position-absolute text-success ms-3">Email</label>
                                </div>
                                <select name="gender" id="" className='d-block w-100 mt-4 py-2 form-control border-dark text-success fw-semibold'>
                                    <option>--Select Gender--</option>
                                </select>
                                <select name="department" id="" className='d-block w-100 mt-4 py-2 form-control border-dark text-success fw-semibold'>
                                    <option>--Select Department--</option>
                                </select>
                                <select name="course" id="" className='d-block w-100 mt-4 py-2 form-control border-dark text-success fw-semibold'>
                                    <option>--Select Course--</option>
                                </select>
                                <select name="college" id="" className='d-block w-100 mt-4 py-2 form-control border-dark text-success fw-semibold'>
                                    <option>--Select College--</option>
                                </select>
                                <select name="branch" id="" className='d-block w-100 mt-4 py-2 form-control border-dark text-success fw-semibold'>
                                    <option>--Select Branch--</option>
                                </select>
                                <select name="session" id="" className='d-block w-100 mt-4 py-2 form-control border-dark text-success fw-semibold'>
                                    <option>--Select Session--</option>
                                </select>
                                <input type="submit" value="Confirm Edit" class="rounded-3 py-2 mt-5 fs-5 border-0 bg-success cursor-pointer fw-semibold text-light"></input>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditProfile