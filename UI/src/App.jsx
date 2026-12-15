import './App.css'
import { Routes, Route, Navigate, useLocation } from 'react-router'
// import Header from './Components/HeaderMain'
import Header from './Components/Header'
import HomePage from './Pages/Home/HomePageMain'
import { useState, useEffect } from 'react'
import AccountPage from './Pages/Account/Account'
// import SignUpMain from './Pages/SignUp/SignUpMain'
// import LoginMain from './Pages/SignUp/LoginMain'
import SignUpMain from './Pages/SignUp/SignUp'
import LoginMain from './Pages/SignUp/Login'


function App() {

  const location = useLocation();
  const hideHeader = ['/signup', '/login'].includes(location.pathname);

  const [userResponse, setUserResponse] = useState(() => {
    const email = localStorage.getItem('userEmail')
    const name = localStorage.getItem('userName')
    return email ? { email, name } : null
  });

  useEffect(() => {
    if (userResponse) {
      localStorage.setItem('userEmail', userResponse.email)
      localStorage.setItem('userName', userResponse.name)
    } else {
      localStorage.removeItem('userEmail')
      localStorage.removeItem('userName')
    }
  }, [userResponse])

  return (
    <>
      {userResponse && <Header userResponse={userResponse} />}

      <main className="main-content">
        <Routes>
          <Route path="/" element={userResponse ? <HomePage />
            :
            <LoginMain setUserResponse={setUserResponse} />
          }
          />

          <Route path="/signup" element={userResponse ? <Navigate to="/" replace /> : <SignUpMain />} />

          <Route path='account' element={<AccountPage
            userResponse={userResponse}
            setUserResponse={setUserResponse} />}></Route>
        </Routes>
      </main>
    </>
  )
}

export default App
