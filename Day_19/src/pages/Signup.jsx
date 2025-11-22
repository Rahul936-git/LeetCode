import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useNavigate } from 'react-router';
import {registerUser} from '../authSlice'
import { useEffect, useState } from 'react';

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is to weak")
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const {register,handleSubmit,formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated,navigate]);

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="min-h-screen flex flex-col justify-center items-center gap-y-2 gap-x-1">
      <div className="flex flex-col justify-center items-center rounded-2xl p-15 gap-y-5 bg-emerald-300">

        <h1 className="text-3xl font-bold rounded-2xl p-2 text-gray-900 bg-blue-400">SignUp</h1>

        <input {...register('firstName')}
          type="text" placeholder="Enter Firstname" className="p-1 rounded text-black bg-amber-300" />
        {errors.firstName && <pre className="text-red-500">{errors.firstName.message}</pre>}

        <input {...register('emailId')}
          type="text" placeholder="Enter emailId" className="p-1 rounded text-black bg-amber-300" />
        {errors.emailId && <pre className="text-red-500">{errors.emailId.message}</pre>}

        {/* Password Input with Toggle */}
        <div className="relative">
          <input {...register('password')}
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className="p-1 rounded text-black bg-yellow-400 pr-10" />

          {/* Password Toggle Button */}
          <button
            type="button"
            className="absolute right-2 top-1/2 transform -translate-y-1/2"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              // Eye Open SVG
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            ) : (
              // Eye Closed SVG
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            )}
          </button>
        </div>
        {errors.password && <pre className="text-red-500">{errors.password.message}</pre>}

        {/* Submit Button */}
        <button type="submit" className={`btn btn-lg bg-blue-800 text-white rounded-2xl
        ${loading ? 'loading' : ''}`}
        disabled={loading}>
        {loading ? "Signing Up..." : "Sign Up"}
        </button>

        <div><span className='text-black'>Already have an account ? <NavLink to="/Login" className="link-primary font-bold">Login</NavLink></span></div>

      </div>
    </form>
  );
}

export default Signup;



