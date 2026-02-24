import React,{useState,useEffect} from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";
import banner1 from '../images/banner1.png'
import banner2 from '../images/banner2.png'
import banner3 from '../images/banner3.png'
import banner4 from '../images/banner4.png'

const Home = () => {

const [foodCat , setFoodCat] = useState([]);
const [foodItem , setFoodItem] = useState([]);
const [search, setSearch] = useState("");


const loadData = async()=>{
  let response = await fetch("http://localhost:5000/api/foodData",{
    method:'POST',
    headers:{
      'Content-Type':'application/json'
    } 
  });
  response = await response.json();
  setFoodItem(response[0]);
  setFoodCat(response[1]);
  // console.log(response[0],response[1]);
  
}
  useEffect(()=>{
    loadData();
  },[])





  // setFoodItem(response[0]);
  // setFoodCat(response[1]);








  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div>
         <div
              id="carouselExampleFade"
              className="carousel slide carousel-fade"
              data-bs-ride="carousel"
              style={{ height: "500px" }}
            >
              <div className="carousel-inner" style={{ height: "500px" }}>
        
                {/* SEARCH BAR */}
                <div className="carousel-caption" style={{ zIndex: 10 }}>
                  <div className="d-flex justify-content-center">
                    <input
                      className="form-control me-2"
                      type="search"
                      placeholder="Search"
                      value={search}
                      onChange={(e)=>setSearch(e.target.value)}
                       
                    />
                    {/* <button className="btn btn-danger text-white" type="submit">
                      Search
                    </button> */}
                  </div>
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
      </div>
      <div className='container'>
        {
          foodCat !== [] 
          ?foodCat.map((data)=>{
            return(<div className="row mb-3">
             <div key={data._id} className="m-3 fs-3">
              {data.CategoryName}
              </div>
              <hr />
               {foodItem !== [] ? foodItem.filter((item)=>item.CategoryName===data.CategoryName && item.name.toLowerCase().includes(search.toLocaleLowerCase()))
               .map(filterItems=>{
                return(
                  <div className="col-12 col-md-6 col-lg-3" key={filterItems._id}>
                    <Card foodItem={filterItems}
                    options={filterItems.options[0]} 
                    

                    />
                    </div>
                )
              }
               )
               :<div> No such data found</div>}


              </div>

            )
          })  
          :""
        } 
         

          
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Home;
