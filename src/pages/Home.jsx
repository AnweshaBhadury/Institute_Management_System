import "./Home.css"
import { useNavigate } from "react-router-dom"
import { useEffect, useRef } from "react"
import heroImage from "../assets/gcetts.jpg"

function Home() {
  const navigate = useNavigate()
  const statsRef = useRef(null)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px'
    }

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const statCards = entry.target.querySelectorAll('.stat-card')
          statCards.forEach((card, index) => {
            setTimeout(() => {
              card.style.opacity = '1'
              card.style.transform = 'translateY(0)'
            }, index * 150)
          })
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    
    if (statsRef.current) {
      observer.observe(statsRef.current)
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current)
      }
    }
  }, [])

  return (
    <div className="home">
      {/* ================= HERO SECTION ================= */}
      <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">Est. 1908</div>

<h1>Government College of Engineering & Textile Technology</h1>

<p>
  A century-old premier government institution in Serampore, West Bengal,
  committed to academic excellence and industry-ready education
</p>

<div className="hero-buttons">
  <button className="primary-btn" onClick={() => navigate('/about')}>Explore Institute</button>
  <button className="secondary-btn" onClick={() => navigate('/signup')}>Student Registration</button>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="stats-section" ref={statsRef}>
        <div className="stats-header">
          <h2>Our Impact</h2>
          <p>A legacy of excellence in technical education and innovation</p>
        </div>
        <div className="stats">
          <div className="stat-card">
            <div className="stat-icon">🎓</div>
            <h3>100+</h3>
            <p>Years of Academic Heritage</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <h3>2000+</h3>
            <p>Enrolled Students</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👨‍🏫</div>
            <h3>100+</h3>
            <p>Experienced Faculty Members</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <h3>AICTE</h3>
            <p>Approved Programs</p>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="info">
        <div className="section-header">
          <div className="section-line"></div>
          <h2>About the Institute</h2>
          <div className="section-line"></div>
        </div>
        <p>
  Government College of Engineering & Textile Technology (GCETTS), Serampore,
  established in 1908, is one of the oldest engineering institutions in India.
  The institute is committed to being a Centre of Excellence in Technical
  Education through academic rigor, ethical values, and innovation, thereby
  catering to the needs of industry and society while fostering industry-ready
  professional minds and an entrepreneurial attitude.
</p>
      </section>

      {/* ================= ROLES ================= */}
      <section className="roles">
        <div className="section-header">
          <div className="section-line"></div>
          <h2>Who Is This Platform For?</h2>
          <div className="section-line"></div>
        </div>
        <div className="role-grid">
          <div className="role-card">
            <div className="role-icon student-icon">👨‍🎓</div>
            <p>
  Apply for registration, request academic access, and participate in
  institute-managed learning activities after administrative verification
  and approval.
</p>
          </div>
          <div className="role-card">
            <div className="role-icon faculty-icon">👨‍🏫</div>
            <h3>Faculty</h3>
            <p>
  Oversee institutional operations, verify users, approve enrollments, and
  maintain the integrity of academic and administrative workflows.
</p>
          </div>
          <div className="role-card">
            <div className="role-icon admin-icon">⚙️</div>
            <h3>Admin</h3>
            <p>
  Oversee institutional operations, verify users, approve enrollments, and
  maintain the integrity of academic and administrative workflows.
</p>
          </div>
        </div>
      </section>

      {/* ================= DEPARTMENTS ================= */}
      <section className="departments">
        <div className="section-header">
          <div className="section-line"></div>
          <h2>Departments</h2>
          <div className="section-line"></div>
        </div>
        <div className="dept-grid">
          <div className="dept-card">
            <div className="dept-icon">💻</div>
            <h4>Computer Science & Engineering</h4>
          </div>
          <div className="dept-card">
            <div className="dept-icon">🔌</div>
            <h4>Information Technology</h4>
          </div>
          <div className="dept-card">
            <div className="dept-icon">🧵</div>
            <h4>Textile Technology</h4>
          </div>
          <div className="dept-card">
            <div className="dept-icon">👗</div>
            <h4>Apparel Production Management</h4>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home