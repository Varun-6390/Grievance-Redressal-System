import React from 'react'
import Logo from '../assets/images/logo.png'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Home() {
    return (
        <>

            <Header />

            {/* Hero start */}

            <div className="row bghero m-0 d-flex align-items-center mb-5">
                <div className="col-sm-8">
                    <p className='text-white fs-7 fw-bold'>Welcome To <span className='fs-8 fst-italic'>Grievance Redurssal Portal</span>
                        <span className='fs-1 fw-semibold text-decoration-underline'> "Your Voice Matters. We Listen, We Act."</span>
                    </p>
                </div>
                <div className="col-sm-3 h-100 d-flex align-items-end justify-content-end">
                    <div className="learn rounded-circle back-color text-white d-flex align-items-center justify-content-center">
                        <p className='fs-5 fw-bold mt-5'>Learn More
                            <p className=' text-center'><i class="fa-solid fa-arrow-down"></i></p>
                        </p>
                    </div>
                </div>
                <div className="col-sm-1"></div>
            </div>

            {/* Hero start */}

            {/* Services start */}

            <div className="row m-0 services-text services py-5">
                <h2>  | Our Services</h2>
                <div className="col-sm-3 mt-5 ms-3 px-5 border-start">
                    <i class="fa-solid fa-clipboard-list fs-8 ms-5 my-3"></i>
                    <h3 className='text-decoration-underline'>Complaint Type</h3>
                    <p >Categorizing complaints by type ensures efficient routing and faster resolution, empower students to voice concerns confidently and receive appropriate support.
                    </p>
                </div>

                <div className="col-sm-3 mt-5 px-5 border-start">
                    <i class="fa-solid fa-id-card fs-8 ms-5 my-3"></i>
                    <h3 className='text-decoration-underline'>Student Registraion</h3>
                    <p >Student registration ensures secure access and personalized grievance handling.A structured registration process lays the foundation for efficient and accountable redressal.
                    </p>
                </div>
                <div className="col-sm-3 mt-5 ps-5 border-start">
                    <i class="fa-solid fa-calendar-days fs-8 ms-5 my-3"></i>
                    <h3 className='text-decoration-underline'>Latest News</h3>
                    <p >The latest news section keeps students updated on policy changes, resolutions, and events.It enhances awareness, promotes engagement, and fosters a proactive grievance culture.
                    </p>
                </div>
                <div className="col-sm-2 mt-5 ps-5 border-start">
                    <i class="fa-solid fa-hourglass-half fs-8 ms-2 my-3"></i>
                    <h3 className='text-decoration-underline'>Status</h3>
                    <p >Complaint status tracking provides clarity on progress, ensuring students stay informed.
                    </p>
                </div>
                <div><button type="button" class="btn btn-outline-success services-text py-2 px-3 rounded-4 fw-bold ms-5 mt-5">All Services</button></div>
            </div>

            {/* Services end */}

            {/* Benefits start */}

            <div className="container">
                <div className=" row m-0 py-5">
                    <div>
                        <button className='back-color text-light py-2 px-4 mb-5 border-0 rounded-right-top'>BENEFITS</button>
                    </div>
                    <div className="col-sm-4 border benefit benefit1 d-flex justify-content-center justify-text ">
                        <div className="w-50 py-4">
                            <h2 className='fw-bold'>Availability</h2>
                            <p>Availability ensures that grievance services are accessible to students when they need them most.It reflects the portal’s operational readiness, including staff presence and response hours.</p>
                        </div>
                    </div>
                    <div className="col-sm-4 border benefit2 d-flex justify-content-center justify-text">
                        <div className="w-50 py-4">
                            <h2 className='fw-bold'>Efficiency</h2>
                            <p>Efficiency minimizes delays, optimizes resource use, and enhances overall user satisfaction.A highly efficient portal reflects institutional commitment to responsive and student-centric governance.</p>
                        </div>
                    </div>
                    <div className="col-sm-4 border benefit3 d-flex justify-content-center justify-text">
                        <div className="w-50 py-4">
                            <h2 className='fw-bold'>Trust</h2>
                            <p>When students feel heard and protected, they engage more openly with the system.A trustworthy portal strengthens the bond between students and the institution, fostering a safe academic environment.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Benefits end */}

            <Footer />

        </>

    )
}

export default Home