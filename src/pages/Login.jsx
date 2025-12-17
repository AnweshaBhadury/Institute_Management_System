import "./Auth.css"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    userName: "",
    password: "",
  })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage("")
    setError("")
    setLoading(true)

    try {
      const response = await fetch("http://localhost:8080/public/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        throw new Error("Invalid username or password")
      }

      const token = await response.text()
      
      // Store JWT token
      localStorage.setItem("jwtToken", token)
      
      setMessage("Login successful! Redirecting...")
      
      // Redirect to dashboard or home after 1 second
      setTimeout(() => {
        navigate("/")
      }, 1000)
      
    } catch (err) {
      setError(err.message || "Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        <p className="auth-subtext">Enter your credentials to continue</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            name="userName"
            placeholder="Username"
            value={form.userName}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button 
            className="primary-btn full-width" 
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {message && <p className="success-text">{message}</p>}
        {error && <p className="error-text">{error}</p>}

        <p className="auth-footer">
          Don't have an account? <a href="/signup">Register</a>
        </p>
      </div>
    </div>
  )
}

export default Login