import logo from '../assets/images/logo.png'
import {Link} from 'react-router'

const Header = () => {
  return (
    <>
        <div className="row  m-0 d-flex nav-color align-items-center">
          <div className="col-sm-2 offset-sm-1">
            <img src={logo} alt="logo"  className='img-fluid py-2' style={{maxHeight:"70px"}}/>
          </div>
          <div className="col-sm-6 d-flex justify-content-center">
            <nav class="navbar navbar-expand-lg back-color rounded-5  d-inline-block ">
              <div class="container-fluid">
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                  <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                  <ul class="navbar-nav me-auto  mb-lg-0">
                    <li class="nav-item">
                      <Link class="nav-link text-light rounded-5 px-3" aria-current="page" to="/">Home</Link>
                    </li>
                    <li class="nav-item">
                      <Link class="nav-link text-light mx-3 rounded-5 px-3" aria-current="page" to="/admin">Login As Admin</Link>
                    </li>
                    <li class="nav-item">
                      <Link class="nav-link text-light mx-3 rounded-5 px-3" aria-current="page" to="/student">Login As Student</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          </div>
          <div className="col-sm-2 offset-sm-1">
            <Link to='/Register' class=" text-decoration-none back-color text-light login rounded-5 py-2 px-4" >New User / Register</Link>
          </div>
        </div>
    </>
  )
}

export default Header