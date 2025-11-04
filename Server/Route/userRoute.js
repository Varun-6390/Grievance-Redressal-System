const User = require('../models/User');
const express = require('express');
// const sendEmail = require('../utills/sendEmail');
const router = express.Router();

router.post('/', async (req, res) => {
    const {email, name} = req.body;
    const user = await new User(req.body);
    user.save();
    res.json("Register Successfully");


});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const result = await User.findOne({ email: email });
    if (!result) {
        return res.json({ message: "Details not found" });
    }
    if (password == result.password) {
        return res.json({
            message: "Login Successfully", user: {
                role: 'student',
                id: result._id,
                email: result.email,
                name: result.name
            }
        })
    }
    else {
        return res.json({ message: "Wrong Password!! Try again" });
    }
})

router.get('/', async (req, res) => {
    const user = await User.find({ status: 'active' }).populate('department').populate('branch').populate('course').populate('college').populate('session');
    return res.json(user);
})
router.get('/blocked/', async (req, res) => {
    const user = await User.find({ status: 'blocked' }).populate('department').populate('branch').populate('course').populate('college').populate('session');
    return res.json(user);
})

router.get('/:id', async (req, res) => {
    const user = await User.findOne({ _id: req.params.id }).populate('department').populate('branch').populate('course').populate('college').populate('session');
    return res.json(user);
})

router.put('/change/:id', async (req, res) => {
    const { op, np, cnp } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) {
        return res.json("User Not Found");
    }
    if (!(user.password == op)) {
        return res.json("old password not matched")
    }
    if (op == np) {
        return res.json("Old and new Password are same")
    } else {
        if (np == cnp) {
            try {
                const u = await User.findByIdAndUpdate(req.params.id, { password: cnp })
                return res.json("Password changed successfuly")
            } catch (er) {
                console.log(er)
            }
        } else {
            return res.json(" new password and confirm new password not matched")
        }
    }
})

router.put('/status/:id', async (req, res) => {
    const status = await User.findByIdAndUpdate(req.params.id, { status: 'blocked' })
    return res.json('Blocked')
})
router.put('/unblock/:id', async (req, res) => {
    const status = await User.findByIdAndUpdate(req.params.id, { status: 'active' })
    return res.json('UnBlocked')
})

router.delete('/:id', async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.id);
    return res.json("Deleted Successfully");
})
module.exports = router