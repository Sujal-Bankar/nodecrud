const User = require('../model/users');

const createUser=async(req,res)=>{
    try{
        const userData = await User.create(req.body);
        if(userData){
            return res.status(200).json({Message:"data added successfully"});
        }
        return res.status(400).json({Message:"data not added"});
    }
    catch(error){
        return res.status(500).json({Message:error.message});
    }
}
const getUsers=async(req,res)=>{
    try{
        const userData = await User.find();
        if(userData){
            return res.status(200).json({Message:"data fetched successfully",userData});
        }
        return res.status(400).json({Message:"data not fetched"});
    }
    catch(error){
        return res.status(500).json({Message:error.message});
    }
}
const getUser=async(req,res)=>{
    try{
        const userData = await User.findById(req.params.id);
        if(userData){
            return res.status(200).json({Message:"data fetched successfully",userData});
        }
        return res.status(400).json({Message:"data not fetched"});
    }
    catch(error){
        return res.status(500).json({Message:error.message});
    }
}
const updateUser=async(req,res)=>{
    try{
        const updateData = await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(updateData){
            return res.status(200).json({Message:"data updated successfully",updateData});
        }
        return res.status(400).json({Message:"data not updated"});
    }
    catch(error){
        return res.status(500).json({Message:error.message});
    }
}
const deleteUser=async(req,res)=>{
    try{
        const userData = await User.findByIdAndDelete(req.params.id);
        if(userData){
            return res.status(200).json({Message:"data deleted successfully",userData});
        }
        return res.status(400).json({Message:"data not deleted"});
    }
    catch(error){
        return res.status(500).json({Message:error.message});
    }
}
module.exports={createUser,getUsers,getUser,updateUser,deleteUser};