import React from 'react';

export default function DocumentDetails() {
  const document = {
    title: 'Database Management System Notes',
    category: 'Notes',
    semester: 'Semester 4',
    fileType: 'PDF',
    fileSize: '2.8 MB',
    uploadedBy: 'Admin',
    uploadDate: '03 July 2026',
    description: 'Complete DBMS notes covering ER models, normalization, SQL, transactions and indexing.',
    previewUrl: '#',
    downloadUrl: '#'
  };

  return (
    <div style={{maxWidth:'900px',margin:'30px auto',padding:'20px',fontFamily:'Arial'}}>
      <h1>Document Details</h1>

      <div style={{border:'1px solid #ddd',borderRadius:'10px',padding:'20px'}}>
        <h2>{document.title}</h2>
        <p><b>Category:</b> {document.category}</p>
        <p><b>Semester:</b> {document.semester}</p>
        <p><b>File Type:</b> {document.fileType}</p>
        <p><b>File Size:</b> {document.fileSize}</p>
        <p><b>Uploaded By:</b> {document.uploadedBy}</p>
        <p><b>Upload Date:</b> {document.uploadDate}</p>

        <h3>Description</h3>
        <p>{document.description}</p>

        <h3>PDF Preview</h3>
        <div style={{
          height:'350px',
          border:'1px dashed #888',
          display:'flex',
          justifyContent:'center',
          alignItems:'center',
          marginBottom:'20px'
        }}>
          PDF Preview Area (Replace with iframe or react-pdf)
        </div>

        <button onClick={() => alert('Preview document')} style={{marginRight:'10px'}}>
          View
        </button>

        <a href={document.downloadUrl} download>
          <button>Download</button>
        </a>
      </div>
    </div>
  );
}
