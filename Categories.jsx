import React, { useState } from "react";

export default function Categories() {
  const [name, setName] = useState("");
  const [semester, setSemester] = useState("Semester 1");
  const [categories, setCategories] = useState([
    { id: 1, name: "Notes", semester: "Semester 1" },
    { id: 2, name: "Lab Manual", semester: "Semester 2" },
  ]);

  const addCategory = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCategories([...categories, { id: Date.now(), name, semester }]);
    setName("");
  };

  const removeCategory = (id) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  return (
    <div style={{maxWidth:"900px",margin:"20px auto",fontFamily:"Arial",padding:"20px"}}>
      <h1>Category Management</h1>

      <form onSubmit={addCategory} style={{display:"grid",gap:"12px",marginBottom:"25px"}}>
        <input
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={{padding:"10px"}}
        />

        <select value={semester} onChange={(e)=>setSemester(e.target.value)} style={{padding:"10px"}}>
          <option>Semester 1</option>
          <option>Semester 2</option>
          <option>Semester 3</option>
          <option>Semester 4</option>
          <option>Semester 5</option>
          <option>Semester 6</option>
        </select>

        <button type="submit">Add Category</button>
      </form>

      <table border="1" cellPadding="10" style={{width:"100%",borderCollapse:"collapse"}}>
        <thead>
          <tr>
            <th>#</th>
            <th>Category</th>
            <th>Semester</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c,i)=>(
            <tr key={c.id}>
              <td>{i+1}</td>
              <td>{c.name}</td>
              <td>{c.semester}</td>
              <td>
                <button onClick={()=>alert("Edit functionality can be connected to API.")}>Edit</button>
                {" "}
                <button onClick={()=>removeCategory(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
