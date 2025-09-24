var express = require('express');
var router = express.Router();
const User = require ('../models/user');
const bcrypt = require('bcrypt');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* POST register page. */
router.post('/register', async function(req, res, next) {
  try {
    const { email, password } = req.body;
    const newUser = await User.create({ email, password });
    res.status(201).json({ success: true, message: 'User registered successfully', user: newUser });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Registration failed', error: error.message });
  }
});

/* POST login page. */
router.post('/login', async function(req, res, next) {
   try {
    const { email, password } = req.body;
    const userFromDb = await User.findOne({ where: { email } })

      if (!userFromDb) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
       const passwordMatch = await bcrypt.compare(password, userFromDb.password);
     if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Invalid Credentials' });
    }
      res.status(200).json({ success: true, message: 'Login successful', userFromDb });
    
    }catch(error){
      res.status(500).json({ success: false, message: 'Login failed', error: error.message });
}    
});
  
  
module.exports = router;
