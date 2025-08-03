import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'


const Update = () => {

    const [name, setName] = useState('')
    const [mobile, setMobile] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword ] = useState('')
    const navigate = useNavigate();
    const {id} = useParams();

    const handleSubmit = (event) =>{
        event.preventDefault();
        axios.put('http://localhost:8081/update/'+id, {name,mobile,email,password})
        .then(res =>{
            navigate('/');
        }).catch(err => console.log(err));
    }

  return (
   <div className="hero min-h-screen bg-base-200">
  <div className="hero-content ">
    
    <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
      <form onSubmit={handleSubmit} className="card-body">
        <h2>Update User</h2>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Name</span>
          </label>
          <input type="text" placeholder="Enter Name" className="input input-bordered" required
           onChange={e => setName(e.target.value)}/>
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input type="email" placeholder="email" className="input input-bordered" required 
          onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Mobile</span>
          </label>
          <input type="text" placeholder="Enter Mobile" className="input input-bordered" required 
          onChange={e => setMobile(e.target.value)}/>
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input type="password" placeholder="password" className="input input-bordered" required 
          onChange={e => setPassword(e.target.value)} />
          
        </div>
        <button className='btn btn-success'>Update</button>
      </form>
    </div>
  </div>
</div>
  )
}

export default Update