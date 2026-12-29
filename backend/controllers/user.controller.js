import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";
import { Job } from "../models/job.model.js";

export const register = async (req, res) => {
    try {
        const body = req.body ?? {};
        const fullname = typeof body.fullname === "string" ? body.fullname.trim() : "";
        const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        const phoneNumber = typeof body.phoneNumber === "string" ? body.phoneNumber.trim() : "";
        const { password, role } = body;
        if (!fullname || !email || !phoneNumber || typeof password !== "string" || !password || !role) {
            return res.status(400).json({
                message: "Full name, email, phone number, password, and role are required.",
                success: false
            });
        };
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address.",
                success: false
            });
        }
        const phoneDigits = phoneNumber.replace(/\D/g, "");
        if (!/^[+]?[\d\s().-]+$/.test(phoneNumber) || phoneDigits.length < 7 || phoneDigits.length > 15) {
            return res.status(400).json({
                message: "Please enter a valid phone number.",
                success: false
            });
        }
        if (!["student", "recruiter"].includes(role)) {
            return res.status(400).json({
                message: "Please select a valid role.",
                success: false
            });
        }
        if (req.file && !req.file.mimetype?.startsWith("image/")) {
            return res.status(400).json({
                message: "Profile photo must be an image.",
                success: false
            });
        }
        const user = await User.findOne({ email });
        if (user) {
            return res.status(409).json({
                message: "An account already exists with this email.",
                success: false
            });
        }

        let profilePhoto = "";
        if (req.file) {
            const fileUri = getDataUri(req.file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
            profilePhoto = cloudResponse.secure_url;
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile: {
                profilePhoto,
            }
        });

        return res.status(201).json({
            message: "Account created successfully.",
            success: true
        });
    } catch (error) {
        console.error("Signup failed:", error);
        if (error.code === 11000) {
            return res.status(409).json({
                message: "An account already exists with this email.",
                success: false
            });
        }
        return res.status(500).json({
            message: "Unable to create your account. Please try again.",
            success: false
        });
    }
}
export const login = async (req, res) => {
    try {
        const body = req.body ?? {};
        const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        const { password, role } = body;
        if (!email || typeof password !== "string" || !password || !role) {
            return res.status(400).json({
                message: "Email, password, and role are required.",
                success: false
            });
        };
        if (!["student", "recruiter"].includes(role)) {
            return res.status(400).json({
                message: "Please select a valid role.",
                success: false
            });
        }
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                message: "Incorrect email or password.",
                success: false,
            })
        };
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(401).json({
                message: "Incorrect email or password.",
                success: false,
            })
        };
        //check role is correct or not
        if (role !== user.role) {
            return res.status(403).json({
                message: "Account doesn't exist with current role.",
                success: false
            })
        };

        if (!process.env.SECRET_KEY) {
            throw new Error("SECRET_KEY is not configured");
        }
        const tokenData = {
            userId: user._id
        }
        const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile,
            savedJobs: user.savedJobs || []

        }

        return res.status(200).cookie("token", token, {
            maxAge: 24 * 60 * 60 * 1000,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        }).json({
            message: `Welcome back ${user.fullname}`,
            user,
            success: true
        })

    } catch (error) {
        console.error("Login failed:", error);
        return res.status(500).json({
            message: "Unable to log in. Please try again.",
            success: false
        });
    }

}

export const logout = async (req, res) => {
    try {
        return res.status(200).clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        }).json({
            message: "Logged out successfully.",
            success: true
        })
    } catch (error) {
        console.error("Logout failed:", error);
        return res.status(500).json({
            message: "Unable to log out. Please try again.",
            success: false
        });
    }
}

export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.id).select("-password");
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }
        return res.status(200).json({
            user,
            success: true
        });
    } catch (error) {
        console.error("Session restore failed:", error);
        return res.status(500).json({
            message: "Unable to restore your session.",
            success: false
        });
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body ?? {};
        const profilePhoto = req.files?.profilePhoto?.[0];
        const resume = req.files?.resume?.[0];

        if (profilePhoto && !profilePhoto.mimetype?.startsWith("image/")) {
            return res.status(400).json({
                message: "Profile photo must be an image.",
                success: false
            });
        }
        let skillsArray;
        if (skills) {
            skillsArray = skills.split(",").map(skill => skill.trim()).filter(Boolean);
        }

        const userId = req.id;
        let user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            })
        }

        if (fullname?.trim()) user.fullname = fullname.trim();
        if (email?.trim()) user.email = email.trim().toLowerCase();
        if (phoneNumber?.trim()) user.phoneNumber = phoneNumber.trim();
        if (bio !== undefined) user.profile.bio = bio;
        if (skills !== undefined) user.profile.skills = skillsArray;

        if (profilePhoto) {
            const fileUri = getDataUri(profilePhoto);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
            user.profile.profilePhoto = cloudResponse.secure_url;
        }
        if (resume) {
            const fileUri = getDataUri(resume);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content, { resource_type: "raw" });
            user.profile.resume = cloudResponse.secure_url;
            user.profile.resumeOriginalName = resume.originalname;
        }

        await user.save();

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile,
            savedJobs: user.savedJobs || []

        }

        return res.status(200).json({
            message: "Profile Updated Successfully. ",
            user,
            success: true
        })

    } catch (error) {
        console.error("Profile update failed:", error);
        if (error.code === 11000) {
            return res.status(409).json({
                message: "An account already exists with this email.",
                success: false
            });
        }
        return res.status(500).json({
            message: "Unable to update your profile. Please try again.",
            success: false
        });
    }
}

export const getSavedJobs = async (req, res) => {
    try {
        const user = await User.findById(req.id)
            .select("role")
            .populate({
                path: "savedJobs",
                populate: { path: "company" }
            });

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }
        if (user.role !== "student") {
            return res.status(403).json({
                message: "Only students can view saved jobs.",
                success: false
            });
        }

        return res.status(200).json({
            jobs: user.savedJobs,
            success: true
        });
    } catch (error) {
        console.error("Fetching saved jobs failed:", error);
        return res.status(500).json({
            message: "Unable to load saved jobs.",
            success: false
        });
    }
};

export const saveJob = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job id.",
                success: false
            });
        }

        const user = await User.findById(req.id).select("role savedJobs");
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }
        if (user.role !== "student") {
            return res.status(403).json({
                message: "Only students can save jobs.",
                success: false
            });
        }

        const job = await Job.findById(req.params.id).select("_id");
        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        await User.updateOne(
            { _id: user._id },
            { $addToSet: { savedJobs: job._id } }
        );
        const updatedUser = await User.findById(user._id).select("savedJobs");

        return res.status(200).json({
            message: "Job saved for later.",
            savedJobs: updatedUser.savedJobs,
            success: true
        });
    } catch (error) {
        console.error("Saving job failed:", error);
        return res.status(500).json({
            message: "Unable to save this job.",
            success: false
        });
    }
};

export const removeSavedJob = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job id.",
                success: false
            });
        }

        const user = await User.findById(req.id).select("role");
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }
        if (user.role !== "student") {
            return res.status(403).json({
                message: "Only students can remove saved jobs.",
                success: false
            });
        }

        await User.updateOne(
            { _id: user._id },
            { $pull: { savedJobs: req.params.id } }
        );
        const updatedUser = await User.findById(user._id).select("savedJobs");

        return res.status(200).json({
            message: "Job removed from saved jobs.",
            savedJobs: updatedUser.savedJobs,
            success: true
        });
    } catch (error) {
        console.error("Removing saved job failed:", error);
        return res.status(500).json({
            message: "Unable to remove this saved job.",
            success: false
        });
    }
};