import React from 'react'
import { useState } from 'react'
import {apiFetch} from "../api.js"

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");


  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
       const data = await apiFetch("/auth/forgot-password", {
        method: "POST",
        body: {email}
       });
       setMessage(data.message);
    } catch (error) {
      setError(error.message);
    }
  }
  return (
    <form action="" className="form card" onSubmit={handleSubmit}>
      <h1>Reset your password</h1>
      <label className="field">
        Enter Your Email
        <input type="email" name='email' required value={email} onChange={(e) => setEmail(e.target.value)}/>
      </label>
      {message && <p className='success'>{message}</p>}
      {error && <p className='error'>{error}</p>}
       <button className="btn">Send reset link</button>
    </form>
  )
}

export default ForgotPassword