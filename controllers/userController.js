const User=require('../models/user');

//create an user
exports.createUser=async(req,res)=>{
    try{
        const user=await User.create(req.body);
        res.status(201).json({user});
    }catch(err){
        res.status(400).json({error: err.message});
    }
}

//get all users
exports.getUsers=async(req,res)=>{
    try{
        const users=await User.find();
        res.status(200).json({users});
    }catch(err){
        res.status(400).json({error: err.message});
    }
}