import user from "../model/userModel.js";
import bcrypt from "bcrypt";
export async function createUser(req, res) {
  try {
    const { username, email, password, role } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Username, email and password are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters",
      });
    }
    const salt = 10;
    const hashedPassword = await bcrypt.hash(password, salt);

    const normalizedEmail = email.trim().toLowerCase();

    const existUser = user.findOne({
      email: normalizedEmail,
    });
    if (!existUser) {
      return res.status(409).json({ message: "user email is alredy exist" });
    }
    const newUser = new user({
      username: username,
      email: normalizedEmail,
      password: hashedPassword,
      role: role || "guest",
    });
    await newUser.save();
    res.status(201).json({ message: "user created successfully", user: newUser });
  } catch (error) {
    console.log("controller/userController/createUser()", error);
  }
}

export async function getAllUser(req, res) {
  try {
    const AllUser = await user.find();
    res.status(200).json({ message: "find all user", allUser: AllUser });
  } catch (error) {
    console.log("controller/userController/getAlluser()-->", error);
  }
}

export async function getUserById(req, res) {
  try {
    const userId = req.params.id;
    const User = await user.findById(userId);
    if (!User) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    res.status(200).json({ message: "getUser By id", user: User });
  } catch (error) {
    console.log("controller/UserController/findById()-->", error);
  }
}

export async function deleteAllUser(req, res) {
  try {
    const User = await user.deleteMany({});
    res.status(200).json({ message: "deleted all user ", user: User });
  } catch (error) {
    res.status(500).json({ message: "deleted all" });
  }
}

export async function updateUser(req, res) {
  try {
    const User = await user.findByIdAndUpdate(req.params.id, req.body, {returnDocument: "after"});
    // console.log(User);
    res.status(200).json({ message: "update  user ", user: User });
  } catch (error) {
    res.status(500).json({ message: "update user failed", error });
  }
}
export async function deleteById(req, res) {
    try {
        const User = await user.findByIdAndDelete(req.params.id);

        if (!User) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully",
            user: User
        });

    } catch (error) {
        res.status(500).json({
            message: "deleteById user failed",
            error: error.message
        });
    }
}
