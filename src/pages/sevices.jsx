import Navbar from "../component/Navbar";

import Card from "../component/card";
import Footer from "../component/footer";
import "../App.css";

function Service() {
  return (
    <div>
      <Navbar />

      <h2> Our Fetures</h2>
      <div className="cards">
        <Card
          image="https://www.simplilearn.com/ice9/free_resources_article_thumb/is_web_development_good_career.jpg"
          head="Web Development"
          para="Create modern, responsive, and high-quality websites that deliver a smooth experience across all devices."
        />

        <Card
          image="https://www.yujdesigns.com/wp-content/uploads/2026/05/UI-VS-UX-banner.webp"
          head="UI/UX Design"
          para="Design beautiful and user-friendly interfaces that make every interaction simple and enjoyable."
        />

        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHLpakmKCm129wzNfjWE1mnfkb-PTwqsEl5pJRp4OVhg&s=10"
          head="Graphic Design"
          para="Bring your ideas to life with creative graphics, stunning visuals, and unique designs."
        />

        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4HnlBJwGazROI5fpoasuaQp0NLfvMCLWdZV0jjYmAJA&s=10"
          head="Digital Marketing"
          para="Grow your online presence, reach more customers, and build a strong digital brand."
        />

        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoqemgJc95gIk6XCn91wCvnBInn7m7uCc9xkDqrCBfXg&s=10"
          head="App Development"
          para="Build powerful and feature-rich mobile applications designed to meet your business needs."
        />

        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkh1a-u-u2Qz7F_0EawKPilk5ss1sau7TTRIwOFV2ObQ2WcXQlBfLKtIU&s=10"
          head="SEO Optimization"
          para="Improve your website's search engine ranking and attract more visitors organically."
        />
      </div>

      <Footer />
    </div>
  );
}

export default Service;
