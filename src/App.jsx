import React, {  useEffect } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user,setUser] = useState(null)
  const [loggedInUserData,setLoggedInUserData] = useState(null)


  const authdata=useContext(AuthContext);
  console.log("Auth Data:", authdata);
console.log("Employees:", authdata?.employees);
  console.log(authdata?.employees?.[0]?.email);

  const handleLogin=(email,password)=>{

    if (email ==='admin@me.com'&& password ==='123'){
     setUser('admin');
    //  localStorage.setItem('loggedInUser'),JSON.stringify({role:'admin'})
     
    localStorage.setItem(
  "loggedInUser",
  JSON.stringify({ role: "admin" })
);

    }else if(authdata ){
      const employee = authdata.employees.find((e)=> email==e.email && password==e.password);
      if (employee){
         setUser('employee')
     
         localStorage.setItem(
  "loggedInUser",
  JSON.stringify({ role: "employee" })
);
     

      }
     
    }
    
    
    else{
      alert("inavalid credential")
    }

  }
 
  // useEffect(()=>{
  //   // setLocalStorage();
  //   getLocalStorage();
  // });

  return (
    <>
      {!user ? (
      <Login handleLogin={handleLogin} />
    ) : user === "admin" ? (
      <AdminDashboard />
    ) : (
      <EmployeeDashboard />
    )}
  
   
    {/* <EmployeeDashboard /> */}
    {/* <AdminDashboard /> */}
    </>
    ) 
}

export default App


// && authdata.employees.find((e)=>email==e.email&&password==e.password)