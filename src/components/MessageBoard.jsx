import { useState } from "react";

function MessageBoard() {
  const [messages, setMessages] = useState([
    "Hello all! This is first message."
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSubmit = () => {
    if (newMessage.trim() === "") return;
    setMessages([...messages, newMessage]);
    setNewMessage("");
  };

  const handleDelete = (index) => {
    setMessages(messages.filter((_, i) => i !== index));
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>

      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>
          Submit
        </button>
      </div>

      <div className="board">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            <h1>{msg}</h1>
            <button
              className="delete-button"
              onClick={() => handleDelete(index)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
