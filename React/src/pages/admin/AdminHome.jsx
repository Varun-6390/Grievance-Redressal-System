import axios from 'axios';
import React, { useEffect, useState } from 'react'

const AdminHome = () => {

  const [data, setData] = useState([]);
  const handleFetch = async () => {
    const res = await axios.get('http://localhost:5000/api/adminDashboard/')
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
              <div class="card-body my-2 row align-items-center">
                <div className="col">
                  <h5 class="card-title">Total Users</h5>
                  <p class="card-text">{data.user}</p>
                </div>
                <div className="col text-center">
                  <i className='fa-solid fa-users fs-1 text-success'></i>
                </div>
              </div>
            </div>
            <div class="card mx-3 rounded-3">
              <div class="card-body row align-items-center">
                <div className="col">
                  <h5 class="card-title">Total Courses</h5>
                  <p class="card-text">{data.course}</p>
                </div>
                <div className="col text-center">
                  <i className='fa-solid fa-pen-nib fs-1 text-success'></i>
                </div>
              </div>

            </div>
            <div class="card ms-3 rounded-3">
              <div class="card-body row align-items-center">
                <div className="col">
                  <h5 class="card-title">Total Departments</h5>
                  <p class="card-text">{data.department}</p>
                </div>
                <div className="col text-center">
                  <i class="fa-solid fa-graduation-cap fs-1 text-success"></i>
                </div>
              </div>

            </div>
          </div>
          <div class="card-group my-3">
            <div class="card me-3 rounded-3">
              <div class="card-body row align-items-center my-2">
                <div className="col">
                  <h5 class="card-title"> Sessions</h5>
                  <p class="card-text">{data.session}</p>
                </div>
                <div className="col text-center">
                  <i className='fa-solid fa-calendar-days fs-1 text-success'></i>
                </div>
              </div>

            </div>
            <div class="card mx-3 rounded-3">
              <div class="card-body row align-items-center">
                <div className="col">
                  <h5 class="card-title">Total Colleges</h5>
                  <p class="card-text">{data.college}</p>
                </div>
                <div className="col text-center">
                  <i class="fa-solid fa-building-columns fs-1 text-success"></i>
                </div>
              </div>

            </div>
            <div class="card ms-3 rounded-3">
              <div class="card-body row align-items-center">
                <div className="col">
                  <h5 class="card-title">Total Branches</h5>
                  <p class="card-text">{data.branch}</p>
                </div>
                <div className="col text-center">
                  <i className='fa-solid fa-code-branch fs-1 text-success'></i>
                </div>
              </div>

            </div>
          </div>
          <div class="card-group my-3">
            <div class="card me-3 rounded-3">
              <div class="card-body row align-items-center my-2">
                <div className="col">
                  <h5 class="card-title">Total Complaints</h5>
                  <p class="card-text">{data.TotalComplaint}</p>
                </div>
                <div className="col text-center">
                  <i className='fa-solid fa-clipboard-question fs-1 text-success'></i>
                </div>
              </div>

            </div>
            <div class="card mx-3 rounded-3">
              <div class="card-body row align-items-center">
                <div className="col">
                  <h5 class="card-title">Pending Complaints</h5>
                  <p class="card-text">{data.PendingComplaint}</p>
                </div>
                <div className="col text-center">
                  <i className='fa-solid fa-clock fs-1 text-success'></i>
                </div>
              </div>

            </div>
            <div class="card ms-3 rounded-3">
              <div class="card-body row align-items-center">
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
          <div class="card-group my-3">
            <div class="card me-3 rounded-3">
              <div class="card-body row align-items-center my-2">
                <div className="col">
                  <h5 class="card-title">Solved Complaints</h5>
                  <p class="card-text">{data.SolvedComplaint}</p>
                </div>
                <div className="col text-center">
                  <i className='fa-solid fa-check-double fs-1 text-success'></i>
                </div>
              </div>

            </div>
            <div class="card ms-3 rounded-3">
              <div class="card-body row align-items-center">
                <div className="col">
                  <h5 class="card-title">Quessions Asked</h5>
                  <p class="card-text">{data.QuestionAsked}</p>
                </div>
                <div className="col text-center">
                  <i className='fa-solid fa-comment fs-1 text-success'></i>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default AdminHome