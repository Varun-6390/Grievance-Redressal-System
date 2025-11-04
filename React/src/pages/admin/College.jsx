import React, { useEffect, useState } from 'react'
import axios from 'axios'

const College = () => {

    const [form, setForm] = useState({
        name: '',
        description: '',
        status: ''
    })

    const handleDelete = async (id) => {
        if (confirm("Are You Sure?")) {
            const res = await axios.delete(`http://localhost:5000/api/college/${id}`)
            if (res.data == 'Deleted Successfully') {
                alert("Deleted Successfully :>");
                handleFetch();
            }
        }
        else {
            return;
        }
    }

    const [id, setId] = useState({
        id: ''
    });

    const [edit, setEdit] = useState(null)

    const handleChange = (e) => {
        // console.log(e.target.value);
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    // console.log(form);

    const submitChange = async (e) => {
        e.preventDefault();
        try {
            if (edit) {
                const res = await axios.put(`http://localhost:5000/api/college/${id.id}`, form);
                alert("Updated Successfully :>");
                setEdit(null);
            }
            else {
                const res = await axios.post('http://localhost:5000/api/college', form);
                console.log(res.data);
                alert("Submitted Successfully :>")
            }
            setForm({
                name: '',
                description: '',
                status: ''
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
        const res = await axios.get('http://localhost:5000/api/college');
        console.log(res.data);
        setData(res.data);
    }

    useEffect(() => {
        handleFetch();
    }, [])

    const handleEdit = (item) => {
        setForm({
            name: item.name,
            description: item.description,
            status: item.status
        })
        setId({ id: item._id });
        setEdit(true);
    }


    return (
        <>
            <div className="row m-0 px-2">
                <div className="container p-0">
                    <div className="row m-0 d-flex align-items-center justify-content-center">
                        <div className="col-sm-5 p-0 position-relative rounded-4 mt-5 outer">
                            <form className='position-absolute top-0 start-0 m-0 p-2 z-2 rounded-4 d-flex flex-column' method='post' onSubmit={submitChange}>
                                <h2 class="text-dark text-center fw-semibold ls-lg">Add College</h2>
                                <div className="inputBox position-relative mt-3">
                                    <input id='college' type="text" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='name' value={form.name} onChange={handleChange} />
                                    <label htmlFor='college' class="position-absolute text-success ms-3">College Name</label>
                                </div>
                                <select name="status" id="" className='d-block w-100 my-3 py-2 form-control border-dark' value={form.status} onChange={handleChange}>
                                    <option>--Select Status--</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="delete">Delete</option>
                                </select>
                                <div className="inputBox position-relative mt-3">
                                    <textarea id='description' type="text" placeholder=' ' required class=" w-100 p-2 border-0 shadow shadow-none text-dark fs-5" name='description' value={form.description} onChange={handleChange} ></textarea>
                                    <label htmlFor='description' class="position-absolute text-success ms-3">Description</label>
                                </div>
                                
                                <input type="submit" value="Submit" class="rounded-3 py-2 mt-2 fs-5 border-0 bg-success cursor-pointer fw-semibold text-light"></input>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="col-sm-12 bg-light rounded-5 border-2 border-dark border my-5 py-5">
                    <h3>College Details </h3>
                    <table className=' table-bordered w-100 my-5'>
                        <thead>
                            <tr className='back-color text-light text-center'>
                                <th className='py-2'>S No.</th>
                                <th>College</th>
                                <th>Description</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody className='text-center'>
                            {data.map((item, i) => (
                                <tr key={item._id}>
                                    <td>{i + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.description}</td>
                                    <td>{item.createdAt}</td>
                                    <td>{item.status}</td>
                                    <td><button className='btn btn-outline-success' onClick={() => { handleEdit(item) }}><i class="fa-solid fa-pen-to-square"></i></button>  <button className='btn btn-outline-success' onClick={() => { handleDelete(item._id) }}><i class="fa-solid fa-trash"></i></button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default College