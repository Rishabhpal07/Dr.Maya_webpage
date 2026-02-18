import React from 'react'
import ContactPage from '../components/contacts/ConnectPage'
import AppointmentsPage from '../components/contacts/AppointmentPage'
import OfficeSection from '../components/contacts/OfficeSection'
import SocialPage from '../components/contacts/SocialPage'
import Header from '../components/Header'

function page() {
  return (
    <div>
      <Header variant='contact'/>
      <ContactPage/>
      <AppointmentsPage/>
      <OfficeSection/>
    </div>
  )
}

export default page
