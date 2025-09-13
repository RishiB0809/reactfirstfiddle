import React from 'react'

function Slider() {
    return (
        <>
            <div className="carousel slide" data-bs-ride="carousel" id="s">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#s" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#s" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#s" data-bs-slide-to="2"></button>
                </div>



                <div className="carousel-inner">
                    <div className="carousel-item active" data-bs-interval="4000">
                        <img src="https://pn-paul.netlify.app/image/slidwr33.jpg" alt="" className="w-100" />

                        <div className="carousel-caption">
                            {/* <h1>Hello Gwalior</h1> */}
                        </div>


                    </div>

                    <div className="carousel-item" data-bs-interval="4000">
                        <img src="https://pn-paul.netlify.app/image/slider1.jpg" alt="" className="w-100" />
                    </div>1
                    <div className="carousel-item" data-bs-interval="4000">
                        <img src="https://pn-paul.netlify.app/image/slider22.jpg" alt="" className="w-100" />
                    </div>2
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#s" data-bs-slide="prev"><span className="carousel-control-prev-icon"></span></button>
                <button className="carousel-control-next" type="button" data-bs-target="#s" data-bs-slide="next"><span className="carousel-control-next-icon"></span></button>


            </div>
        </>
    )
}

export default Slider