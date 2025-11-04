import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const User = () => {

    const handleDelete = async (id) => {

        if (confirm("Are You Sure?")) {

            const res = await axios.delete(`http://localhost:5000/api/user/${id}`);
            if (res.data == 'Deleted Successfully') {
                alert("Deleted Successfully :>");
                handleFetch();
            }
        }
        else {
            return;
        }
    }

    const handleBlock = async(id) => {
        if(confirm("Are you Sure?"))
        {
            try
            {
                const res = await axios.put(`http://localhost:5000/api/user/status/${id}`)
            if(res.data=='Blocked')
            {
                alert("Blocked")
                handleFetch();
            }
            }
            catch(err)
            {
                alert("Server down")
                console.log(err);
                
            }
        }
    }

    const [data,setData]=useState([])
    const handleFetch=async ()=>{
        const res=await axios.get('http://localhost:5000/api/user');
        console.log(res.data);
        setData(res.data);
    }

    useEffect(()=>{
        handleFetch();
    },[])
    return (
        <>
            <div className="row m-0 px-5">
                <div className="col-sm-12 border-2 border-dark border rounded-5 bg-light my-5 py-5">
                    <h3>Users Details </h3>
                    <div className="table-responsive">
                        <table className=' table-bordered w-100 my-5'>
                            <thead>
                                <tr className='back-color text-light text-center'>
                                    <th className='py-2'>S No.</th>
                                    <th>Student Name</th>
                                    <th>Father Name</th>
                                    <th>Mother Name</th>
                                    <th>Date of Birth</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Branch</th>
                                    <th>Course</th>
                                    <th>College</th>
                                    <th>Aadhar No.</th>
                                    <th>Gender</th>
                                    <th>Mobile No.</th>
                                    <th>Admission Session</th>
                                    <th>Date</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody className='text-center'>
                                {data.map((item,i)=>(
                                    <tr key={item._id}>
                                        <td>{i+1}</td>
                                        <td>{item.name}</td>
                                        <td>{item.fname}</td>
                                        <td>{item.mname}</td>
                                        <td>{item.dob}</td>
                                        <td>{item.email}</td>
                                        <td>{item.department?.name}</td>
                                        <td>{item.branch?.name}</td>
                                        <td>{item.course?.name}</td>
                                        <td>{item.college?.name}</td>
                                        <td>{item.aadhar}</td>
                                        <td>{item.gender}</td>
                                        <td>{item.mobile}</td>
                                        <td>{item.session?.name}</td>
                                        <td>{item.createdAt}</td>
                                        <td><button className='btn btn-outline-success' onClick={() => { handleBlock(item._id) }}><i class="fa-solid fa-ban"></i></button> <button className='btn btn-outline-success' onClick={() => { handleDelete(item._id) }}><i class="fa-solid fa-trash"></i></button> </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                
            </div>
        </>
    )
}

export default User