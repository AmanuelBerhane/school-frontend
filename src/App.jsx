import { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    studentName: '',
    parentEmail: '',
    grade: 'grade-9',
    birthDate: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const scrollToRegistration = () => {
    const registrationSection = document.getElementById('registration');
    if (registrationSection) {
      registrationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <div className="logo">
          St. <span>Crescent</span> High
        </div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#life">Life at St. Crescent</a>
          <a href="#location">Find Us</a>
          <button className="btn-register" onClick={scrollToRegistration}>
            Register a Student
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="hero-content">
            <span className="hero-tag">Enrolling for High School 2026</span>
            <h1>Premier Secondary Education for Future Leaders</h1>
            <p>
              St. Crescent High School offers a rigorous academic foundation,
              competitive athletics, and diverse extracurriculars to prepare students
              for the world's top universities.
            </p>
            <div className="hero-actions">
              <button className="btn-register" onClick={scrollToRegistration}>
                Apply Today
              </button>
            </div>
          </div>
        </section>

        {/* Life at St. Crescent (Video & Info) */}
        <section id="life" className="info-section">
          <div className="info-content">
            <div className="info-text">
              <h2>Experience Excellence</h2>
              <p>
                From advanced science labs to professional sports facilities, our campus
                is designed to bring out the best in every student.
              </p>
              <div className="features">
                <div className="feature">
                  <span className="feature-icon">�</span>
                  <div>
                    <h3>Elite Athletics</h3>
                    <p>State champion soccer and basketball programs.</p>
                  </div>
                </div>
                <div className="feature">
                  <span className="feature-icon">🔬</span>
                  <div>
                    <h3>STEM Innovation</h3>
                    <p>Robotics, AI, and advanced sciences for high schoolers.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="media-box">
              <div className="video-container">
                <iframe
                  width="100%"
                  height="315"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="School Tour Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="caption">Take a virtual tour of our campus</div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="location" className="location-section">
          <div className="section-header">
            <h2>Visit Our Campus</h2>
            <p>Located in the heart of the educational district.</p>
          </div>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184133575975!2d-73.985428!3d40.748817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '20px' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </section>

        {/* Registration Form */}
        <section id="registration" className="registration-container">
          <div className="glass-card">
            <div className="form-header">
              <h2>Student Registration</h2>
              <p>Start your high school journey today.</p>
            </div>

            {isSubmitted ? (
              <div className="success-message">
                <h3>Registration Successful!</h3>
                <p>Our admissions office will reach out to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="studentName">Student Full Name</label>
                  <input
                    type="text"
                    id="studentName"
                    name="studentName"
                    required
                    placeholder="e.g., Alex Johnson"
                    value={formData.studentName}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="parentEmail">Parent/Guardian Email</label>
                  <input
                    type="email"
                    id="parentEmail"
                    name="parentEmail"
                    required
                    placeholder="guardian@example.com"
                    value={formData.parentEmail}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="grade">Entering Grade</label>
                    <select
                      id="grade"
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                    >
                      <option value="grade-9">Year 9 (Freshman)</option>
                      <option value="grade-10">Year 10 (Sophomore)</option>
                      <option value="grade-11">Year 11 (Junior)</option>
                      <option value="grade-12">Year 12 (Senior)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="birthDate">Date of Birth</label>
                    <input
                      type="date"
                      id="birthDate"
                      name="birthDate"
                      required
                      value={formData.birthDate}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <button type="submit" className="submit-btn">
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2026 St. Crescent High School. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
