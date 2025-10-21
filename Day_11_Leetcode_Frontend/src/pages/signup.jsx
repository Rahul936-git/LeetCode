import { useForm } from "react-hook-form";

function Signup(){

          const {
                    register,handleSubmit,formState:{errors },
          } = useForm();

          const submittedData = (data)=>{
                    console.log(data)
          }

          return (
                    <form onSubmit={handleSubmit(submittedData)}  className="min-h-screen flex flex-col justify-center items-center gap-y-2 gap-x-1">
                    {/* <form onSubmit={handleSubmit((data) => console.log(data))}> */}

                              <input {...register('firstName')} 
                              type="text" placeholder="Enter Firstname"/>
                              
                              <input {...register('emailId')}                               
                              type="text" placeholder="Enter emailId"/>

                              <input {...register('firstName')} 
                              type="password" placeholder="Enter password"/>

                              <button type="submit" className="btn btn-lg">Submit</button>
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