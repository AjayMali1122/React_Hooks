import { useState } from "react";

function SimpleForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted({ name, email, message });

    // clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  const box = {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial",
  };

  const input = {
    padding: "8px",
    margin: "6px",
    width: "250px",
  };

  return (
    <div style={box}>
      <h2>Simple Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            style={input}
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            style={input}
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <textarea
            style={input}
            placeholder="Enter Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* Show Data */}
      {submitted && (
        <div style={{ marginTop: "20px" }}>
          <h3>Submitted Data:</h3>
          <p><b>Name:</b> {submitted.name}</p>
          <p><b>Email:</b> {submitted.email}</p>
          <p><b>Message:</b> {submitted.message}</p>
        </div>
      )}
    </div>
  );
}

export default SimpleForm;
