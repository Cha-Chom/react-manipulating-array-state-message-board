import { useState } from "react";


function MessageBoard() {
  const [messages,setMessages] = useState([])
  const[inputValue,setInputValue] = useState("")
  const addText = () => {
  const newText = [...messages]
  newText.push(inputValue)
  setMessages(newText)
  }

  const deleteText = (i) => {
    const newText = [...messages]
    newText.splice(i,1)
    setMessages(newText)
  }
  const todoText = (e) => {
    setInputValue(e.target.value)
  }
  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={inputValue}
            onChange={todoText}
          />
        </label>
        <button className="submit-message-button" onClick = {addText}>Submit</button>
      </div>
      <div class="board">
        <div className="message">
        {messages.map((item,index) => (
        <div className="message" key={index}>
          <h1>{item}</h1>
          <button className="delete-button" onClick = {() => {deleteText(index)}}>x</button>
        </div>
        ))}
        </div>
      </div>
    </div>
  );
}


export default MessageBoard;
