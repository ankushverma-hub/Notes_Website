import React from "react";

export default function Dashboard(){
  const stats=[
    {title:"Documents",value:120},
    {title:"Categories",value:12},
    {title:"Downloads",value:1540},
    {title:"Students",value:350},
  ];
  return (
    <div style={{fontFamily:"Arial",padding:"20px"}}>
      <h1>Admin Dashboard</h1>
      <div style={{display:"grid",gridTemplateColumns":"repeat(auto-fit,minmax(180px,1fr))",gap:"16px"}}>
        {stats.map(s=>(
          <div key={s.title} style={{border:"1px solid #ccc",borderRadius:"8px",padding:"16px"}}>
            <h3>{s.title}</h3>
            <h2>{s.value}</h2>
          </div>
        ))}
      </div>
      <h2 style={{marginTop:"30px"}}>Quick Actions</h2>
      <button>Upload Document</button>{" "}
      <button>Create Category</button>{" "}
      <button>Manage Documents</button>
      <table style={{width:"100%",marginTop:"20px",borderCollapse":"collapse"}}>
        <thead><tr><th>Title</th><th>Category</th><th>Semester</th><th>Actions</th></tr></thead>
        <tbody>
          <tr><td>DBMS Notes</td><td>Notes</td><td>Semester 4</td><td>Edit | Delete</td></tr>
          <tr><td>Python PPT</td><td>PPT</td><td>Semester 2</td><td>Edit | Delete</td></tr>
        </tbody>
      </table>
    </div>
  )
}
