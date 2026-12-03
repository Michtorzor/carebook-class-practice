import React from 'react'
import { useState } from 'react'
import { Link, useParams } from "react-router-dom";
import { apiFetch } from "../api.js"

function ResetPassword() {
  const {token} = useParams();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("")
  const [error, setError] = useState("");

   async function handleSubmit(event) {
      event.preventDefault();
      setError("");
      try {
         const data = await apiFetch(`/auth/reset-password/${token}`, {
          method: "POST",
          body: {password}
         });
         setMessage(data.message);
      } catch (error) {
        setError(error.message);
      }
    }

    if (message) {
      return (
        <p className='success'>
          {message}.
          <Link to="/login">Log in</Link>
        </p>
      )
    }
  return (
    <form action="" className="form card" onSubmit={handleSubmit}>
      <h1>Choose a new password</h1>
       <label className="field">
        New password
        <input type="password" name='password' required value={password} minLength={8} onChange={(e) => setPassword(e.target.value)}/>
      </label>
      {error && <p className='error'>{error}</p>}
        <button className="btn">Update password</button>
    </form>
  )
}

export default ResetPassword