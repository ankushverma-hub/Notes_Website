import React, { useState } from 'react';

export default function StudentHome() {
  const [search, setSearch] = useState('');

  const documents = [
    { id: 1, title: 'DBMS Notes', semester: 'Semester 4', category: 'Notes' },
    { id: 2, title: 'Python Lab Manual', semester: 'Semester 2', category: 'Lab Manual' },
    { id: 3, title: 'Operating System PPT', semester: 'Semester 5', category: 'Presentation' },
    { id: 4, title: 'Previous Question Paper', semester: 'Semester 6', category: 'Question Paper' }
  ];

  const filtered = documents.filter(d =>
    d.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{fontFamily:'Arial',padding:'20px'}}>
      <h1>Student Document Portal</h1>

      <input
        type="text"
        placeholder="Search documents..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        style={{padding:'10px',width:'100%',maxWidth:'400px',marginBottom:'20px'}}
      />

      <table style={{width:'100%',borderCollapse:'collapse'}} border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Semester</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(doc=>(
            <tr key={doc.id}>
              <td>{doc.title}</td>
              <td>{doc.category}</td>
              <td>{doc.semester}</td>
              <td>
                <button onClick={()=>alert('Preview Document')}>
                  View
                </button>
                {' '}
                <button onClick={()=>alert('Download Started')}>
                  Download
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
