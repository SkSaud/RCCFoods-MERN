import React from 'react'
import banner1 from '../images/banner1.png'
import banner2 from '../images/banner2.png'
import banner3 from '../images/banner3.png'
import banner4 from '../images/banner4.png'

const CarouselFade = () => {
  return (
    <div
      id="carouselExampleFade"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      style={{ height: "500px" }}
    >
      <div className="carousel-inner" style={{ height: "500px" }}>

        {/* SEARCH BAR */}
        <div className="carousel-caption" style={{ zIndex: 10 }}>
          <form className="d-flex">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
            />
            <button className="btn btn-danger text-white" type="submit">
              Search
            </button>
          </form>
        </div>

        {/* SLIDES */}
        <div className="carousel-item active">
          <img src={banner1} className="d-block w-100 carousel-img" alt="Banner1" />
        </div>

        <div className="carousel-item">
          <img src={banner2} className="d-block w-100 carousel-img" alt="Banner2" />
        </div>

        <div className="carousel-item">
          <img src={banner3} className="d-block w-100 carousel-img" alt="Banner3" />
        </div>

        <div className="carousel-item">
          <img src={banner4} className="d-block w-100 carousel-img" alt="Banner4" />
        </div>

      </div>

      {/* CONTROLS */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleFade"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon bg-dark rounded-circle p-2"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleFade"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon bg-dark rounded-circle p-2"></span>
      </button>
    </div>
  )
}

export default CarouselFade
