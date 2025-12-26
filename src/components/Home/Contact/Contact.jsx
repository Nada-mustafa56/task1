import React, { useState } from "react";

import "./Contact.css"

export default function Contact() {

  const [name,setName] = useState("");
  const [age,setAge] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPass] = useState("");

  return (
    <>
        <div className="container vh-100">
          <div className="row justify-content-center">
            <h1 className=" fw-bolder fs-1 text-center py-5">CONTACT SECTION</h1>
            <div className="my-3 star-icon text-center">
              <i className="fa-solid fa-star "></i>
            </div>

            <div className="col-md-8">
              <form>
                  <div className="inputs mb-3">
                    {name && <label htmlFor="">userName</label>}
                    <input className="form-control" onChange={(e)=> setName(e.target.value)} type="text" placeholder="userName" />
                  </div>
                  <div className="inputs mb-3">
                    {age && <label htmlFor="">userAge</label>}
                    <input className="form-control" onChange={(e)=> setAge(e.target.value)} type="number" placeholder="userAge" />
                  </div>
                  <div className="inputs mb-3">
                    {email &&  <label htmlFor="">userEmail</label>}
                    <input className="form-control" onChange={(e)=> setEmail(e.target.value)} type="email" placeholder="userEmail" />
                  </div>
                  <div className="inputs mb-3">
                    {password && <label htmlFor="">userPassword</label>}
                    <input className="form-control" onChange={(e)=> setPassword(e.target.value)} type="password" placeholder="userPassword" />
                  </div>

                 
                  <button type="submit" className="btn btn-success mt-3">
                    Send Message
                  </button>

              </form>
            </div>
          </div>
        </div>
      
    </>
  );
}
