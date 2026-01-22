import { Link } from "react-router-dom";
import "../components/styles.css"
function About(){
    return(
       
       <div>
        <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/Contact">Contact</Link>
        <br></br>
      </div>
      <div class="main">
        <img src="/pass.jpg" alt="Contact Us" style={{ width: "100%", height: "300px" }} />
        <div>
          <h3>Contact</h3>
          <p>Name: N.Vinaysriram</p>
          <p>ID: 2500090065</p>
          <p>Program: B.tech</p>
          <p>Branch:CS&IT</p>
          <p>Email:Vinay95@gmail.com</p>
          <p>Phone No:9534657616</p>
          <p>github: https://github.com/vinay-323</p>
        </div>
       </div>
       </div>
    )
}