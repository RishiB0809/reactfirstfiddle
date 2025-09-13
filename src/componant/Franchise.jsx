import React from 'react'
import Slider from './Slider'

function Franchise() {
    return (
        <>
            <Slider />

            <div className="container md-3 p-5">
                <h2 className="x text-center">
                    Welcome To
                    <b style={{ color: 'rgb(246, 192, 33)' }}> FIRST FIDDLE</b>
                </h2>
                {/* <br /><br /> */}
                <div className="row">
                    <div className="col-md-7 text-center">
                        <p className="b">
                            First Fiddle Restaurants, one of India's most prominent F&B
                            companies in the casual dining sector, is headed by Priyank
                            Sukhija. Starting the journey from Lazeez Affair in 1999 to Miso
                            Sexy and Bougie in 2022, we have created wave after wave in the
                            industry with over 30+ restaurants, brands, and franchises across
                            India.
                        </p>
                        <div className="text-center">
                            <button className="btn btn-warning btn-lg mb-3">
                                JOIN THE JOURNEY
                            </button>
                        </div>
                    </div>
                    <div className="col-md-5 text-center mb-5">
                        <img
                            src="https://pn-paul.netlify.app/image/first.jpg"
                            alt=""
                            className="img123"
                        />
                    </div>
                </div>
            </div>

            {/* Second Section */}
            <div className="container-fluid c">
                <div className="row">
                    <div className="col-md-2" />
                    <div className="col-md-8 text-center">
                        <h1 className="text-white d">MEDIA MENTIONS</h1>
                        <p className="text-white e">
                            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eaque
                            maxime quia placeat quasi saepe minima vel corrupti quas quos
                            aspernatur deserunt debitis inventore reprehenderit delectus eius
                            ut sint, vero asperiores!
                        </p>
                        <button className="btn btn-warning">Know More</button>
                    </div>
                    <div className="col-md-2 mb-5" />
                </div>
            </div>

            {/* Explore Our Brand Section */}
            <div className="container mt-3 p-5">
                <h2 className="text-center x">
                    EXPLORE
                    <b style={{ color: 'orange' }}> OUR BRAND</b>
                </h2>

                <div className="row">
                    <div className="col-md-3 mb-3 aos-init aos-animate" data-aos="fade-right">
                        <img src="https://pn-paul.netlify.app/image/ffpic1.jpg" alt="" className="w-100" />
                    </div>
                    <div className="col-md-3 mb-3">
                        <img src="https://pn-paul.netlify.app/image/ffpic2.jpg" alt="" className="w-100" />
                    </div>
                    <div className="col-md-3 mb-3">
                        <img src="https://pn-paul.netlify.app/image/ffpic3.jpg" alt="" className="w-100" />
                    </div>
                    <div className="col-md-3 mb-3">
                        <img src="https://pn-paul.netlify.app/image/ffpic4.jpg" alt="" className="w-100" />
                    </div>
                </div>
            </div>

            {/* Repeated Media Mentions Section */}
            <div className="container-fluid c">
                <div className="row">
                    <div className="col-md-2" />
                    <div className="col-md-8 text-center">
                        <h1 className="text-white d">EXPERIENCE OUR CONCEPTS</h1>
                        <p className="text-white e">
                            Moving beyond just offering Indian, international, and fusion cuisines, our restaurants create magic with our special events, mood-setting music, Insta-worthy aesthetics, and tongue-tingling signatures! Head over to experience it for yourself!
                        </p>
                        <button className="btn btn-warning">Know More</button>
                    </div>
                    <div className="col-md-2 mb-5" />
                </div>
            </div>
        </>
    )
}

export default Franchise