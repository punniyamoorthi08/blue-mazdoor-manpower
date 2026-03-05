import { useEffect, useState } from "react";
import axios from "axios";
// import "./dashboard.css";

function CandidateDashboard() {
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get("http://localhost:5000/submissions");
      setCandidates(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCandidates = candidates.filter((c) =>
    c.fullName.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
        <p>Loading Candidates...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>HR Dashboard</h2>
        <ul>
          <li className="active">Candidates</li>
          <li>Applications</li>
          <li>Reports</li>
        </ul>
      </div>

      {/* Main content */}
      <div className="main">

        <div className="header">
          <h2>Candidate List</h2>

          <input
            type="text"
            placeholder="Search candidate..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-card">

          <table className="candidate-table">

            <thead>
              <tr>
                <th>Name</th>
                <th>Gender</th>
                <th>DOB</th>
                <th>Education</th>
                <th>Experience</th>
                <th>Job Category</th>
                <th>Location</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>

            <tbody>
              {filteredCandidates.map((c, index) => (
                <tr key={index}>
                  <td>{c.fullName}</td>
                  <td>{c.gender}</td>
                  <td>{c.dob}</td>
                  <td>{c.education.join(", ")}</td>
                  <td>{c.experience}</td>
                  <td>{c.jobCategory.join(", ")}</td>
                  <td>{c.location}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}

export default CandidateDashboard;