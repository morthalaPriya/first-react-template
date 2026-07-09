import "../Pricing.css";
import image1 from "../assets/pricing-01.jpg";
import image2 from "../assets/pricing-02.jpg";
import image3 from "../assets/pricing-03.jpg";

function Pricing() {
    return (
        <div className="pricing">
            <div className="container">
                <div className="text-center m-5">
                    <p class="para">OUR PRICING</p>
                    <h2 class="main-heading">Photography <span class="blue-text">Contest Plans</span> And Price<span class="blue-text"> Awards</span></h2>
                </div>
                <div className="row">
                    <div className="col-4 col-md-4 col-lg-4">
                        <div className="card">
                            <img src={image1} className="pricing-images" />
                            <h5 className="pricing-heading">Basic Plan</h5>
                            <div className="plan-line"></div>
                            <p className="para">
                                Lorem Ipsum Dolores Sonte<br />
                                Songe Lorem Ipsum Dol<br />
                                Matrios Venga Heptuss<br />
                                <span className="pricing-p">Denim Sriracha Kogi<br />
                                    Digital Photography Awards</span>
                            </p>
                            <h3 className="price">$25 USD</h3>
                            <button className="button m-3">Choose This Plan</button>
                        </div>
                    </div>
                    <div className="col-4 col-md-4 col-lg-4">
                        <div className="card">
                            <img src={image2} className="pricing-images" />
                            <h5 className="pricing-heading">Standard Plan</h5>
                            <div className="plan-line"></div>
                            <p className="para">
                                Lorem Ipsum Dolores Sonte<br />
                                Songe Lorem Ipsum Dol<br />
                                Matrios Venga Heptuss<br />
                                Denim Sriracha Kogi<br />
                                <span className="pricing-p">Digital Photography Awards</span>
                            </p>
                            <h3 className="price">$45 USD</h3>
                            <button className="button m-3">Choose This Plan</button>
                        </div>
                    </div>
                    <div className="col-4 col-md-4 col-lg-4">
                        <div className="card">
                            <img src={image3} className="pricing-images" />
                            <h5 className="pricing-heading">Advanced Plan</h5>
                            <div className="plan-line"></div>
                            <p className="para">
                                Lorem Ipsum Dolores Sonte<br />
                                Songe Lorem Ipsum Dol<br />
                                Matrios Venga Heptuss<br />
                                Denim Sriracha Kogi<br />
                                Digital Photography Awards
                            </p>
                            <h3 className="price">$85 USD</h3>
                            <button className="button m-3">Choose This Plan</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Pricing;