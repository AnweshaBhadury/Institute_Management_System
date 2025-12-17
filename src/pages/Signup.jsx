import "./Auth.css"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Signup() {
  const navigate = useNavigate()
  const [role, setRole] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    username: "",
    emailId: "",
    password: "",
    firstName: "",
    lastName: "",
    phoneNo: "",
    fatherName: "",
    motherName: "",
    address: "",
    dateOfBirth: "",
  })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage("")
    setError("")

    if (!role) {
      setError("Please select a role")
      return
    }

    setLoading(true)

    try {
      const payload =
        role === "STUDENT"
          ? form
          : {
              username: form.username,
              emailId: form.emailId,
              password: form.password,
              firstName: form.firstName,
              lastName: form.lastName,
              phoneNo: form.phoneNo,
            }

      const entityType = role.toLowerCase()
      
      const response = await fetch(
        `http://localhost:8080/public/create/${entityType}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      )

      if (!response.ok) {
        throw new Error("Registration failed. Please try again.")
      }

      setMessage(
        "Account created successfully! Your status is PENDING until admin approval. Redirecting to login..."
      )
      
      setTimeout(() => {
        navigate("/login")
      }, 3000)
      
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        <p className="auth-subtext">
          Registration requires administrative approval
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          
          <input
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            required
          />
          <input
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            required
          />
          
          <input
            name="emailId"
            type="email"
            placeholder="Email"
            value={form.emailId}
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
          
          <input
            name="phoneNo"
            placeholder="Phone Number"
            value={form.phoneNo}
            onChange={handleChange}
            required
          />

          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="">Select Role</option>
            <option value="STUDENT">Student</option>
            <option value="FACULTY">Faculty</option>
          </select>

          {role === "STUDENT" && (
            <>
              <input
                name="fatherName"
                placeholder="Father's Name"
                value={form.fatherName}
                onChange={handleChange}
                required
              />
              <input
                name="motherName"
                placeholder="Mother's Name"
                value={form.motherName}
                onChange={handleChange}
                required
              />
              
              <input
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                required
              />
              
              <input
                name="dateOfBirth"
                type="date"
                placeholder="Date of Birth"
                onChange={(e) =>
                  setForm({
                    ...form,
                    dateOfBirth: `${e.target.value}T00:00:00Z`,
                  })
                }
                required
              />
            </>
          )}

          <button 
            className="primary-btn full-width" 
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Submit Registration"}
          </button>
        </form>

        {message && <p className="success-text">{message}</p>}
        {error && <p className="error-text">{error}</p>}

        <p className="auth-footer">
          Already registered? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  )
}

export default Signup