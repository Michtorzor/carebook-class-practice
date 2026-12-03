import React from 'react'

function PatientDashboard() {
  return (
    <div>PatientDashboard</div>
  )
}

export default PatientDashboard

//Patient Dashboard Pages
// Patient Overview Page = path (patient/)
export function PatientOverview() {
  return (
    <>
    <h1>Patient Overview</h1>
    </>
  )
}
// Patient Appointments Page = path (/patient/appointments)
export function PatientAppointments() {
  return (
    <>
    <h1>Patient Appointments</h1>
    </>
  )
}
// Patient Notes = path (/patient/notes)
export function PatientNotes() {
  return (
    <>
    <h1>Patient Notes</h1>
    </>
  )
}
// Patient Payments = path (/patient/payments)
export function PatientPayments() {
  return (
    <>
    <h1>Patient Payments</h1>
    </>
  )
}