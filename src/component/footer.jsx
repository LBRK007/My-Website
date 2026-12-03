import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <section className="footer">
      <h3>Ready to build your website?</h3>
      <p>Contact us today and get your project started.</p>
     <Link to="/contact"> <button>  Contact Now </button></Link> 
    </section>
  );
}

export default Footer