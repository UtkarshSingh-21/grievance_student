import { useEffect, useState } from "react";
import { API } from "../api";

function Dashboard() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ title:"", description:"", category:"Hostel" });

  const token = localStorage.getItem("token");

  const getData = async () => {
    const res = await API.get("/grievances", {
      headers: { Authorization: token }
    });
    setList(res.data);
  };

  const addData = async () => {
    await API.post("/grievances", form, {
      headers: { Authorization: token }
    });
    getData();
  };

  useEffect(()=>{ getData(); }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={() => {
        localStorage.removeItem("token");
        window.location.reload();
      }}>
        Logout
      </button>

      <br /><br />

      <input placeholder="Title" onChange={(e)=>setForm({...form,title:e.target.value})}/>
      <input placeholder="Description" onChange={(e)=>setForm({...form,description:e.target.value})}/>
      <button onClick={addData}>Add</button>

      <ul>
        {list.map((g)=>(
          <li key={g._id}>{g.title} - {g.status}</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;