import axios from 'axios';
import React, { useEffect, useState } from 'react'
import {Link} from 'react-router'

const Profile = () => {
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
  return (
    <>
      <div className="container my-5">
        <div className="row m-0 px-5 py-3 bg-white shadow rounded-4">
          <div className="row m-0 p-0 mx-auto border-bottom border-secondary">
            <div className="col-sm-2 rounded-circle"></div>
            <div className="col-sm-5">
              <h3 className='text-success'>{data.name}</h3>
              <p>{data.course?.name} || {data.branch?.name}  </p>
              <p> <i className='fa-solid fa-envelope text-success'></i> {data.email} || <i className='fa-solid fa-phone text-success'></i> {data.mobile}</p>
            </div>
            <div className="col-sm-2 offset-sm-3">
              <button className='button btn btn-success px-3 py-2 mt-4'><Link className='text-decoration-none text-light' to="/studentdashboard/editprofile"><i class="fa-regular fa-pen-to-square"></i> Edit Profile</Link></button>
            </div>
          </div>

          <div class="card-group profile">
            <div class="card border-0">
              <div class="card-body row m-0 bg-light me-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-regular fa-user fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Father's Name</h5>
                  <p class="card-text">{data.fname}</p>
                </div>
              </div>
            </div>
            <div class="card border-0">
              <div class="card-body row m-0 bg-light mx-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-regular fa-user fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Mother's Name</h5>
                  <p class="card-text">{data.mname}</p>
                </div>
              </div>
            </div>
            <div class="card border-0">
              <div class="card-body row m-0 bg-light ms-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-regular fa-calendar fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Date of Birth</h5>
                  <p class="card-text">{data.dob}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="card-group profile">
            <div class="card border-0">
              <div class="card-body row m-0 bg-light me-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-regular fa-user fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Gender</h5>
                  <p class="card-text">{data.gender}</p>
                </div>
              </div>
            </div>
            <div class="card border-0">
              <div class="card-body row m-0 bg-light mx-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-solid fa-building-columns fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Department</h5>
                  <p class="card-text">{data.department?.name}</p>
                </div>
              </div>
            </div>
            <div class="card border-0">
              <div class="card-body row m-0 bg-light ms-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-solid fa-building-columns fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Branch</h5>
                  <p class="card-text">{data.branch?.name}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="card-group profile">
            <div class="card border-0">
              <div class="card-body row m-0 bg-light me-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-solid fa-building-columns fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Course</h5>
                  <p class="card-text">{data.course?.name}</p>
                </div>
              </div>
            </div>
            <div class="card border-0">
              <div class="card-body row m-0 bg-light mx-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-solid fa-building-columns fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">College</h5>
                  <p class="card-text">{data.college?.name}</p>
                </div>
              </div>
            </div>
            <div class="card border-0">
              <div class="card-body row m-0 bg-light ms-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-regular fa-address-card fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Aadhar No.</h5>
                  <p class="card-text">{data.aadhar}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="card-group profile">
            <div class="card border-0">
              <div class="card-body row m-0 bg-light me-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-regular fa-calendar fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Admission Session</h5>
                  <p class="card-text">{data.session?.name}</p>
                </div>
              </div>
            </div>
            <div class="card border-0">
              <div class="card-body row m-0 bg-light mx-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-regular fa-envelope fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Email</h5>
                  <p class="card-text">{data.email}</p>
                </div>
              </div>
            </div>
            <div class="card border-0">
              <div class="card-body row m-0 bg-light ms-4 rounded-3 my-4 shadow">
                <div className="col-sm-2 p-0 text-success">
                  <i className='fa-solid fa-phone fs-1 mt-2'></i>
                </div>
                <div className="col">
                  <h5 class="card-title">Mobile Number</h5>
                  <p class="card-text">{data.mobile}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Profile