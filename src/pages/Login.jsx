import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Login = () => {

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [error,setError] = useState("");
const [loading,setLoading] = useState(false);
const [show,setShow] = useState(false);

const navigate = useNavigate();

const handleSubmit = async(e)=>{
e.preventDefault();

setError("");

if(!email || !password){
setError("Please fill all fields");
return;
}

try{

setLoading(true);

const res = await axios.post("http://localhost:5000/api/login",{
email,
password
});

if(res.data.success){
navigate("/dashboard");
}

}catch(err){
setError("Invalid email or password");
}
finally{
setLoading(false);
}

};

return(

<div className="relative h-screen w-full">

{/* Background */}
<div className="absolute inset-0 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d8c7-e6e8-409e-80e0-7df87ebe8538/f6d74d41-d9c8-43a3-8e4f-441feff5c1a9/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center">

<div className="absolute inset-0 bg-black/70"></div>

</div>

{/* Card */}
<div className="relative flex h-full items-center justify-center">

<motion.div
initial={{opacity:0, y:40}}
animate={{opacity:1, y:0}}
transition={{duration:0.6}}
className="w-[420px] rounded bg-black/75 p-12 shadow-2xl backdrop-blur"
>

<h1 className="mb-8 text-4xl font-bold text-white">
Sign In
</h1>

<form onSubmit={handleSubmit} className="flex flex-col gap-5">

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="rounded bg-[#333] p-4 text-white outline-none focus:ring-2 focus:ring-red-500"
/>

<div className="relative">

<input
type={show ? "text":"password"}
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full rounded bg-[#333] p-4 text-white outline-none focus:ring-2 focus:ring-red-500"
/>

<button
type="button"
onClick={()=>setShow(!show)}
className="absolute right-4 top-4 text-gray-300 text-sm"
>
{show ? "Hide":"Show"}
</button>

</div>

{error && (
<p className="text-red-500 animate-pulse">{error}</p>
)}

<button
className="rounded bg-red-600 py-3 font-bold text-white hover:bg-red-700 transition"
>
{loading ? "Signing in..." : "Sign In"}
</button>

</form>

</motion.div>

</div>

</div>

);

};

export default Login;