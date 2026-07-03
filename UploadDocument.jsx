import React, { useState } from 'react';

export default function UploadDocument() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Notes',
    semester: 'Semester 1'
  });
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please select a document.');
      return;
    }
    alert('Document uploaded successfully! (Connect this to your backend API)');
  };

  return (
    <div style={{maxWidth:'700px',margin:'30px auto',fontFamily:'Arial',padding:'20px'}}>
      <h1>Upload Document</h1>

      <form onSubmit={handleSubmit} style={{display:'grid',gap:'15px'}}>
        <input
          name="title"
          placeholder="Document Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          rows="4"
          placeholder="Document Description"
          value={form.description}
          onChange={handleChange}
        />

        <select name="category" value={form.category} onChange={handleChange}>
          <option>Notes</option>
          <option>Assignment</option>
          <option>Lab Manual</option>
          <option>PPT</option>
          <option>Question Paper</option>
        </select>

        <select name="semester" value={form.semester} onChange={handleChange}>
          <option>Semester 1</option>
          <option>Semester 2</option>
          <option>Semester 3</option>
          <option>Semester 4</option>
          <option>Semester 5</option>
          <option>Semester 6</option>
        </select>

        <input
          type="file"
          accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.png,.jpg,.jpeg"
          onChange={(e)=>setFile(e.target.files[0])}
        />

        <button type="submit">Upload Document</button>
      </form>
    </div>
  );
}
