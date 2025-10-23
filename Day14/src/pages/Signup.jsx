import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import {registerUser} from '../authSlice'
import { useEffect } from 'react';

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is to weak")
});

function Signup() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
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
      {/* <form onSubmit={handleSubmit((data) => console.log(data))}> */}

      <div className="flex flex-col justify-center items-center  rounded-2xl p-15 gap-y-5 bg-emerald-300">

        <h1 className="text-3xl font-bold rounded-2xl  p-2 text-gray-900 bg-blue-400">SignUp</h1>

        <input {...register('firstName')}
          type="text" placeholder="Enter Firstname" className=" p-1 rounded text-black bg-amber-300" />
        {errors.firstName && <pre className="text-red-500">{errors.firstName.message}</pre>}

        <input {...register('emailId')}
          type="text" placeholder="Enter emailId" className=" p-1 rounded text-black bg-amber-300" />
        {errors.emailId && <pre className="text-red-500">{errors.emailId.message}</pre>}

        <input {...register('password')}
          type="password" placeholder="Enter password" className=" p-1 rounded text-black bg-yellow-400" />
        {errors.password && <pre className="text-red-500">{errors.password.message}</pre>}

        <button type="submit" className="btn btn-lg  bg-blue-800 text-white rounded-2xl">Submit</button>

      </div>

    </form>

  );
}

export default Signup;



