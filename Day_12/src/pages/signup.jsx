import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'; // or 'zod/v4'

const signUpSchema = z.object({
          firstName:z.string().min(3,"Name should contain atleast 3 char"),
          emailId: z.string().email("invalid email"),
          password: z.string().min(8,"password should be atleast 8 char")
})

function Signup(){

          const {register,handleSubmit,formState:{errors },} = useForm({resolver:zodResolver(signUpSchema)});

          const submittedData = (data)=>{
                    console.log(data)
          }

          return (
                    <form onSubmit={handleSubmit(submittedData)}  className="min-h-screen flex flex-col justify-center items-center gap-y-2 gap-x-1">
                    {/* <form onSubmit={handleSubmit((data) => console.log(data))}> */}

                    <div className="flex flex-col justify-center items-center  rounded-2xl p-15 gap-y-5 bg-emerald-300">

                              <h1 className="text-3xl font-bold rounded-2xl  p-2 text-gray-900 bg-blue-400">SignUp</h1>

                              <input {...register('firstName')}
                              type="text" placeholder="Enter Firstname" className=" p-1 rounded text-black bg-amber-300" />
                              {errors.firstName && <pre className="text-red-500">{errors.firstName.message}</pre>}

                              <input {...register('emailId')}
                              type="text" placeholder="Enter emailId" className=" p-1 rounded text-black bg-amber-300"/>
                              {errors.emailId && <pre className="text-red-500">{errors.emailId.message}</pre>}

                              <input {...register('password')}
                              type="password" placeholder="Enter password" className=" p-1 rounded text-black bg-yellow-400"/>
                              {errors.password && <pre className="text-red-500">{errors.password.message}</pre>}

                              <button type="submit" className="btn btn-lg  bg-blue-800 text-white rounded-2xl">Submit</button>

                    </div>

                    </form>

          )
}

// import { useState } from "react";

// function Signup(){

//           const [name,setname] = useState('');
//           const [email,setemail] = useState('');
//           const [password,setpassword] = useState('');

//           const handleSubmit = (e)=>{

//                     e.preventDefault();

//                     console.log(name,email,password);

//                     // validation

//                     // submit the from

//                     // submit Backend
//           }



//           return (
//             <>
//             <form onSubmit={handleSubmit} className="min-h-screen flex flex-col justify-center items-center gap-y-2">
//                     <input type="text" value={name} placeholder="Enter your Firstname" onChange={(e)=>setname(e.target.value)}></input>
//                     <input type="text" value={email} placeholder="Enter your EmailId" onChange={(e)=>setemail(e.target.value)}></input>
//                     <input type="password" value={password} placeholder="Enter your password" onChange={(e)=>setpassword(e.target.value)}></input>

//                     <button type="submit">Submit</button>
//             </form>
//             </>
//           )
// }

export default Signup;