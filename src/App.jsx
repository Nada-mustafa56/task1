import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from './components/Home/Home.jsx'
import About from './components/Home/About/About.jsx'
import Portfolio from './components/Home/Portfolio/Portfolio.jsx'
import Contact from './components/Home/Contact/Contact.jsx'
import Layout from './components/Home/Layout/Layout.jsx'

function App() {

  const router = createBrowserRouter([
    {
      path: '',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'about', element: <About /> },
        { path: 'portfolio', element: <Portfolio /> },
        { path: 'contact', element: <Contact /> },
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App
