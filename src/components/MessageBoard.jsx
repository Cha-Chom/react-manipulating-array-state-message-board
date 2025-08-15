import { useState } from "react";

function MessageBoard() {
  const [messageText, setMessageText] = useState("");
  const [message, setMessage] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    setMessage([...message, messageText]);
    setMessageText("");
  }

  function halndleDeleteMessage(messageIndex){
    const newMessages = message.filter((message,index) => index !== messageIndex);
    setMessage(newMessages);
  }

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>

      <form class="message-input-container" onSubmit={handleSubmit}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" type="submit">Submit</button>
      </form>

      <div class="board">
        {message.map((message, i) => (
          <div className="message" key={i}>
            <h1>{message}</h1>
            <button className="delete-button" onClick={() => halndleDeleteMessage(i)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
