import React, { useEffect } from 'react'
import { Outlet } from 'react-router'
import Logo from '../../assets/images/logo.png'
import { Link } from 'react-router'

const StudentDashboard = () => {
    const role = localStorage.getItem('userRole')
    const username = localStorage.getItem('userName');
    if (!(role == "student")) {
        window.location.href = "/student"
    }

    const handleLogout = () => {
        localStorage.removeItem('role')
        localStorage.removeItem('id')
        localStorage.removeItem('email')
        localStorage.removeItem('name')
        window.location.href = '/student'
    }

    useEffect(() => {

        // Navigation width toggle
        let toggle = document.querySelector('.admin-dashboard-toggle');
        let navigation = document.querySelector('.admin-dashboard-navigation');
        let main = document.querySelector('.admin-dashboard-main');

        toggle.onclick = function () {
            navigation.classList.toggle('active');
            main.classList.toggle('active');
        }

        // Stable hover in navigation

        let list = document.querySelectorAll('.admin-dashboard-navigation li');
        function activeLink() {
            list.forEach((item) =>
                item.classList.remove('hovered'));
            this.classList.add('hovered');
        }
        list.forEach((item) => item.addEventListener('mouseover', activeLink));

    }, [])

    useEffect(() => {
        const intervalId = setInterval(() => {
            var a = new Date();
            var weekDay;
            var month;
            var weekDayNumber = a.getDay();
            var monthNumber = a.getMonth();
            var date = a.getDate();
            var year = a.getFullYear();
            var hour = a.getHours();
            var minute = a.getMinutes();
            var second = a.getSeconds();
            var time;
            switch (weekDayNumber) {
                case 0:
                    weekDay = "Sunday";
                    break;
                case 1:
                    weekDay = "Monday";
                    break;
                case 2:
                    weekDay = "Tuesday";
                    break;
                case 3:
                    weekDay = "Wednesday";
                    break;
                case 4:
                    weekDay = "Thursday";
                    break;
                case 5:
                    weekDay = "Friday";
                    break;
                case 6:
                    weekDay = "Saturday";
                    break;
            }
            switch (monthNumber) {
                case 0:
                    month = "January";
                    break;
                case 1:
                    month = "Feburary";
                    break;
                case 2:
                    month = "March";
                    break;
                case 3:
                    month = "April";
                    break;
                case 4:
                    month = "May";
                    break;
                case 5:
                    month = "June";
                    break;
                case 6:
                    month = "July";
                    break;
                case 7:
                    month = "August";
                    break;
                case 8:
                    month = "September";
                    break;
                case 9:
                    month = "October";
                    break;
                case 10:
                    month = "November";
                    break;
                case 11:
                    month = "December";
                    break;
            }
            time = `${weekDay}, ${month} ${date}, ${year} at ${(hour % 12).toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:${second.toString().padStart(2, '0')} ${(hour < 12) ? "AM" : "PM"}`;
            document.getElementById("clk").innerHTML = "<i class='fa-regular fa-clock'></i>" + time;
        }, 1000)
        return () => clearInterval(intervalId);
    }, []);

    return (
        <>
            <div class="admin-dashboard m-0 p-0 overflow-scroll vh-100">
                <div class="admin-dashboard-container m-0 p-0 position-relative w-100">
                    <div class="admin-dashboard-navigation m-0 p-0 position-fixed h-100">
                        <ul class="list-unstyled position-absolute top-0 start-0 ps-2 w-100">
                            <li class="position-relative w-100 pe-none">
                                <Link to="#" class="position-relative d-block w-100 d-flex text-decoration-none ">
                                    <span class="admin-dashboard-icon position-relative d-block text-center"><i class="fa-solid fa-walkie-talkie"></i></span>
                                    <span class="admin-dashboard-title position-relative d-block px-2 text-start">GRS</span>
                                </Link>
                            </li>
                    
                            <li class="position-relative w-100">
                                <Link to="/studentdashboard/" class="position-relative d-block w-100 d-flex text-decoration-none ">
                                    <span class="admin-dashboard-icon position-relative d-block text-center"><i class="fa-solid fa-bars"></i></span>
                                    <span
                                        class="admin-dashboard-title position-relative d-block px-2 text-start">Dashboard</span>
                                </Link>
                            </li>
                            <li class="position-relative w-100">
                                <Link to="/studentdashboard/Profile" class="position-relative d-block w-100 d-flex text-decoration-none ">
                                    <span class="admin-dashboard-icon position-relative d-block text-center"><i
                                        class="fa-regular fa-face-smile"></i></span>
                                    <span class="admin-dashboard-title position-relative d-block px-2 text-start">User Profile</span>
                                </Link>
                            </li>
                            <li class="position-relative w-100">
                                <Link to="/studentdashboard/Complaint" class="position-relative d-block w-100 d-flex text-decoration-none ">
                                    <span class="admin-dashboard-icon position-relative d-block text-center"><i class="fa-solid fa-clipboard-list"></i></span>
                                    <span
                                        class="admin-dashboard-title position-relative d-block px-2 text-start">Complaints</span>
                                </Link>
                            </li>
                            <li class="position-relative w-100">
                                <Link to="/studentdashboard/Message" class="position-relative d-block w-100 d-flex text-decoration-none ">
                                    <span class="admin-dashboard-icon position-relative d-block text-center"><i class="fa-solid fa-comment"></i></span>
                                    <span class="admin-dashboard-title position-relative d-block px-2 text-start">Message</span>
                                </Link>
                            </li>
                            <li class="position-relative w-100">
                                <Link to="/studentdashboard/changepassuser" class="position-relative d-block w-100 d-flex text-decoration-none ">
                                    <span class="admin-dashboard-icon position-relative d-block text-center"><i class="fa-solid fa-keyboard"></i></span>
                                    <span class="admin-dashboard-title position-relative d-block px-2 text-start">Change Password</span>
                                </Link>
                            </li>
                            <li class="position-relative w-100">
                                <Link onClick={handleLogout} class="position-relative d-block w-100 d-flex text-decoration-none ">
                                    <span class="admin-dashboard-icon position-relative d-block text-center"><i class="fa-solid fa-right-from-bracket"></i></span>
                                    <span class="admin-dashboard-title position-relative d-block px-2 text-start">Logout</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div class="admin-dashboard-main position-absolute vh-100">
                        <div class="admin-dashboard-topbar w-100 d-flex align-items-center justify-content-between px-5 py-2">
                            <div
                                class="admin-dashboard-toggle position-relative d-flex align-items-center justify-content-between">
                                <span ><i class="fa-solid fa-bars fs-2"></i></span>
                            </div>
                            <div>
                                <h2 className='w-100 text-dashboard'>Welcome , {username} !</h2>

                            </div>
                            <div className="p-0 text-primary fs-5" id="clk"></div>

                        </div>
                        <div class="dashboard-outlet">
                            <Outlet />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default StudentDashboard


{/* <div className="row m-0 px-3">
                <div className="col-sm-3 dashboard rounded-5 my-2 shadow">
                    <div className='dashboard-header'>
                        <img src={Logo} alt="logo" height={110} />
                        <h4>What shall we do today!</h4>
                    </div>
                    <div className="dashboard-menu">
                        <ul className='list-unstyled'>
                            <Link className='text-decoration-none text-white fs-4' to="/studentdashboard/"><li className='py-2'><i class="fa-solid fa-bars"></i> Student Dashboard</li></Link>
                            <Link className='text-decoration-none text-white fs-4' to="/studentdashboard/Profile"><li className='py-2'><i class="fa-solid fa-hourglass-half"></i> Profile</li></Link>
                            <Link className='text-decoration-none text-white fs-4' to="/studentdashboard/Complaint"><li className='py-2'><i class="fa-solid fa-building-columns"></i> Complaint</li></Link>
                            <Link className='text-decoration-none text-white fs-4' to="/studentdashboard/Message"><li className='py-2'><i class="fa-solid fa-users"></i> Discusion Forum</li></Link>
                        </ul>
                    </div>
                </div>

                <div className="col-sm-9 my-2 p-0 border rounded-5 dashboard-right shadow-lg ">
                    <div className='py-3 row rounded-5 mx-1 sticky-top shadow bg-white d-flex align-items-center border-dark border-bottom'>
                        <h2 className='col-sm-7 text-dashboard'>Welcome, {username} !</h2>
                        <div className="col-sm-3 offset-sm-2">
                            <div class="btn-group">
                                <button type="button" class="btn btn-success py-2"><i class="fa-solid fa-user-graduate"></i> {username}</button>
                                <button type="button" class="btn btn-success dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false">
                                    <span class="visually-hidden">Toggle Dropdown</span>
                                </button>
                                <ul class="dropdown-menu accountoption">
                                    <li><Link class="dropdown-item" to="#">Forget Password</Link></li>
                                    <li><Link class="dropdown-item" to="/studentdashboard/changepassuser">Change Password</Link></li>
                                    <li><Link class="dropdown-item" onClick={handleLogout}>Logout</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="">
                        <Outlet />
                    </div>
                </div>
            </div> */}