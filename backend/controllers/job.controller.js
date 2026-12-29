import { Job } from "../models/job.model.js";
import { Company } from "../models/company.module.js";

// admin post karegaa job
export const postJob = async (req,res) => {
    try{
        const {title, description, requirements, salary, location, jobType, experience, position, companyId} = req.body;
        const userId = req.id;  
        
       // console.log(req.body);

        const experienceLevel = Number(experience);
        if(
            !title ||
            !description ||
            !requirements ||
            !salary ||
            !location ||
            !jobType ||
            experience === undefined ||
            experience === null ||
            experience === "" ||
            !Number.isFinite(experienceLevel) ||
            experienceLevel < 0 ||
            !position ||
            !companyId
        ){
            return res.status(400).json({
                message:"Something is missing.",
                success:false 
            })
        };
        const job = await Job.create({
            title,
            description,
            requirements: requirements.split(","),
            salary:Number(salary),
            location,
            jobType,
            experienceLevel,
            position,
            company:companyId,
            created_by:userId  
        });
        return res.status(201).json({
            message:"New job created successfully.",
            job,
            success:true 
        });

    }catch (error){
        console.log(error);
    }
}

// student k liye
export const getAllJobs = async (req,res) => {
    try{
        const jobs = await Job.find({}).populate({
            path:"company"
        }).sort({createdAt:-1}); 
        if(!jobs){
            return res.status(404).json({
                message:"Jobs not found.",
                success:false 
            })
        };
        return res.status(200).json({
            jobs,
            success:true
        }) 

    } catch(error) {
        console.log(error);
    }
}

// student
export const getJobById = async (req,res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId).populate("company");
            
        
            
        
        if(!job){
            return res.status(404).json({
                message:"Jobs not found.",
                success:false 
            })
        };
        return res.status(200).json({job, success:true});

    } catch (error) { 
        console.log(error);
    }
}

export const updateJob = async (req, res) => {
    try {
        const {
            title,
            description,
            requirements,
            salary,
            location,
            jobType,
            experience,
            experienceLevel,
            position,
            companyId,
        } = req.body ?? {};
        const experienceValue = experience ?? experienceLevel;

        if (
            !title?.trim() ||
            !description?.trim() ||
            !location?.trim() ||
            !jobType?.trim() ||
            !companyId ||
            !Number.isFinite(Number(salary)) ||
            experienceValue === undefined ||
            experienceValue === null ||
            experienceValue === "" ||
            !Number.isFinite(Number(experienceValue)) ||
            Number(experienceValue) < 0 ||
            !Number.isInteger(Number(position)) ||
            Number(position) < 1
        ) {
            return res.status(400).json({
                message: "Please provide valid values for all required job fields.",
                success: false
            });
        }

        const company = await Company.findOne({
            _id: companyId,
            userId: req.id
        }).select("_id");

        if (!company) {
            return res.status(400).json({
                message: "Select a company registered to your account.",
                success: false
            });
        }

        const job = await Job.findOneAndUpdate(
            { _id: req.params.id, created_by: req.id },
            {
                title: title.trim(),
                description: description.trim(),
                requirements: Array.isArray(requirements)
                    ? requirements
                    : String(requirements || "")
                        .split(",")
                        .map((requirement) => requirement.trim())
                        .filter(Boolean),
                salary: Number(salary),
                location: location.trim(),
                jobType: jobType.trim(),
                experienceLevel: Number(experienceValue),
                position: Number(position),
                company: company._id
            },
            { new: true, runValidators: true }
        ).populate("company");

        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        return res.status(200).json({
            message: "Job updated successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.error("Updating job failed:", error);
        return res.status(500).json({
            message: "Unable to update this job.",
            success: false
        });
    }
};
// Admin kitne job create kiya hai abhi tak.
export const getAdminJobs = async (req,res) =>{
    try{
        const adminId = req.id;
        const jobs = await Job.find({created_by:adminId}).populate({
            path:'company'
        });
        if(!jobs){
            return res.status(404).json({
                message:"Jobs not found.",
                success:false 
            })
        };
        return res.status(200).json({
            jobs,
            success:true 
        })

    } catch (error) {
        console.log(error);
    }
}