const User = require('../models/user')
const { hashPassword, comparePassword} = require('../helpers/auth')
const jwt = require('jsonwebtoken')

const test = (req, res) => {
    res.json('test is working')
}

const registerUser = async (req,res) => {
    try {
        const {name, email, password} = req.body
        if(!name) {
            return res.json({
                error: 'name is required'
            })
        }
        if(!password || password.length < 6) {
            return res.json({
                error: 'Password is required and should be more than 6 characters long'
            })
        }
        const exist = await User.findOne({email})
        if(exist) {
            return res.json({
                error: 'Email is taken already'
            })
        }
        const hashedPassword = await hashPassword(password)

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        })

        return res.json(user)
    } catch (error) {
        console.log(error)
    }
}

const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body
        const user = await User.findOne({email})
        if(!user) {
            return res.status(404).json({
                error: 'No user found'
            })
        }

        const match = await comparePassword(password, user.password)
        if(match) {
            const safeUser = {
                id: user._id,
                name: user.name,
                email: user.email,
            };
            jwt.sign({email: user.email, id: user._id, name: user.name},process.env.JWT_SECRET, {}, (err, token) => {
                if(err) throw err
                res.cookie('token',token, {
                    httpOnly: true
                }).json(safeUser)
            })
        } else {
            res.status(401).json({
                error: 'Wrong password'
            })
        }
    } catch (error) {
        console.log(error) 
    }
}

const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,   // set true in production (HTTPS)
    sameSite: "strict"
  });
  res.status(200).json({ message: "Logged out successfully" });
}

const jwtVerify = (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ loggedIn: false });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
        return res.status(403).json({ loggedIn: false });
    }
    return res.json({ loggedIn: true, user: user });
  });
}


module.exports = {
    test,
    registerUser,
    loginUser,
    logoutUser,
    jwtVerify
}