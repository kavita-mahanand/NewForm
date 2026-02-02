import React, { useState } from "react";
import "./Form.css";

function FormComponent() {


  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
 const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
 let nameRegex = /^.{1,15}$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phoneRegex = /^[0-9]{10}$/;

    let words = message.trim().split(/\s+/).length;

        if (!nameRegex.test(name)) {
      alert("Name must be under 15 characters");
      return;
    }
 if (!emailRegex.test(email)) {
      alert("Enter valid email");
      return;
    }
if (!phoneRegex.test(phone)) {
      alert("Phone must be 10 digits");
      return;
    }
       if (words > 100) {
      alert("Message must be under 100 words");
      return;
    }

         alert("Form Submitted Successfully!");
    setSubmitted(true);
  };

  
  const handleOk = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <div className="form-container">

      <form onSubmit={handleSubmit} className="form-box">

        <input
          type="text"
          placeholder="Name (max 15 chars)"
          value={name}
          onChange={(e) => setName(e.target.value)} />
 <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}/>

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)} />

        <textarea
          placeholder="Message(100words maximum)"
          value={message}
          onChange={(e) => setMessage(e.target.value)} />

        <button type="submit">Submit</button>

      </form>


{submitted && (
        <div className="result-box">

          <h3>Filled Data</h3>

          <p><b>Name:</b> {name}</p>
          <p><b>Email:</b> {email}</p>
          <p><b>Phone:</b> {phone}</p>
          <p><b>Message:</b> {message}</p>

          <button onClick={handleOk}>OK</button>

        </div>
      )}

    </div>
  );
}

export default FormComponent;
