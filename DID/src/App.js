import { createElement as h } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import IssuerDashboard from './pages/IssuerDashboard'
import StudentDashboard from './pages/StudentDashboard'
import VerifierPage from './pages/VerifierPage'
import StudentWalletDashboard from './pages/StudentWalletDashboard'
import EnhancedLogin from './pages/EnhancedLogin'
import EnhancedSignUp from './pages/EnhancedSignUp'
import RoleSelect from './pages/RoleSelect'

function App() {
  return h(
    BrowserRouter,
    null,
    h(
      'div',
      { className: 'app-shell' },
      h(Navbar),
      h(
        Routes,
        null,
        h(Route, { path: '/', element: h(LandingPage) }),
        h(Route, { path: '/login', element: h(EnhancedLogin) }),
        h(Route, { path: '/signup', element: h(EnhancedSignUp) }),
        h(Route, { path: '/role-select', element: h(RoleSelect) }),
        h(Route, { path: '/student', element: h(StudentWalletDashboard) }),
        h(Route, { path: '/wallet', element: h(StudentWalletDashboard) }),
        h(Route, { path: '/student-legacy', element: h(StudentDashboard) }),
        h(Route, { path: '/issuer', element: h(IssuerDashboard) }),
        h(Route, { path: '/verify', element: h(VerifierPage) }),
      ),
    ),
  )
}

export default App
