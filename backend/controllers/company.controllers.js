import { Company } from "../models/company.module.js";
import { Job } from "../models/job.model.js";
import { Application } from "../models/application.model.js";
import { User } from "../models/user.model.js";
import mongoose from "mongoose";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

const normalizeCompanyDescription = (company) => {
    const companyData = company.toObject();
    companyData.description = companyData.description || companyData.descrption || "";
    return companyData;
};

export const registerCompany = async (req, res) => {
    try {
        const { companyName } = req.body;
        if (!companyName) {
            return res.status(400).json({
                message: "Company name is required.",
                success: false
            });
        }

        let company = await Company.findOne({ name: companyName });
        if (company) {
            return res.status(400).json({
                message: "You can't register same company.",
                success: false
            })
        };
        company = await Company.create({
            name: companyName,
            userId: req.id
        });

        return res.status(201).json({
            message: "Company registered successfully.",
            company,
            success: true
        })
    } catch (error) {
        console.log(error);

    }
}
export const getCompany = async (req, res) => {
    try {
        const userId = req.id; //logged in user id
        const companies = await Company.find({ userId });
        if (companies.length === 0) {
            return res.status(404).json({
                message: "Companies not found.",
                success: false
            })
        }
        return res.status(200).json({
            companies: companies.map(normalizeCompanyDescription),
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
// get company by id
export const getCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findById(companyId);
        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }
        return res.status(200).json({
            company: normalizeCompanyDescription(company),
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
// update company..
export const updateCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body;
        const updateData = { name, description, website, location };

        if (req.file) {
            const fileUri = getDataUri(req.file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
            updateData.logo = cloudResponse.secure_url;
        }

        const company = await Company.findOneAndUpdate(
            { _id: req.params.id, userId: req.id },
            {
                $set: updateData,
                $unset: { descrption: 1 }
            },
            { new: true, runValidators: true }
        );

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }
        return res.status(200).json({
            message: "Company information updated.",
            company,
            success: true
        })


    } catch (error) {
        console.error("Updating company failed:", error);
        return res.status(500).json({
            message: "Unable to update company information.",
            success: false
        });
    }
}

export const deleteCompany = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid company id.",
                success: false
            });
        }

        const company = await Company.findOne({ _id: id, userId: req.id }).select("_id");
        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            });
        }

        const jobs = await Job.find({ company: company._id }).select("_id");
        const jobIds = jobs.map((job) => job._id);

        if (jobIds.length > 0) {
            await Application.deleteMany({ job: { $in: jobIds } });
            await User.updateMany(
                { savedJobs: { $in: jobIds } },
                { $pull: { savedJobs: { $in: jobIds } } }
            );
            await Job.deleteMany({ _id: { $in: jobIds } });
        }

        await Company.deleteOne({ _id: company._id, userId: req.id });

        return res.status(200).json({
            message: jobIds.length > 0
                ? `Company and ${jobIds.length} linked job${jobIds.length === 1 ? "" : "s"} deleted.`
                : "Company deleted successfully.",
            deletedJobIds: jobIds.map((jobId) => jobId.toString()),
            success: true
        });
    } catch (error) {
        console.error("Deleting company failed:", error);
        return res.status(500).json({
            message: "Unable to delete this company and its linked jobs.",
            success: false
        });
    }
};
