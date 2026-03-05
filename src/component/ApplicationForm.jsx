// ApplicationForm.jsx
import React, { useState } from "react";
import "./ApplicationForm.css";
import axios from "axios";

export default function ApplicationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    gender: "",
    dob: "",
    education: [],
    experience: "",
    jobCategory: [],
    location: "",
    phone: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      const arr = formData[name] || [];
      if (checked) {
        setFormData({ ...formData, [name]: [...arr, value] });
      } else {
        setFormData({ ...formData, [name]: arr.filter((v) => v !== value) });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };



const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/submit-form",
      formData
    );

    console.log(response.data);

    // Show success popup
    setSubmitted(true);

    // Reset form
    setFormData({
      fullName: "",
      gender: "",
      dob: "",
      education: [],
      experience: "",
      jobCategory: [],
      location: "",
      phone: "",
      email: "",
    });

    setTimeout(() => setSubmitted(false), 4000);
  } catch (error) {
    console.error("Error submitting form:", error);
  }
};

  return (
    <div className="app-form-container">
      <div className="app-form-card">
        {/* Banner */}
        <div className="app-form-banner">
         
          <h1>Blue Mazdoor Manpower</h1>
          <p>SOUTH DISTRICT STUDENT JOB APPLICATION FORM</p>
          <p>Email: bluemazdoor@gmail.com | Phone: 93444 41039 / 99627 78707</p>
          <p>74, B1, 1st Floor, Natarajan Salai, Thirumalai Nagar, Ramapuram, Chennai - 600089</p>
        </div>

        {/* Form */}
        <div style={{ padding: "32px" }}>
{submitted && (
  <>
    <div className="popup-overlay"></div>
    <div className="success-popup">
      ✅ Application submitted successfully!
    </div>
  </>
)}
          <form onSubmit={handleSubmit}>

            {/* Applicant Details */}
            <div className="app-form-section">
              <h2>Applicant Details</h2>

              <label className="app-form-label">1. Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="app-form-input"
              />

              <label className="app-form-label">2. Gender *</label>
              <div>
                {["Male", "Female"].map((g) => (
                  <label key={g} className="option-label">
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      checked={formData.gender === g}
                      onChange={handleChange}
                      className="app-form-radio"
                    />
                    {g}
                  </label>
                ))}
              </div>

              <label className="app-form-label">3. Date of Birth *</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
                className="app-form-input"
              />

              <label className="app-form-label">4. Educational Qualification</label>
              <div>
                {["10th Standard", "12th Standard", "Diploma", "Degree", "Postgraduate"].map((item) => (
                  <label key={item} className="option-label">
                    <input
                      type="checkbox"
                      name="education"
                      value={item}
                      checked={formData.education.includes(item)}
                      onChange={handleChange}
                      className="app-form-checkbox"
                    />
                    {item}
                  </label>
                ))}
              </div>

              <label className="app-form-label">5. Experience Level *</label>
              <div>
                {["Fresher", "Experienced"].map((item) => (
                  <label key={item} className="option-label">
                    <input
                      type="radio"
                      name="experience"
                      value={item}
                      checked={formData.experience === item}
                      onChange={handleChange}
                      className="app-form-radio"
                    />
                    {item}
                  </label>
                ))}
              </div>

              <label className="app-form-label">6. Expected Job Category</label>
              <div>
                {[
                  "Accounts", "IT", "HR", "Banking & Finance", "Administration",
                  "Sales", "Marketing", "Customer Service", "Digital Marketing",
                  "Data Entry", "Office Assistant"
                ].map((item) => (
                  <label key={item} className="option-label">
                    <input
                      type="checkbox"
                      name="jobCategory"
                      value={item}
                      checked={formData.jobCategory.includes(item)}
                      onChange={handleChange}
                      className="app-form-checkbox"
                    />
                    {item}
                  </label>
                ))}
              </div>

              <label className="app-form-label">7. Preferred Job Location *</label>
              <div>
                {["Local", "Other Districts", "Other States", "Abroad"].map((item) => (
                  <label key={item} className="option-label">
                    <input
                      type="radio"
                      name="location"
                      value={item}
                      checked={formData.location === item}
                      onChange={handleChange}
                      className="app-form-radio"
                    />
                    {item}
                  </label>
                ))}
              </div>

              <label className="app-form-label">8. Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="app-form-input"
              />

              <label className="app-form-label">9. Email ID *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="app-form-input"
              />
            </div>

            <div style={{ textAlign: "center", marginTop: "32px" }}>
              <button type="submit" className="app-form-submit">
                Submit Application
              </button>
            </div>
            <p>*if you are the admin you will be see the candidate list <a href="/candidates">click here  </a></p>
          </form>
        </div>
      </div>
    </div>
  );
}