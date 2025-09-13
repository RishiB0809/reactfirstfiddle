import React from 'react'

function Contact() {
    return (
        <>
            <div className="container-fluid a">
                <div className="row">
                    <div className="col-md-2">

                    </div>
                    <div className="col-md-8">
                        <h1 className="h">contact us</h1>

                    </div>
                    <div className="col-md-2">

                    </div>

                </div>
                {/* row ends */}

            </div>
            {/* container-fluid ends */}

            <div className="container">
                <div className="row mb-4">
                    <div className="col-md-6 mt-4 ">
                        <h2 className="mt-4 mb-4 h3">Contact with us</h2>
                        <form action="">
                            <div className="mb-3 mt-4" style={{ fontWeight: '100' }}>
                                <input type="text" className="form-control" placeholder="Name" />
                            </div>
                            {/* name */}

                            <div className="mb-3 mt-4" style={{ fontWeight: '100' }}>
                                <input type="email" className="form-control" placeholder="Email" />
                            </div>
                            {/* email */}

                            <div className="mb-3 mt-4" style={{ fontWeight: '100' }}>
                                <input type="tel" className="form-control" placeholder="Phone" />
                            </div>
                            {/* Phone */}

                            <div className="mb-3 mt-4" style={{ fontWeight: '100' }}>
                                <input type="text" className="form-control" placeholder="Message" />
                            </div>
                            {/* Message */}
                        </form>
                        <button className="btn btn-warning btn-lg text-light">Submit</button>

                    </div>

                    <div className="col-md-5 mt-4 mb-4 ms-1">
                        <h2 className="mt-4 mb-4 h3">Contact info</h2>
                        <h6 style={{ color: 'orange' }}>Address</h6>
                        <p>6, Chanakyapuri Shopping Complex, 48, Malcha Marg, New Delhi 110021</p>

                        <h6 style={{ color: 'orange' }}>For Franchise Enquiry</h6>
                        <p>MOBILE: <a href="" style={{ color: 'orange', textDecoration: 'none' }}>+91 9313663486</a></p>
                        <p>EMAIL: <a href="" style={{ color: 'orange', textDecoration: 'none' }}>franchise@firstfiddle.in</a></p>

                        <h6 style={{ color: 'orange' }}>For HR Enquiry</h6>
                        <p>MOBILE: <a href="" style={{ color: 'orange', textDecoration: 'none' }}>+91 9999304427</a></p>
                        <p>EMAIL: <a href="" style={{ color: 'orange', textDecoration: 'none' }}> hr@firstfiddle.in</a></p>

                        <h6 style={{ color: 'orange' }}>For Other Enquiry</h6>
                        <p>MOBILE: <a href="" style={{ color: 'orange', textDecoration: 'none' }}>7676380000</a></p>
                        <p>EMAIL: <a href="" style={{ color: 'orange', textDecoration: 'none' }}>customercare@firstfiddle.in</a></p>

                        <p className="mb-3">Open: Monday - Saturday 10:30 - 19:30</p>


                    </div>

                </div>
                {/* row ends */}



            </div>
            {/* container */}
        </>
    )
}

export default Contact