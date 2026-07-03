import React from "react";

export default function Home(){
  return (
    <div style={{padding:"2rem",fontFamily:"Arial"}}>
      <h1>Student Document Management System</h1>
      <p>Welcome to the Document Portal.</p>
      <input placeholder="Search documents..." style={{padding:"10px",width:"300px"}} />
      <hr/>
      <h2>Recent Documents</h2>
      <div style={{border:"1px solid #ddd",padding:"1rem",borderRadius:"8px",maxWidth:"500px"}}>
        <h3>Sample PDF</h3>
        <p>Semester 1 • Notes</p>
        <button>View</button>
        <button style={{marginLeft:"10px"}}>Download</button>
      </div>
    </div>
  );
}
