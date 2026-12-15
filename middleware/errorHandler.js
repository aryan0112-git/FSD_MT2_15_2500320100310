module.exports=(error,req,res,next)=>{
 console.error(error.message);
 if(error.name==="ValidationError"||error.name==="CastError") return res.status(400).json({success:false,message:error.message});
 res.status(500).json({success:false,message:"Internal server error"});
};
