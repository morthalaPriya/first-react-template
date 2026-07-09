import "../HeroCards.css";
import featured1 from "../assets/featured-03.jpg";
import featured2 from "../assets/featured-02.jpg";

function HeroCards() {
  return (
    <div className="container image-cards ">
      <div className="row">
        <div className="col-md-4 col-lg-4">
          <div className="image-card">
            <img src={featured1} className="card-img-top" />
          </div>
        </div>
        <div className="col-md-4 col-lg-4">
          <div className="middle-card">
            <h4 className="middle-heading">Walk In The Nature
              <span className="stars">
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
              </span>
              <span className="rating">(4.5)</span>
            </h4>
            <p><span className="middle-edit">Contest Winner:</span>Thomas Eddy</p>
            <p><span className="middle-edit">Contest Author:</span>Anthony Sofi</p>
            <p><span className="middle-edit">Awards:</span>$8,400 + Canon EOS R1</p>
          </div>
        </div>
        <div className="col-md-4 col-lg-4">
          <div className="image-card border-0">
            <img src={featured2} className="card-img-top" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroCards;