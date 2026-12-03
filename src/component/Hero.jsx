function Hero({head,paragraph,btn,image}) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>{head}</h1>
        <p>
          {paragraph}
        </p>
        <button>{btn}</button>
      </div>

      <div className="hero-image">
        <img
          src={image}
          alt="Website"
        />
      </div>
    </section>
  );
}

export default Hero