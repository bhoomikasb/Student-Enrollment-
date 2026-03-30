import React from 'react'
import "../styles/Home.css"

const Home = () => {
  return (
    <div>

  {/* HERO SECTION */}
  <div className="main">
    <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img 
            src="https://pentagonspace.in/_nuxt/image11.IWTpgnv_.jpg" 
            className="d-block w-100"
            alt="Slide 1"
          />
        </div>

        <div className="carousel-item">
          <img 
            src="https://pentagonspace.in/_nuxt/cls1.Bj9eqYgM.jpeg"
            className="d-block w-100"
            alt="Slide 2"
          />
        </div>

        <div className="carousel-item">
          <img 
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            className="d-block w-100"
            alt="Slide 3"
          />
        </div>
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>

    <div className="overlay-content">
      <h1>Where Ambition Meets Direction</h1>
      <p>
        Transform your potential through industry-ready programs, hands-on experience, and career guidance from seasoned professionals.
      </p>
    </div>
  </div>


</div>



    
  )
}

export default Home
