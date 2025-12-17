const BASE_URL = "http://localhost:8080/public"

/* SIGNUP */
export async function signupUser(role, data) {
  const entityType = role === "STUDENT" ? "student" : "faculty"

  const response = await fetch(`${BASE_URL}/create/${entityType}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || "Signup failed")
  }

  return response.text()
}

/* LOGIN */
export async function loginUser(credentials) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    throw new Error("Invalid username or password")
  }

  // backend returns JWT as plain string
  const token = await response.text()
  return token
}
