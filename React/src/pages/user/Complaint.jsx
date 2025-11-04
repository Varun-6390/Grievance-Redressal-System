import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Complaint = () => {

  const userId = localStorage.getItem('userId');
  const [complaint, setComplaint] = useState([]);

  const handleSelect = async () => {
    const [complaintRes] = await Promise.all([
      axios.get('http://localhost:5000/api/complainttype')
    ])
    setComplaint(complaintRes.data)
  }

  useEffect(() => {
    handleSelect();
  }, [])

  const [form, setForm] = useState({
    name: '',
    description: '',
    userId,
    status: 'N'
  })

  const handleChange = (e) => {
    // console.log(e.target.value);
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  // console.log(form);

  const submitChange = async (e) => {
    e.preventDefault();
    try {

      const res = await axios.post('http://localhost:5000/api/complaint/', form);
      console.log(res.data);
      alert("Submitted Successfully :>")
      setForm({
        name: '',
        description: '',
        userId,
        status: 'N'
      })
    }
    catch (err) {
      alert("Sorry! Server Down :(");
      console.log(err);
    }
    handleFetch();
  }

  // fetch data
  const [data, setData] = useState([])
  const handleFetch = async () => {
    const res = await axios.get(`http://localhost:5000/api/complaint/${userId}`);
    console.log(res.data);
    setData(res.data);
  }

  useEffect(() => {
    handleFetch();
  }, [])

  return (
    <>
      <div className="row m-0 px-2">
        <div className="container p-0">
          <div className="row m-0 d-flex align-items-center justify-content-center">
            <div className="col-sm-5 p-0 position-relative rounded-4 mt-5 outer">
              <form className='position-absolute top-0 start-0 m-1 p-2 z-2 rounded-4 d-flex flex-column' method='post' onSubmit={submitChange}>
                <h2 class="text-dark text-center fw-semibold ls-lg">Add Complaints:</h2>
                <select name="name" id="" className='d-block w-100 my-3 py-2 form-control border-dark' onChange={handleChange}>
                  <option>Select Complaint Type</option>
                  {complaint.map((item) => (
                    <option>{item.name}</option>
                  ))}
                </select>
                <div className="inputBox position-relative">
                  <textarea id='description' type="text" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='description' value={form.description} onChange={handleChange} ></textarea>
                  <label htmlFor='description' class="position-absolute text-success ms-3">Description</label>
                </div>
                <input type="submit" value="Submit" class="rounded-3 py-2 fs-5 border-0 bg-success cursor-pointer mt-2 fw-semibold text-light"></input>
              </form>
            </div>
          </div>
        </div>
        <div className="col-sm-12 position-relative bottom-2 bg-light rounded-5 border-2 border-dark border mb-5 py-5">
          <h3>Complaint Details </h3>
          <table className=' table-bordered w-100 my-5'>
            <thead>
              <tr className='back-color text-light text-center'>
                <th className='py-2'>S No.</th>
                <th>Complaint Type</th>
                <th>Description</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className='text-center'>
              {data.map((item, i) => (
                <tr key={item._id}>
                  <td>{i + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>{item.updatedAt}</td>
                  <td><span className='badge rounded-pill text-bg-success'>{(item.status == 'N') ? "Not Processed" : ((item.status == 'P') ? "Pending" : "Solved")}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default Complaint

// <div className="col-sm-12 rounded-5 bg-light border-2 border-dark border mt-5 py-5">
//           <h3>ADD Complaints : </h3>
//           <form method='post' onSubmit={submitChange}>
//             <label htmlFor="" className='ms-5 fw-bold my-3'>Complaint Type</label>
//             <select name="name" className='form-control w-50 ms-5' onChange={handleChange}>
//               <option>Select Complaint Type</option>
//               {complaint.map((item) => (
//                 <option>{item.name}</option>
//               ))}
//             </select>
//             <input type='text' name="description" id="" className='d-block w-50 ms-5 my-5' placeholder='Description' value={form.description} onChange={handleChange} />

//             <input type="submit" className='border-0 back-color ms-5 py-2 px-5 rounded-4 text-light button' />
//           </form>
//         </div>
