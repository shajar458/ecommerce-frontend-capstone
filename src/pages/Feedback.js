import { useState } from "react";

const Feedback = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState("5");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const feedbackData = {
      name,
      email,
      message,
      rating,
      date: new Date().toLocaleString(),
    };

    const existingFeedback =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    localStorage.setItem(
      "feedbacks",
      JSON.stringify([...existingFeedback, feedbackData])
    );

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
    setRating("5");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>Feedback</h2>

      {submitted && (
        <p style={{ color: "green" }}>
          Thank you for your feedback! 🙌
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />

        <textarea
          placeholder="Your Feedback"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows="4"
        />
        <br /><br />

        <label>Rating:</label>
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="2">⭐⭐</option>
          <option value="1">⭐</option>
        </select>
        <br /><br />

        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
};

export default Feedback;
