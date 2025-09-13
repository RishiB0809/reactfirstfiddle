import React from 'react'

function Carrers() {
    return (
        <>
            <div className="container-fluid a">
                <div className="row">
                    <div className="col-md-2">

                    </div>
                    <div className="col-md-8">
                        <h1 className="h">Careers</h1>

                    </div>
                    <div className="col-md-2">

                    </div>

                </div>
                {/* row ends */}

            </div>
            {/* container-fluid ends */}

            <div className="container">
                <div className="row">
                    <div className="col-md-12 mb-1 mt-5 ">
                        <p className="text-center d">COME WORK <b style={{ color: 'orange' }}>WITH US!</b></p>
                        <p className="p1 mb-4">First Fiddle is all about innovation, creativity and understanding ever-changing
                            consumer
                            needs. The
                            work environment enables both professional and personal growth.</p>

                    </div>
                    <div className="row">
                        <div className="col-md-12 mb-4 mt-5 ">
                            <p className="text-center d">HOW TO <b style={{ color: 'orange' }}>APPLY!</b></p>
                            <p className="p1 mb-4">First Fiddle is all about innovation, creativity and understanding ever-changing
                                consumer needs. The work environment enables both professional and personal growth</p>

                        </div>


                    </div>

                </div>
                {/* row ends */}
            </div>
            {/* container ends */}

            <div className="container">
                <div className="row">
                    <div className="col-md-5 mt-3 ms-3">
                        <h4 style={{ fontweight: 400 }} className="mt-5 ms-1">Steep learning curve</h4>
                        <p className="p2">Talent and merit are rewarded at First Fiddle Restaurants. Add value, and see yourself
                            grow!</p>

                        <h4 style={{ fontweight: 400 }} className="mt-5 ms-1">Growth opportunities</h4>
                        <p className="p2">Talent and merit are rewarded at First Fiddle Restaurants. Add value, and see yourself
                            grow!</p>

                        <h4 style={{ fontweight: 400 }} className="mt-5 ms-1">Exciting work environment</h4>
                        <p className="p2">Work in a highly motivated environment with talented people. A positive work environment,
                            ensures a productive and happy you.</p>


                    </div>
                    {/* col div */}

                    <div className="col-md-6 mb-5 ms-1">
                        <div className="card" style={{ boxShadow: '1px 1px 12px #020001' }}>
                            <h5 className="mt-2 ms-4" style={{ fontweight: 400 }}>Share your Details</h5>
                            <div className="card-body">
                                <form action="">
                                    <div className="mb-4">
                                        <label for className="mb-2">Your Name:</label>
                                        <input type="text" className="form-control" placeholder="Name" />

                                    </div>

                                    <div className="mb-4">
                                        <label for className="mb-2">Your Email:</label>
                                        <input type="email" className="form-control" placeholder="Email" />

                                    </div>

                                    <div className="mb-4">
                                        <label for className="mb-2">Your Phone:</label>
                                        <input type="tel" className="form-control" placeholder="Phone" />

                                    </div>

                                    <div className="mb-4">
                                        <label for className="mb-2">Message:</label>
                                        <input type="text" className="form-control" placeholder="Message" />

                                    </div>
                                    <div className="mt-5">
                                        <button className="btn btn-warning btn-lg text-light">submit</button>
                                    </div>
                                </form>

                            </div>

                        </div>

                    </div>
                    {/* col div */}

                </div>
                {/* row ends */}

            </div>
            {/* conatiner ends */}
        </>
    )
}

export default Carrers