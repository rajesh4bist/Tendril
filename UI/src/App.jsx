import './App.css'
import { Routes, Route, Navigate, useLocation } from 'react-router'
import Header from './Components/Header'
import HomePage from './Pages/Home/HomePageMain'
import { useState, useEffect } from 'react'
import AccountPage from './Pages/Account/Account'
import SignUpMain from './Pages/SignUp/SignUp'
import LoginMain from './Pages/SignUp/Login'


function App() {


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
      {userResponse && <Header userResponse={userResponse} setUserResponse={setUserResponse} />}

      <main className="main-content">
        <Routes>
          <Route path="/" element={userResponse ? <HomePage />
            :
            <LoginMain setUserResponse={setUserResponse} />
          }
          />

          <Route path="/signup" element={userResponse ? <Navigate to="/" replace />
            : <SignUpMain userResponse={userResponse} setUserResponse={setUserResponse} />} />

          <Route path='account' element={<AccountPage
            userResponse={userResponse}
            setUserResponse={setUserResponse} />}></Route>
        </Routes>
      </main>
    </>
  )
}

export default App
