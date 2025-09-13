import React from 'react'

function Footer() {
    return (
        <>
            <div className="container-fluid text-white">
                <div
                    className="row row5 "
                    style={{ backgroundColor: 'rgba(0, 0, 0, 0.927)' }}
                >
                    <div className="col-md-1"></div>
                    <div className="col-md-3 mb-5">
                        <img
                            src="https://pn-paul.netlify.app/image/ff-logo-02.png"
                            alt=""
                            style={{ marginTop: '50px' }}
                        />
                    </div>
                    <div className="col-md-2"></div>

                    <div className="col-md-5 contact mb-3 mt-3">
                        <h1 style={{ fontFamily: 'prague' }}>
                            <span style={{ color: 'orange' }}>CONTACT</span> US
                        </h1>
                        <p className="p5">
                            We're a team focusing on redefining the way the hospitality
                            industry works by bringing in concept-based restaurants across
                            India. We are truly committed to catering to the ever-changing
                            cosmopolitan taste of the customer and revolutionizing the F & B
                            industry.
                        </p>

                        <div className="row mt-3">
                            <div className="col-md-6">
                                <h2 style={{ color: 'orange', fontFamily: 'prague' }}>Address</h2>
                                <p>
                                    S-357 2nd floor, Block S, Panchsheel Park South, Panchsheel
                                    Park, New Delhi, Delhi 110017
                                </p>
                            </div>

                            <div className="col-md-6">
                                <h4 style={{ color: 'orange', fontFamily: 'prague' }}>ENQUIRY</h4>
                                <p>
                                    Email:{' '}
                                    <span style={{ color: 'orange' }}>
                                        customercare@firstfiddle.in
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div className="row mt-3">
                            <div className="col-md-6">
                                <a href="#">
                                    <i className="icon fa-brands fa-facebook"></i>
                                </a>
                                <a href="#">
                                    <i className="icon fa-brands fa-instagram"></i>
                                </a>
                                <a href="#">
                                    <i className="icon fa-brands fa-whatsapp"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div
                className="container-fluid text-white"
                style={{ backgroundColor: 'black' }}
            >
                <div className="row">
                    <div className="col-md mt-2">
                        <h6
                            className="mt-2 mb-3 text-center"
                            style={{ fontWeight: 'lighter', fontSize: '15px' }}
                        >
                            EMPLOYEE POLICIES | PRIVACY POLICY | TERMS AND CONDITIONS | BLOG | APP
                            <br />
                            COPYRIGHT © 2021 FIRST FIDDLE F&B PRIVATE LIMITED
                        </h6>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer