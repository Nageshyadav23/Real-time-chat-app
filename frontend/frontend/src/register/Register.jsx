import { Link } from "react-router-dom";
import React,{useState} from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/Authcontext.jsx";

function register(){
      const navigate=useNavigate();
      const {setAuthUser}= useAuth();
        const [userInput,setUserInput]=useState({})
        const [isloading,setIsloading]=useState(false);


        const handleInput=(e)=>{
            setUserInput({...userInput,[e.target.id]:e.target.value})
        
        }
        console.log(userInput)
        
        const handleSubmit=async(e)=>{
        
        e.preventDefault();
        setIsloading(true);
        if(userInput.password !== userInput.Cpassword.toLowerCase()){
            setIsloading(false)
            return toast.error("Password doesn't match")
        }
        
        try {
            const register = await axios.post('/api/auth/register',userInput);
            const data=register.data;
            if(data.success === false){
                setIsloading(false)
                toast.error(data.message);
            }
        toast.success(data.message);
        localStorage.setItem('chatapp',JSON.stringify(data))
        setAuthUser(data)
        setIsloading(false)
        navigate('/login')
            
        } catch (error) {
            setIsloading(false);
            console.log(error);
            toast.error(error?.response?.data?.message);
        }
        
        }


return(
  <div className="logincon">
          <div className="login">
              <h2>Register Buddy</h2>
              <form >
              <input type="text" placeholder="FullName" id="fullname" onChange={handleInput}required/>
              <input type="text" placeholder="UserName" id="username" onChange={handleInput}required/>
              <input type="email" placeholder="Email" id="email" onChange={handleInput}required/>
              <input type="text" placeholder="Password" id="password" onChange={handleInput}required/>
              <input type="text" placeholder="Conform Password" id="Cpassword" onChange={handleInput}required/>
              <div className="gender">
              <label for="male"><input type="radio" id="gender" name="gender" value="male" onChange={handleInput}/>Male</label>
              <label for="female"><input type="radio" id="gender" name="gender" value="female" onChange={handleInput}/>female</label></div>
              
              <button type="submit" onClick={handleSubmit}>{isloading ? "loading..":"Register"}</button></form>
              <div className="logindown">
                  <p> Have an Account ?<Link to={'/login'}><span>
                                   Login now!!
                  </span></Link> </p>
              </div>
          </div>
          </div>
  );

}

export default register;