import axios from 'axios';
import React, { useState } from 'react'

const ChangePassUser = () => {
  const userId = localStorage.getItem('userId');
  const [form, setForm] = useState({
    op: '',
    np: '',
    cnp: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const submitChange = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:5000/api/user/change/${userId}`, form)
      alert("Updated successfully");
      console.log(res.data)
      setForm({
        op: '',
        np: '',
        cnp: ''
      })
    }
    catch (err) {
      alert("Server Down!!! Try Again");
      console.log(err)
    }
  }
  console.log(form)
  return (
    <>
      <div className="row m-0 px-5">
        <div className="container p-0">
          <div className="row m-0 d-flex align-items-center justify-content-center">
            <div className="col-sm-5 p-0 position-relative rounded-4 mt-5 outer">
              <form className='position-absolute top-0 start-0 m-1 p-5 z-2 rounded-4 d-flex flex-column' method='post' onSubmit={submitChange}>
                <h2 class="text-dark text-center fw-semibold ls-lg">Change Password</h2>
                <div className="inputBox position-relative mt-5">
                  <input id='op' type="password" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='op' onChange={handleChange} />
                  <label htmlFor='op' class="position-absolute text-success ms-3">Old Password</label>
                </div>
                <div className="inputBox position-relative mt-5">
                  <input id='np' type="password" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='np' onChange={handleChange} />
                  <label htmlFor='np' class="position-absolute text-success ms-3">New Password</label>
                </div>
                <div className="inputBox position-relative mt-5">
                  <input id='cnp' type="password" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='cnp' onChange={handleChange} />
                  <label htmlFor='cnp' class="position-absolute text-success ms-3">Confirm Password</label>
                </div>
                <input type="submit" value="Submit" class="rounded-3 py-2 mt-5 fs-5 border-0 bg-success cursor-pointer fw-semibold text-light"></input>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ChangePassUser