
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '', general: '' });
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Validation functions
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => password.length >= 6;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setErrors({ email: '', password: '', general: '' });

    let emailError = '';
    let passwordError = '';

    if (!validateEmail(email)) {
      emailError = 'Please enter a valid email.';
    }

    if (!validatePassword(password)) {
      passwordError = 'Password must be at least 6 characters.';
    }

    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError, general: '' });
      return;
    }

    // If validation passes
    try {
      setLoading(true);

      // 👇 Optional: Replace with your real API
      const response = await axios.post('http://localhost:8081/login', {
        email,
        password
      });

      // Success login logic (token, user redirect, etc.)
      setSuccess('Login successful!');
      setEmail('');
      setPassword('');
      navigate('/dashboard'); // or wherever
    } catch (error) {
      setErrors({
        ...errors,
        general: 'Invalid email or password. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form className="card-body" onSubmit={handleSubmit}>
            <h2 className="text-xl font-bold text-center mb-2">Sign In</h2>

            {errors.general && (
              <p className="text-red-500 text-sm text-center">{errors.general}</p>
            )}
            {success && (
              <p className="text-green-600 text-sm text-center">{success}</p>
            )}

            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="input input-bordered"
                required
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input input-bordered"
                required
              />
              {errors.password && (
                <p className="text-red-500 text-sm">{errors.password}</p>
              )}
              <label className="label">
                <a href="#" className="label-text-alt link link-hover">
                  Forgot password?
                </a>
              </label>
            </div>

            <div className="form-control mt-6">
              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>

            <p className="text-center text-sm mt-2">
              Don't have an account?{' '}
              <Link to="/register" className="text-yellow-600 hover:underline">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signin;



// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';

// const Signin = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [errors, setErrors] = useState({ email: '', password: '', general: '' });

  
//   const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//   const validatePassword = (password) => password.length >= 6;

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     let emailError = '';
//     let passwordError = '';


//     if (!validateEmail(email)) {
//       emailError = 'give me right email';
//     }

   
//     if (!validatePassword(password)) {
//       passwordError = 'minimum password 6 character';
//     }


//     if (!emailError && !passwordError) {
//       console.log('login successfully:', { email, password });
   
//       setErrors({ email: '', password: '', general: '' });
//     } else {
//       setErrors({ email: emailError, password: passwordError, general: '' });
//     }
//   };

//   return (
//     <div className="hero bg-base-200 min-h-screen">
//       <div className="hero-content">
//         <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
//           <form className="card-body" onSubmit={handleSubmit}>
//             <div className="form-control">
//               <label className="label">
//                 <span className="label-text">Email</span>
//               </label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Enter Email"
//                 className="input input-bordered"
//                 required
//               />
//               {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
//             </div>

//             <div className="form-control">
//               <label className="label">
//                 <span className="label-text">Password</span>
//               </label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="password"
//                 className="input input-bordered"
//                 required
//               />
//               {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
//               <label className="label">
//                 <a href="#" className="label-text-alt link link-hover">
//                   Forgated password?
//                 </a>
//               </label>
//             </div>

//             <div className="form-control mt-6">
//               <button type="submit" className="btn btn-primary w-[300px] mx-auto">
//                 login
//               </button>
//             </div>

//             <p className="flex gap-2 mt-2">
//               Do not account? <Link to="/register"><span className="hover:underline text-yellow-600">Register</span></Link>
//             </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signin;















// // import React from 'react'
// // import { Link } from 'react-router-dom'

// // const Signin = () => {


// //    const form = document.getElementById('loginForm');
// //         const emailInput = document.getElementById('email');
// //         const passwordInput = document.getElementById('password');
// //         const mobileInput = document.getElementById('mobile');
// //         const submitBtn = document.getElementById('submitBtn');
// //         const submitText = document.getElementById('submitText');
// //         const loadingSpinner = document.getElementById('loadingSpinner');
// //         const togglePassword = document.getElementById('togglePassword');
       
// //         // Status indicators
// //         const emailStatus = document.getElementById('emailStatus');
// //         const mobileStatus = document.getElementById('mobileStatus');
       
// //         // Error elements
// //         const emailError = document.getElementById('emailError');
// //         const passwordError = document.getElementById('passwordError');
// //         const mobileError = document.getElementById('mobileError');
// //         const generalError = document.getElementById('generalError');
// //         const successMessage = document.getElementById('successMessage');
       
// //         // Validation functions
// //         function validateEmail(email) {
// //             const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //             return emailRegex.test(email);
// //         }
       
// //         function validatePassword(password) {
// //             return password.length >= 6;
// //         }
       
// //         function validateMobile(mobile) {
// //             const mobileRegex = /^[\+]?[1-9][\d]{0,15}$/;
// //             const cleanMobile = mobile.replace(/[\s\-\(\)]/g, '');
// //             return mobileRegex.test(cleanMobile) && cleanMobile.length >= 10;
// //         }

// //         const handleSubmit = (e) =>{

// //         }

  
// //   return (
// //     <div className="hero bg-base-200 min-h-screen">
// //   <div className="hero-content">
   
// //     <div onChange={handleSubmited} className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
// //       <form className="card-body">
// //         <div onClick={validateEmail} className="form-control">
// //           <label className="label">
// //             <span className="label-text">Email</span>
// //           </label>
// //           <input type="email" placeholder="email" className="input input-bordered" required />
// //         </div>
// //         <div onClick={validatePassword} className="form-control">
// //           <label className="label">
// //             <span className="label-text">Password</span>
// //           </label>
// //           <input type="password" placeholder="password" className="input input-bordered" required />
// //           <label className="label">
// //             <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
// //           </label>
// //         </div>
// //         <div className="form-control mt-6">
// //           <button className="btn btn-primary w-[300px] ml-3 mx-auto">Login</button>
         
// //         </div>
// //         <p className='flex gap-2'>Plese<Link to='/register'><p className='hover:underline text-yellow-600'>register</p></Link></p>
// //       </form>
// //     </div>
// //   </div>
// // </div>
// //   )
// // }

// // export default Signin




