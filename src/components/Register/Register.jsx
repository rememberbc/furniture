import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => password.length >= 6;

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;

    const emailValid = validateEmail(email);
    const passwordValid = validatePassword(password);

    if (!emailValid || !passwordValid) {
      setErrors({
        email: emailValid ? '' : 'give me right email',
        password: passwordValid ? '' : 'Password minimum 6 character',
      });
      return;
    }

    setErrors({ email: '', password: '' });

    console.log('Successfully register:', formData);
    
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form className="card-body" onSubmit={handleSubmit}>
            <div className="form-control">
              <label className="label">
                <span className="label-text">First Name</span>
              </label>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                className="input input-bordered"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Last Name</span>
              </label>
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                className="input input-bordered"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="input input-bordered"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="input input-bordered"
                value={formData.password}
                onChange={handleChange}
                required
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
            </div>

            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary w-[300px] ml-3">
                Register
              </button>
            </div>

            <p className="flex gap-2 mt-2">
              Already have an account?{' '}
              <Link to="/signin">
                <span className="text-yellow-500 hover:underline">Signin</span>
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;













// import React from 'react'
// import { Link } from 'react-router-dom'

// const Register = () => {
//   return (
//     <div className="hero bg-base-200 min-h-screen">
//   <div className="hero-content">
    
//     <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
//       <form className="card-body">
//         <div className="form-control">
//           <label className="label">
//             <span className="label-text">First Name</span>
//           </label>
//           <input type="text" placeholder="First Name" className="input input-bordered" required />
//         </div>
//         <div className="form-control">
//           <label className="label">
//             <span className="label-text">Last Name Name</span>
//           </label>
//           <input type="text" placeholder="Last Name" className="input input-bordered" required />
//         </div>
//         <div className="form-control">
//           <label className="label">
//             <span className="label-text">Email</span>
//           </label>
//           <input type="email" placeholder="email" className="input input-bordered" required />
//         </div>
//         <div className="form-control">
//           <label className="label">
//             <span className="label-text">Password</span>
//           </label>
//           <input type="password" placeholder="password" className="input input-bordered" required />
//           <label className="label">
//             <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
//           </label>
//         </div>
//         <div className="form-control mt-6">
//           <button className="btn btn-primary w-[300px] ml-3">Login</button>
//         </div>
//         <p className='flex gap-2'>Go to <Link to='/signin'><p className='text-yellow-500 hover:underline'>Signin</p></Link></p>
//       </form>
//     </div>
//   </div>
// </div>
//   )
// }

// export default Register