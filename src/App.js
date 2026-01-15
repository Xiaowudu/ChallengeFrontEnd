import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [email, setEmail] = useState("");
  const [responseMessage, setResponseMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setResponseMessage("");

    try {
      const res = await fetch("http://localhost:5037/challenge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ input_parameter: email}),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      // assuming backend returns plain text
      const text = await res.text();
      setResponseMessage(text);

    } catch (err) {
      setResponseMessage("Something went wrong. Please try again.");
    } 
  };

  return (
    <div className="app-container">
      <div className = "content">
      <h2>Your Future Starts Here</h2>      
        <h3>Enter your email address</h3>
        <input type="email" value = {email} onChange={(e)=>setEmail(e.target.value)} />
        <button type="submit" onClick={handleSubmit}>Subscribe</button>
        {responseMessage && <p>{responseMessage}</p>}
        
        <div className="img-content">
          <img src = "https://www.lpzoo.org/wp-content/uploads/2023/03/IMG_3295-2048x1520-1-1500x1113.jpeg" className="animal-img"/>
        </div>
        
      </div>
    </div>
  );
}

export default App;
