const User = require("../models/user");
const { hashPassword, comparePassword } = require("../utils/hash");
const { signToken, verifyToken } = require("../utils/jwt");

const signup = async (req, res, next) => {
  try {
    const { name, email, password, role = "user"} = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "all fields are not present",
        errorCode: 400,
      });
    }
    

    if (password.length < 6) {
      return res.status(400).json({
        message: "password muxt not be less than 6 charecters",
        errorCode: 400,
      });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "user already exist",
        errorCode: 400,
      });
    }
    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    const token = signToken({ id: user._id, role: user.role });

    res.cookie("token", token, {          //this will be used in web automatically
      httpOnly: true,
      sameSite: "lax",
      secure: false, // true only in HTTPS
    });



    res.status(200).json({
      message: "signup successful",
      token,          // this will be used in app and to be stored in EncryptedSharedPreferences/ Android Keystore/ other libraries(best)
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "failed to signup",
      err: err,
    });
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "all fields not present",
        statusCode: 400,
      });
    }
    const user = await User.findOne({ email }).select("+password");

    //if user exist
    if (!user) {
      return res.status(400).json({
        message: "user not registered",
        statusCode: 400,
      });
    }

    const isPasswordCorrect = await comparePassword(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: "incorrect password",
        statusCode: 400,
      });
    }

    const token = signToken({ id: user._id, role: user.role });
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // true only in HTTPS
    });

    res.status(200).json({
      message: "logged in successfully",
      token,
      user: {
        userId: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "failed to login",
      error: err.message,
    });
  }
};

const logout = async (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    sameSite: "lax",
    expires: new Date(0),
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};
// for android logout--> dont call this, do in clint: secureStorage.delete("jwt")/ or where ever u r storing the token

module.exports = { signup, login, logout };
