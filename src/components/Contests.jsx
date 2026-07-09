import "../Contests.css";
import bgimage from "../assets/closed-bg.jpg";
import image1 from "../assets/closed-02.jpg";
import image2 from "../assets/featured-image-04.jpg";
import image3 from "../assets/closed-01.jpg";

function Contests() {
    return (
        <div className="contest">
            <div className="container">
                <div className="text-center mb-5">
                    <p className="main-heading">CLOSED PHOTOGRAPHY CONTESTS</p>
                    <h2 className="heading1"><span className="blue-text">Previous Contests</span> With Handpicked <span
                        className="blue-text">Winners</span></h2>
                </div>
                <div className="row">
                    <div className="col-4 col-md-4">
                        <img src={image1} className="image" />
                        <div className="content">
                            <div className="left">
                                <h6 className="left-h">96 Participants</h6>
                                <p className="left-p">Number Of Artists</p>
                            </div>

                            <div className="right">
                                <h6 className="left-h">410 Pictures</h6>
                                <p className="left-p">Submitted Pics</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-4 col-md-4">
                        <img src={image2} class="image" />
                        <div className="content">
                            <div className="left">
                                <h6 className="left-h">74 Participants</h6>
                                <p className="left-p">Number Of Artists</p>
                            </div>

                            <div className="right">
                                <h6 className="left-h">284 Pictures</h6>
                                <p className="left-p">Submitted Pics</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-4 col-md-4">
                        <img src={image3} class="image" />

                        <div className="content">
                            <div className="left">
                                <h6 className="left-h">88 Participants</h6>
                                <p className="left-p">Number Of Artists</p>
                            </div>

                            <div className="right">
                                <h6 className="left-h">320 Pictures</h6>
                                <p className="left-p">Submitted Pics</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-center m-5">
                    <button className="button">Browse Open Contest</button>
                </div>
            </div>
        </div>
    )
}

export default Contests;