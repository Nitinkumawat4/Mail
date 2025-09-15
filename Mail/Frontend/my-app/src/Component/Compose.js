import React, { useState } from 'react';
import Navbar from './Navbar';

export default function Compose() {
    const [to, setTo] = useState('');
    const [cc, setCC] = useState('');
    const [bcc, setBCC] = useState('');
    const [subject, setSubject] = useState('');
    const [body, setBody] = useState('');
    const [attachments, setAttachments] = useState([]);
    const [ccDisabled, setCCDisabled] = useState(false); // State to manage CC input disabling
  
    const handleToChange = (e) => {
      setTo(e.target.value);
    };
  
    const handleCCChange = (e) => {
      setCC(e.target.value);
    };
  
    const handleBCCChange = (e) => {
      setBCC(e.target.value);
    };
  
    const handleSubjectChange = (e) => {
      setSubject(e.target.value);
    };
  
    const handleBodyChange = (e) => {
      setBody(e.target.value);
    };
  
    const handleAttachmentChange = (e) => {
      const files = Array.from(e.target.files);
      setAttachments([...attachments, ...files]);
      setCCDisabled(true); // Disable CC input
    };
  
    const handleRemoveAttachment = (index) => {
      const newAttachments = attachments.filter((_, i) => i !== index);
      setAttachments(newAttachments);
      if (attachments.length === 1) { // If no attachments left, enable CC input
        setCCDisabled(false);
      }
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
      // Logic to send the email
      console.log('Sending email:', { to, cc, bcc, subject, body, attachments });
      // Reset fields after submission
      setTo('');
      setCC('');
      setBCC('');
      setSubject('');
      setBody('');
      setAttachments([]);
      setCCDisabled(false); // Enable CC input
    };
  
  
  return (
    <>
    <Navbar/>
    <div className="compose-email-container mt-5">
      <h2 className="compose-email-heading">New Message</h2>
      <form onSubmit={handleSubmit} className="compose-email-form">
        <div className="form-group">
          <label htmlFor="to">To:</label>
          <input type="text" id="to" value={to} className="custom-input" onChange={handleToChange} />
        </div>
        <div className="form-group">
          <label htmlFor="cc">CC:</label>
          <input type="text" id="cc" value={cc} className="custom-input" onChange={handleCCChange} disabled={ccDisabled} />
        </div>
        <div className="form-group">
          <label htmlFor="bcc">BCC:</label>
          <input type="text" id="bcc" value={bcc} className="custom-input" onChange={handleBCCChange} />
        </div>
        <div className="form-group">
          <label htmlFor="subject">Subject:</label>
          <input type="text" id="subject" value={subject} className="custom-input" onChange={handleSubjectChange} />
        </div>
        <div className="form-group">
          <label htmlFor="body">Message:</label>
          <textarea id="body" value={body} className="custom-input" onChange={handleBodyChange} />
        </div>
        <div className="form-group">
          <label htmlFor="attachments">Attachments:</label>
          <input type="file" id="attachments" multiple onChange={handleAttachmentChange} />
        </div>
        <div>
          {attachments.map((file, index) => (
            <div key={index} className="attachment-item">
              <span>{file.name}</span>
              <button type="button" onClick={() => handleRemoveAttachment(index)}>Remove</button>
            </div>
          ))}
        </div>
        <button type="submit" className="send-button">Send</button>
      </form>
    </div>
    </>
  )
}
