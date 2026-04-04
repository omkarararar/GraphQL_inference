const User=require('../models/user');

//create an user
exports.createUser=async(req,res)=>{
    console.log("create an user called");
    try{
        const user=await User.create(req.body);
        res.status(201).json({message: "user added",user});
    }catch(err){
        res.status(500).json({error: err.message});
    }
}

//get all users
exports.getUsers=async(req,res)=>{
    console.log("get users called");
    try{
        const users=await User.find();
        res.status(200).json({message:"all users;",users});
    }catch(err){
        res.status(500).json({error: err.message});
    }
}

//deletes an user by id
exports.deleteUser=async(req,res)=>{
    console.log("delete user called");
    try{
        const user=await User.findByIdAndDelete(req.params.id);
        if(!user){
            return res.status(404).json({message: "user not found"});
        }
        res.status(200).json({message: "user deleted"});
    }catch(err){
        res.status(500).json({error: err.message});
    }
}


//update an user by id
exports.updateUser=async(req,res)=>{
    console.log("update user called");
    try{
        const user=await User.findByIdAndUpdate(req.params.id,req.body,{new: true});
        if(!user){
            return res.status(404).json({message: "user not found"});
        }
        res.status(200).json({message:"user details updated",user});
    }catch(err){
        res.status(500).json({error: err.message});
    }
}