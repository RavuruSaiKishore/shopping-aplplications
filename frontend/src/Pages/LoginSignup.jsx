import React, {useState} from 'react'
import './CSS/LoginSignUp.css';

const LoginSignup = () => {

  const [state, setState] = useState("Login");
  const [formData, setFormdata ] = useState({
    username : "",
    password :"",
    email :""
  });

  const changehandler = (e) =>{
    setFormdata({ ...formData, [e.target.name] : e.target.value});
  }

  const login = async () => {
    if (!formData.email || !formData.password) {
      alert("Email and password are required.");
      return;
    }

    console.log("Login Function Executed", formData);
    try {
      const response = await fetch("http://localhost:8080/login", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const responseData = await response.json();

      if (response.ok) {
        localStorage.setItem("auth-token", responseData.token);
        console.log("Login successful. Redirecting...");
        window.location.replace("/");
      } else {
        alert(responseData.error || "Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("An error occurred during login. Please try again later.");
    }
  };



 const Signup = async () => {
   console.log("signUp Function Executed", formData);
   let responseData;
   try {
     const response = await fetch("http://localhost:8080/signup", {
       method: "POST",
       headers: {
         Accept: "application/json",
         "Content-Type": "application/json",
       },
       body: JSON.stringify(formData), // Send the form data as a JSON string
     });

     // Parse the response
     responseData = await response.json();

     if (response.ok) {
       localStorage.setItem("auth-token", responseData.token);
       window.location.replace("/");
     } else {
       // Show server-side validation errors
       alert(responseData.error || "Sign-up failed. Please try again.");
     }
   } catch (error) {
     console.error("Signup error:", error);
     alert("An error occurred. Please try again later.");
   }
 };



  
 
  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state === "Sign Up" ? (
            <input name='username' type="text" placeholder="Your Name" value = {formData.username} onChange={changehandler}/>
          ) : (
            <></>
          )}
          <input name='email' type="email" placeholder="Email Address" value={formData.email} onChange={changehandler}/>
          <input name='password' type="password" placeholder="Password" value={formData.password} onChange={changehandler}/>
        </div>
        <button onClick={() => {state === "Login" ? login() : Signup()}} className="continue">Continue</button>
        {state === "Sign Up" ? (
          <p className="loginsignup-login">
            Already have an Account? <span onClick = {() => {setState("Login")}}>Login Here</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Create an Account? <span onClick = {() => {setState("Sign Up")}}>Click Here</span>
          </p>
        )}

        <div className="loginsignup-agree">
          <input type="checkbox" name="" id="" />
          <p>By continuing, i agree to the terms ofuse & privacy policy</p>
        </div>
      </div>
    </div>
  );
}

export default LoginSignup
