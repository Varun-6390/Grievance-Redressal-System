const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');

const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/user',require('./Route/userRoute'));
app.use('/api/admin',require('./Route/adminRoute'));
app.use('/api/department',require('./Route/departmentRoute'));
app.use('/api/college',require('./Route/collegeRoute'));
app.use('/api/session',require('./Route/sessionRoute'));
app.use('/api/branch',require('./Route/branchRoute')); 
app.use('/api/course',require('./Route/courseRoute'));
app.use('/api/complainttype',require('./Route/complainttypeRoute'));
app.use('/api/complaint',require('./Route/complaintRoute'));
app.use('/api/message/',require('./Route/messageRoute'));
app.use('/api/adminDashboard/',require('./Route/AdminDashboardRoute'));
app.use('/api/studentDashboard/',require('./Route/StudentDashboardRoute'));
const URL='mongodb://localhost:27017/grs'; 

mongoose.connect(URL)
    .then(()=>{
        console.log("database connected"); 
        
    })
    .catch(()=>{
        console.log("database failed");
        
    })

app.listen(5000,()=>{
    console.log("server is running"); 
})