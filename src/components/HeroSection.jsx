import "../Hero.css";

function HeroSection() {
    return (
        <div className="bg-image mt-2">
            <div className="main">
                <h2 className="heading">Enter a world of <span className="edit">Photos</span> & Amazing<br /><span
                    className="edit">Awards</span>
                </h2>
                <div className="line"></div>
                <p className="main-para">SnapX Photography is a professional website template with
                    5 different HTML pages for maximum customizations.
                    It is free for commercial<br />usage. This Bootstrap v5.1.3
                    CSS layout is provided by TemplateMo Free CSS Templates.
                </p>
                <div className="d-flex justify-content-center mt-5">
                    <button className="button-1">Explore SnapX Contest</button>
                    <button className="button-2 button-1">
                        <i className="fa-solid fa-play"></i>Watch Our Video Now
                    </button>
                </div>
            </div>
        </div>
    )
}

export default HeroSection;