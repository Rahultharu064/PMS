import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HotelBookingHomepage from './components/HotelBookingHomepage'
import HotelPMSDashboard from './components/HotelPMSDashboard'
import Usermanagement from './components/Usermanagement'
import Home from './components/home'
import HotelReservationForm from './components/HotelReservationForm'
import HousekeepingDashboard from './components/HousekeepingDashboard'



const App = () => {
  const router = createBrowserRouter([
    {
      path:"/",
      element: <Home />
    },

    {
      path: '/hotel-booking-homepage',
      element: <HotelBookingHomepage />
    },
    {
      path:"/frontoffice",
      element: <HotelPMSDashboard />
    },
    {
      path:"user",
      element: <Usermanagement />
    },
    {
      path:"/form",
      element: <HotelReservationForm />
    },
    {
      path: "/house",
      element: <HousekeepingDashboard />
    }

  ])



  return (
   <>
   <RouterProvider router={router} />
   </>
  )
}

export default App
