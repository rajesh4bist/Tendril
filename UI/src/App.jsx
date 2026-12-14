import './App.css'
import { Routes, Route, useLocation } from 'react-router'
import Header from './Components/HeaderMain'
import HomePage from './Pages/Home/HomePageMain'
import Orders from './Pages/OrdersPage/Orders'
import Cart from './Pages/Cart/Cart'
import SignUp from './Pages/SignUp/SignUp'
import Login from './Pages/SignUp/Login'
import { useState, useEffect } from 'react'
import AccountPage from './Pages/Account/Account'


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
      {!hideHeader && <Header userResponse={userResponse} />}
      {/* <Header userResponse={userResponse}></Header> */}

      <main className="main-content">
        <Routes>
          <Route path='/' element={<HomePage />}></Route>
          <Route path='orders' element={<Orders />}></Route>
          <Route path='cart' element={<Cart />}></Route>
          <Route path='signup' element={<SignUp />}></Route>
          <Route path='login' element={<Login setUserResponse={setUserResponse} />}></Route>
          <Route path='account' element={<AccountPage userResponse={userResponse} setUserResponse={setUserResponse} />}></Route>
        </Routes>
      </main>
    </>
  )
}

export default App
