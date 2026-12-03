import Navbar from "../component/Navbar";
import Hero from '../component/Hero'
import Footer from "../component/footer";

function About() {
  return (
    <div>
      <Navbar />

      <Hero
      head="About Our Company"
      paragraph="We are passionate about creating innovative digital experiences that make a difference. Our goal is to provide high-quality solutions through creativity, modern technology, and dedication. We believe in turning ideas into reality and helping businesses grow in the digital world." 
      btn="Discover More"
      image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0E1gZWsUeIxxQW3MG0iiHMXR5Dtdwos6VtiuGqK2Yxw&s=10"
      />

      <Footer/>

    </div>
  );
}
export default About