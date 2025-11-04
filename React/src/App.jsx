import './App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router'
import Home from './pages/Home';
import Register from './pages/user/Register';
import Student from './pages/user/Student';
import Dashboard from './pages/admin/Dashboard';
import Session from './pages/admin/Session';
import College from './pages/admin/College';
import User from './pages/admin/User';
import Admin from './pages/admin/Admin';
import Department from './pages/admin/Department';
import Branch from './pages/admin/Branch';
import Course from './pages/admin/Course';
import StudentDashboard from './pages/user/StudentDashboard';
import Profile from './pages/user/Profile';
import Message from './pages/user/Message';
import Complaint from './pages/user/Complaint';
import ComplaintType from './pages/admin/ComplaintType';
import ComplaintAll from './pages/admin/ComplaintAll';
import NotProcessed from './pages/admin/NotProcessed';
import PendingComplaint from './pages/admin/PendingComplaint';
import SolvedComplaint from './pages/admin/SolvedComplaint';
import DiscussionForum from './pages/admin/DiscussionForum';
import ViewAnswer from './pages/user/ViewAnswer';
import AnswerView from './pages/admin/AnswerView';
import ChangePassword from './pages/admin/ChangePassword';
import ChangePassUser from './pages/user/ChangePassUser';
import EditProfile from './pages/user/EditProfile';
import AdminHome from './pages/admin/AdminHome';
import BlockedUser from './pages/admin/BlockedUser';
import StudentHome from './pages/user/StudentHome';


function App() {
  return(
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/student' element={<Student/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/admin' element={<Admin/>}/>
          
          {/* Admin Dashboard Start*/}
          
          <Route path='/dashboard/' element={<Dashboard/>}>
              <Route index element={<AdminHome/>}></Route>
              <Route path='session' element={<Session/>}></Route>
              <Route path='college' element={<College/>}></Route>
              <Route path='user' element={<User/>}></Route>
              <Route path='blockeduser' element={<BlockedUser/>}></Route>
              <Route path='department' element={<Department/>}></Route>
              <Route path='branch' element={<Branch/>}></Route>
              <Route path='course' element={<Course/>}></Route>
              <Route path='discussionforum' element={<DiscussionForum/>}></Route>
              <Route path='answer-view/:id' element={<AnswerView/>}></Route>
              <Route path='complainttype' element={<ComplaintType/>}></Route>
              <Route path='complaintall' element={<ComplaintAll/>}></Route>
              <Route path='notprocessed' element={<NotProcessed/>}></Route>
              <Route path='pendingcomplaint' element={<PendingComplaint/>}></Route>
              <Route path='solvedcomplaint' element={<SolvedComplaint/>}></Route>
              <Route path='changepassword' element={<ChangePassword/>}></Route>
          </Route>
          {/* Admin Dashboard End*/}

          {/* Student Dashboard Start */}

          <Route path='/studentdashboard/' element={<StudentDashboard/>}>
          <Route index element={<StudentHome/>}></Route>
              <Route path='profile' element={<Profile/>}></Route>
              <Route path='message' element={<Message/>}></Route>
              <Route path='view-answer/:id' element={<ViewAnswer/>}></Route>
              <Route path='complaint' element={<Complaint/>}></Route>
              <Route path='changepassuser' element={<ChangePassUser/>}></Route>
              <Route path='editprofile' element={<EditProfile/>}></Route>
          </Route>

          {/* Student Dashboard End */}

        </Routes>
      </Router>
    </>
  );
}

export default App
