import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { Link } from 'react-router'

const DiscussionForum = () => {
    const userId = localStorage.getItem('id')
    const [form, setForm] = useState({
        question: '',
        userId
    })
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })

    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/message/question', form)
            alert("Msg Sended");
            console.log(res.data)
            handlefetch()
        } catch (er) {
            console.log(er);
            alert("Sorry Try Again Later")

        }

    }
    const [data, setData] = useState([]);
    const handlefetch = async () => {
        const res = await axios.get('http://localhost:5000/api/message')
        setData(res.data)
    }
    useEffect(() => {
        handlefetch()
    }, [])
    console.log(form)
    return (
        <div>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-sm-10 mx-auto">
                        <div className="card mt-5">
                            <div className="card-body">
                                <form method='post' onSubmit={handleSubmit} >
                                    <div className="row">
                                        <h2 className='text-center text-success'> <i className='fa-regular fa-comment'></i>Ask a Question</h2>
                                        <div className="col-sm-10 mx-auto">
                                            <div className="inputBox position-relative mt-3">
                                                <textarea id='description' type="text" placeholder=' ' required class="mt-5 w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='question' onChange={handleChange} ></textarea>
                                                <label htmlFor='description' class="position-absolute text-success ms-3 bg-white">Ask Here........</label>
                                            </div>
                                        </div>
                                        <div className="col-sm-3 mx-auto mt-3">
                                            <button type="submit" className='btn btn-outline-success'><i class="fa-solid fa-paper-plane"></i> Send</button>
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
                                    <th className='bg-success text-light'>S. No.</th>
                                    <th className='bg-success text-light'>Student Name</th>
                                    <th className='bg-success text-light'>Email</th>
                                    <th className='bg-success text-light'>Question</th>
                                    <th className='bg-success text-light'>Answer</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((item, i) => (
                                    <tr>
                                        <td>{i + 1}</td>
                                        <td>{item.userId?.name || 'Admin'}</td>
                                        <td>{item.userId?.email || 'Admin'}</td>
                                        <td>{item.question}</td>
                                        <td><Link to={`/dashboard/answer-view/${item._id}`} className='btn btn-success'>View</Link></td>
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

export default DiscussionForum