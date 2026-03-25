import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [reports, setReports] = useState([]);
  const [formData, setFormData] = useState({ title: '', location: '', description: '' });

  const fetchReports = () => {
    axios.get("http://localhost:8080/api/incidents").then(res => setReports(res.data));
  };

  useEffect(() => { fetchReports(); }, []);

  const submitReport = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/api/incidents", formData).then(() => {
      fetchReports();
      setFormData({ title: '', location: '', description: '' });
    });
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-danger">SafeCity 🛡️</h1>
        <p className="lead">Community Safety & Anonymous Reporting</p>
      </div>

      <div className="row">
        <div className="col-md-5">
          <form className="card p-4 shadow mb-4" onSubmit={submitReport}>
            <h4 className="mb-3">Report an Incident</h4>
            <input className="form-control my-2" placeholder="Incident Type (e.g. Harassment)" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            <input className="form-control my-2" placeholder="Location (e.g. Narapally, Hyderabad)" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} required />
            <textarea className="form-control my-2" placeholder="Describe what happened..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
            <button className="btn btn-danger w-100 mt-2 fw-bold">SUBMIT SECURELY</button>
          </form>

          {/* EMERGENCY SECTION */}
          <div className="card p-3 bg-warning text-dark border-0 shadow-sm">
            <h5>Emergency Resources 🚨</h5>
            <ul className="list-unstyled mb-0">
              <li><strong>Police:</strong> 100</li>
              <li><strong>Women Helpline:</strong> 1091</li>
              <li><strong>Cyber Cell:</strong> 1930</li>
            </ul>
          </div>
        </div>
        
        <div className="col-md-7">
          <h4 className="mb-4">Recent Community Alerts</h4>
          {reports.length === 0 ? <p className="text-muted">No reports yet. Stay safe!</p> : 
            reports.map(r => (
              <div key={r.id} className="card mb-3 p-3 border-start border-danger border-4 shadow-sm">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-1 text-uppercase">{r.title}</h5>
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.location)}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="btn btn-sm btn-outline-primary"
                  >
                    📍 View Map
                  </a>
                </div>
                <p className="text-secondary small mb-1"><strong>Location:</strong> {r.location}</p>
                <p className="mb-0">{r.description}</p>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}

export default App;