import "../Categories.css";
import icon1 from "../assets/icon-01.png";
import image1 from "../assets/photo-video-05.jpg";
import icon2 from "../assets/icon-02.png";
import image2 from "../assets/popular-02.png";
import icon3 from "../assets/icon-03.png";
import image3 from "../assets/popular-03.png";
import icon4 from "../assets/icon-04.png";
import image4 from "../assets/popular-04.png";

function Categories() {
    return (

        <div className="container second">
            <div className="d-flex justify-content-between">
                <div>
                    <p className="second-heading">OUR CATEGORIES</p>
                    <h2 className="check"> Check Out <span className="blue-text">Popular</span> Contest <span
                        className="blue-text">Categories</span>
                    </h2>
                </div>
                <button className="discover-btn">
                    Discover All Categories
                </button>
            </div>
            <div className="row second">
                <div className="col-3 col-lg-3 col-md-3">
                    <div className="card-container">
                        <div className="d-flex">
                            <img src={icon1} className="icon-image" />
                            <div className="d-flex flex-column">
                                <h6>Nature Pic Contest</h6>
                                <p className="available"><span class="blue-text size">126</span>Available Contests</p>
                            </div>
                        </div>
                        <img src={image1} className="nature-image" />
                        <div className="p-2">
                            <button className="card-button">Browse Nature Pick Contests</button>
                        </div>
                    </div>
                </div>
                <div className="col-3 col-lg-3 col-md-3">
                    <div className="card-container">
                        <div className="d-flex">
                            <img src={icon2} className="icon-image" />
                            <div className="d-flex flex-column">
                                <h6>Random Pic Contest</h6>
                                <p className="available"><span className="blue-text size">116</span>Available Contests</p>
                            </div>
                        </div>
                        <img src={image2} class="nature-image" />
                        <div className="p-2">
                            <button className="card-button">Browse Random Pick Contests</button>
                        </div>
                    </div>
                </div>
                <div className="col-3 col-lg-3 col-md-3">
                    <div className="card-container">
                        <div className="d-flex">
                            <img src={icon3} className="icon-image" />
                            <div className="d-flex flex-column">
                                <h6>Potrait Pic Contest</h6>
                                <p className="available"><span className="blue-text size">164</span>Available Contests</p>
                            </div>
                        </div>
                        <img src={image3} className="nature-image" />
                        <div class="p-2">
                            <button className="card-button">Browse Potrait Pick Contests</button>
                        </div>
                    </div>
                </div>
                <div className="col-3 col-lg-3 col-md-3">
                    <div className="card-container">
                        <div className="d-flex">
                            <img src={icon4} class="icon-image" />
                            <div className="d-flex flex-column">
                                <h6>Space Pic Contest</h6>
                                <p className="available"><span className="blue-text size">135</span>Available Contests</p>
                            </div>
                        </div>
                        <img src={image4} className="nature-image" />
                        <div className="p-2">
                            <button className="card-button">Browse Space Pick Contests</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Categories;