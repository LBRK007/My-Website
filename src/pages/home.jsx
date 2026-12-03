import Navbar from "../component/Navbar";
import Hero from "../component/Hero";
import Card from "../component/card";
import Footer from "../component/footer";
import "../App.css";

function Home() {
  return (
    <div>
      <Navbar />

      <Hero
        head="We Build Digital Experiences"
        paragraph="Transform your ideas into reality with creative designs, modern websites, and innovative digital solutions. Let's build something amazing together."
        btn="Explore More"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Rn01tXKHqdTchG0cw28XzZKXFEp6pFICf_oIWuTEKA&s=10"
      />

      <h2> Our Fetures</h2>
      <div className="cards">
        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYtlgUt8E9mpZmreqcvn5IGKR7NGfWCsfqyA6nKR-_vg&s=10"
          head="Web Development"
          para="Build modern, responsive, and user-friendly websites using the latest web technologies."
        />

        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtajvtiIgz5MTme_mBw5PuRtb0dPwjwDNfBd9RrT_Qqw&s=10"
          head="Creative Design"
          para="Create beautiful and eye-catching designs that make your brand stand out from the crowd."
        />

        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtHnrd1pwoch0Yq0uyM7WMBS7ZruDtXZslBw23jSF8Ag&s=10"
          head="Smart Solutions"
          para="Discover innovative solutions that save time, improve productivity, and help your business grow."
        />
      </div>

      <Footer />
    </div>
  );
}

export default Home;
