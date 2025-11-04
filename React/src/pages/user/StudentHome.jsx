import React from 'react'
import { useState,useEffect } from 'react';
import axios from 'axios';


const StudentHome = () => {

    const userId=localStorage.getItem('userId');
    
    const [data, setData] = useState([]);
      const handleFetch = async () => {
        const res = await axios.get(`http://localhost:5000/api/studentDashboard/${userId}`)        
        setData(res.data);
      }
    
      useEffect(() => {
        handleFetch()
      }, [])      

    return (
        <>
            <div className="container my-5">
                <div className="row m-0 admin-data">
                    <div class="card-group my-3">
                        <div class="card me-3 rounded-3">
                            <div class="card-body row my-3">
                                <div className="row align-items-center">
                                    <div className="col">
                                        <h5 class="card-title">Not Processed Complaints</h5>
                                        <p class="card-text">{data.NotProcessedComplaint}</p>
                                    </div>
                                    <div className="col text-center">
                                        <i className='fa-solid fa-clock-rotate-left fs-1 text-success'></i>
                                    </div>
                                </div>
                               
                            </div>
                        </div>
                        <div class="card mx-3 rounded-3">
                            <div class="card-body row my-3">
                                <div className="row align-items-center">
                                    <div className="col">
                                        <h5 class="card-title">Pending Complaints</h5>
                                        <p class="card-text">{data.PendingComplaint}</p>
                                    </div>
                                    <div className="col text-center">
                                        <i className='fa-solid fa-hourglass-half fs-1 text-success'></i>
                                    </div>
                                </div>
                                
                            </div>
                        </div>
                        <div class="card ms-3 rounded-3">
                            <div class="card-body row my-3">
                                <div className="row align-items-center">
                                    <div className="col">
                                        <h5 class="card-title">Solved Complaints</h5>
                                        <p class="card-text">{data.SolvedComplaint}</p>
                                    </div>
                                    <div className="col text-center">
                                        <i className='fa-solid fa-circle-check fs-1 text-success'></i>
                                    </div>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}

export default StudentHome