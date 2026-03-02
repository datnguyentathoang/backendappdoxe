"use strict";
const ParkingSpot = require('../models/ParkingSpot');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const {
  BadRequestError,
  ConflictRequestError,
  AuthFailureError,
} = require("../core/error.respone");
const { getInfoData } = require("../utils");
class AccessService {
    static signUp = async ({ username, password }) => {
        const existingUser = await User.findOne({ username });
         if (existingUser) {
           return res.status(400).json({ message: 'User already exists' });
         }
       
         // mã hóa mật khẩu
         const hashedPassword = await bcrypt.hash(password, 10);
       
         const user = new User({
           username,
           password: hashedPassword
         });
       
         await user.save();
       
        return {
          code: "201",
          metadata: {
            shop: getInfoData({
              field: ["_id", "name", "email"],
              object: newShop,
            }),
            token,
          },
        };
    }
}