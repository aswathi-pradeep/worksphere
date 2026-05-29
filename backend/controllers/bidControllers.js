const Bid=require('../models/Bid');
const Job =require('../models/Job');

//create bid

exports.createBid=async(req,res)=>{
    try {
        const {amount,proposal,jobId}=req.body;

        if(req.user.role !=="freelancer"){
           return res.status(403).json({ message: "Only freelancers can bid" });
        }

        const alreadyBid=await Bid.findOne({
            job:jobId,
            freelancer:req.user._id,
        });
        if(alreadyBid){
           return res.status(400).json({ message: "You already placed a bid" });
        }
        const bid=await Bid.create({
            amount,
            proposal,
            job:jobId,
            freelancer:req.user._id,
        });
        res.status(201).json(bid);
    } catch (error) {
        res.status(500).json({message:"Server error"})
        console.log(error)
    }
};


//get bid for a job

exports.getBidsByJob=async(req,res)=>{
    try {
        const job=await Job.findById(req.params.jobId);
        if(!job){
           return res.status(404).json({ message: "Job not found" });
        }

 //Only job owner can view bids
        if(job.client.toString() !== req.user._id.toString()){
          return res.status(403).json({ message: "Not authorized" });
        }
        
        const bids=await Bid.find({job:req.params.jobId})
        .populate("freelancer","name email");

        res.json(bids);
    } catch (error) {
        res.status(500).json({message:"server error"});
    }
};