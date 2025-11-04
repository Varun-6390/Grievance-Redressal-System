import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'

const ComplaintAll = () => {

    const handleDelete = async (id) => {

        if (confirm("Are You Sure?")) {
            const res = await axios.delete(`http://localhost:5000/api/complaint/${id}`);
            if (res.data == 'Deleted Successfully') {
                alert("Deleted Successfully");
                handleFetch();
            }
        }
        else {
            return;
        }

    }

    const [data,setData]=useState([])
    const handleFetch=async ()=>{
           const res = await axios.get('http://localhost:5000/api/complaint');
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
                    <h3>Complaints Details </h3>
                    <div className="table-responsive">
                        <table className=' table-bordered w-100 my-5'>
                            <thead>
                                <tr className='back-color text-light text-center'>
                                    <th className='py-2'>S No.</th>
                                    <th>Student Name</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>College</th>
                                    <th>Mobile No.</th>
                                    <th>Type</th>
                                    <th>Description</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((item,i)=>(
                                    <tr key={item._id}>
                                        
                                        <td>{i+1}</td>
                                        <td>{item.userId?.name}</td>
                                        <td>{item.userId?.email}</td>
                                        <td>{item.userId?.department?.name}</td>
                                        <td>{item.userId?.college?.name}</td>
                                        <td>{item.userId?.mobile}</td>
                                        <td>{item.name}</td>
                                        <td>{item.description}</td>
                                        <td>{item.createdAt}</td>
                                        <td>{(item.status=='N')? "Not Processed":((item.status=='P')?"Pending":"Solved")}</td>
                                        <td>
                                            <button className='btn btn-outline-danger' onClick={() => { handleDelete(item._id) }}><i class="fa-solid fa-trash"></i></button>
                                        </td>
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

export default ComplaintAll