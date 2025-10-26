import React from "react"
import { IoIosAttach, IoMdSend } from "react-icons/io";
import './css/style.scss'
import Navigation from "./components/Navigation";
function App() {

  return (
    <div className="App">
      <Navigation />
      <div className="displayMessageContainer">
      {/* <h1>Anon Chat</h1> */}
      <div>
      <div>message asdfasdf asdf asdf asdf asd fasd fas dfas df asdf asdf asdf asdf asdfasd fas df asdf here</div>
      <div>message here</div>
      <div>message here</div>
      <div>message here</div>
      </div>
      </div>
      <div className="messageInput">
        <span className="actionButtons"><IoIosAttach className="actionButtons" /></span>
        <span><input placeholder="Enter your message..." className="inputContainer" type="text" /></span>
        <span className="actionButtons"><IoMdSend className="actionButtons"/></span>
      </div>
    </div>
  );
}

export default App;
