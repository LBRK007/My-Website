import Navbar from "../component/Navbar";
import Footer from "../component/footer";
import "../App.css";


function Contact() {
  return (
    <div>
      <Navbar />
      <div className="contact">
        <h1>Contact us</h1>
        <p>Feel free to reach out to us with any questions or feedback!</p>

        <form action="">
          <label htmlFor="name">Name:</label>
          <input type="text" placeholder="Enter your name" required />
          <label htmlFor="email">Email:</label>
          <input type="email" placeholder="Enter your email" required />
          <label htmlFor="number">Phone Number:</label>
          <input type="tel" placeholder="Enter your phone number" required />
          <label htmlFor="message">Message:</label>
          <textarea
            name="message"
            id=""
            placeholder="Enter your message"
            required
          ></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default Contact;
