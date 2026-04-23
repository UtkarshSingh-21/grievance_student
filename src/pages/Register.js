import { useState } from "react";
import { API } from "../api";

function Register() {
  const [data, setData] = useState({ name:"", email:"", password:"" });

  const handleRegister = async () => {
    try {
      await API.post("/register", data);
      alert("Registered Successfully");
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
      <input placeholder="Email" onChange={(e)=>setData({...data,email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={(e)=>setData({...data,password:e.target.value})}/>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;