const express = require('express')
const router = express.Router()
const cors = require('cors')
const { test, registerUser, loginUser, jwtVerify, logoutUser} = require('../controllers/authControllers')
const { sharePost, retrievePost } = require('../controllers/shareControllers')

// middleware
router.use(
    cors({
        credentials: true,
        origin: 'http://localhost:5173'
    })
)

router.get('/', test)
router.post('/register', registerUser)
router.post('/login', loginUser)
router.post('/logout',logoutUser)
router.get('/me', jwtVerify)
router.post('/post', sharePost)
router.post('/retrieve', retrievePost)

module.exports = router