


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Table = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8081/')
      .then(res => {
        console.log("API response:", res.data);
        if (Array.isArray(res.data)) {
          setData(res.data);
        } else if (res.data && Array.isArray(res.data.users)) {
          setData(res.data.users);
        } else {
          setData([]);
        }
      })
      .catch(err => {
        console.log(err);
        setData([]);
      });
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8081/delete/${id}`)
      .then(() => {
        setData(prev => prev.filter(user => user.id !== id));
      })
      .catch(err => console.log(err));
  };

  return (
    <div className='bg-base-100'>
      <div className="max-w-[1000px] mx-auto">
        <h2 className='text-3xl my-3'>MY CRUD</h2>
        <Link to={'/create'} className='btn btn-success mb-2'>Add +</Link>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Password</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
             data.map((d, i) => {
              return(
                <tr key={i}>
                  <td>{d.name}</td>
                  <td>{d.mobile}</td>
                  <td>{d.email}</td>
                  <td>{d.password}</td>
                  <td>
                    <Link to={`/update/${d.id}`} className='btn btn-primary mr-2'>Update</Link>
                    <button onClick={() => handleDelete(d.id)} className='btn bg-red-600 text-white'>Delete</button>
                  </td>
                </tr>
              );
            }) 
          }
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;


