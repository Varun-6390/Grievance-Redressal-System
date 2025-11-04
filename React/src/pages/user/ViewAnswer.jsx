import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import {Link} from 'react-router'
import { useParams } from 'react-router'
const ViewAnswer = () => {
  const userId = localStorage.getItem('userId')
  const id = useParams();
  
  const [form , setForm] = useState({
    question:id.id,
    answer:'',
    userId,

  })
  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value})

  }
  const handleSubmit = async(e)=>{
    e.preventDefault();
   try{
     const res = await axios.post('http://localhost:5000/api/message/answer',form)
     alert("Msg Sended");
    //  console.log(res.data)
    handlefetch();
   }catch(er){
    console.log(er);
    alert("Sorry Try Again Later")
    
   }

  }
  const [data , setData] = useState([]);

  const handlefetch = async ()=>{
    const res = await axios.get(`http://localhost:5000/api/message/answer/${id.id}`)
    setData(res.data)
  }
  useEffect(()=>{
    handlefetch()
  },[])
//   console.log(data)
  return (
    <div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-10 mx-auto">
           <div className="card mt-5">
            <div className="card-body">
               <form method='post' onSubmit={handleSubmit} >
              <div className="row">
                <div className="col-sm-10 mx-auto">
                  <textarea type="text" className='form-control' name='answer' placeholder='Post Your Answer........' onChange={handleChange} ></textarea>
                </div>
                <div className="col-sm-4 mx-auto mt-3">
                  <input type="submit" value="Share" className='btn btn-primary' />
                </div>
              </div>
            </form>
            </div>
           </div>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-sm-10 mx-auto">
            <table className='table table-bordered border-dark text-center'>
              <thead>
                <tr>
                  <th>S. No.</th>
                  <th>Posted By</th>
                  <th>Question</th>
                  <th>Answer</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item,i)=>(
                  <tr>
                  <td>{i+1}</td>
                  <td>{item.userId?.name || 'Admin'}</td>
                  <td>{item.question?.question}</td>
                  <td>{item.answer}</td>
                </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewAnswer