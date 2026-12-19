import user from '../model/userModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from "bcrypt";
export async function login(req,res){
    try {
            const {email,password} = req.body;
            const User = await user.findOne({email});
            // console.log(User);
            // User
            if(!User){
                return res.status(401).json({message:"Authentication failed"});

            }
            // console.log(User.password);

            const match =   bcrypt.compareSync(password,User.password);
            if(!match){
                return res.status(401).json({message:"Authentication failed"});
                 
            }
            // create jwt Token
            const token = jwt.sign({userId:User._id,role:User.role},process.env.jwt,{expiresIn:"1hrs"});

            res.status(200).cookie("jwt",token,{  httpOnly: true, 
        secure: true,  sameSite: "none" }).json({message:"userLogin successfully",token,userId:User._id,Role:User.role});

    } catch (error) {
        console.log("contorller/loginController.js/login()==>",error);
        res.status(500).json({message:"login failed"});
    }
}
