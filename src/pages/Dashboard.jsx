import { useNavigate } from "react-router-dom";

const Dashboard = () => {

const navigate = useNavigate();

const handleLogout = ()=>{
navigate("/");
};

return(

<div className="flex h-screen flex-col items-center justify-center bg-[#141414] text-white">

<h1 className="text-4xl font-bold mb-4 animate-bounce">
Welcome to Netflix 🎬
</h1>

<p className="text-gray-400 mb-6">
You have successfully logged in
</p>

<button
onClick={handleLogout}
className="rounded border px-6 py-2 hover:bg-white hover:text-black"
>
Logout
</button>

</div>

);

};

export default Dashboard;