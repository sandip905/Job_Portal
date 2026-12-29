import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { toast } from "sonner";
import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  IndianRupee,
  Users,
  Clock3,
} from "lucide-react";

const JobDescription = () => {
  const { singleJob } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);

  const [isApplied, setIsApplied] = useState(false);

  const params = useParams();
  const jobId = params.id;

  const dispatch = useDispatch();

  // Apply Job
  const applyJobHandler = async () => {
    try {
      const res = await axios.get(
        `${APPLICATION_API_END_POINT}/apply/${jobId}`,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        setIsApplied(true);

        const updatedSingleJob = {
          ...singleJob,
          applications: [...singleJob.applications, { applicant: user?._id }],
        };

        dispatch(setSingleJob(updatedSingleJob));

        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  // Fetch Single Job
  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(
          `${JOB_API_END_POINT}/get/${jobId}`,
          {
            withCredentials: true,
          }
        );

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));

          const applied = res.data.job.applications.some(
            (application => application.applicant === user?._id
          ));

          setIsApplied(applied);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchSingleJob();
  }, [jobId, dispatch, user?._id]);

  return (
    <div className="bg-gradient-to-br from-[#f8fafc] to-[#e0f2fe] min-h-screen">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto my-10 px-4"
      >
        {/* Top Card */}
        <div className="bg-white shadow-2xl rounded-3xl p-8 border border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Left Section */}
            <div>
              <h1 className="text-4xl font-extrabold text-gray-800">
                {singleJob?.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 mt-5">
                <Badge className="bg-blue-100 text-blue-700 font-semibold px-4 py-1 rounded-full">
                  <Briefcase size={14} className="mr-1" />
                  {singleJob?.position} Positions
                </Badge>

                <Badge className="bg-red-100 text-red-700 font-semibold px-4 py-1 rounded-full">
                  <Clock3 size={14} className="mr-1" />
                  {singleJob?.jobType}
                </Badge>

                <Badge className="bg-green-100 text-green-700 font-semibold px-4 py-1 rounded-full">
                  <IndianRupee size={14} className="mr-1" />
                  {singleJob?.salary} LPA
                </Badge>
              </div>
            </div>

            {/* Apply Button */}
            <Button
              onClick={isApplied ? null : applyJobHandler}
              disabled={isApplied}
              className={`rounded-xl px-8 py-6 text-lg font-semibold transition-all duration-300 shadow-lg ${isApplied
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-[#7209b7] hover:bg-[#5f32ad]"
                }`}
            >
              {isApplied ? "Already Applied" : "Apply Now"}
            </Button>
          </div>

          {/* Divider */}
          <div className="border-b border-gray-300 my-8"></div>

          {/* Job Description */}
          <h1 className="text-3xl font-bold text-[#7209b7] mb-6">
            Job Description
          </h1>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Role */}
            <div className="bg-gray-50 p-5 rounded-2xl shadow-md">
              <h1 className="font-bold text-lg text-gray-700">
                Role:
                <span className="pl-3 font-normal text-gray-600">
                  {singleJob?.title}
                </span>
              </h1>
            </div>

            {/* Location */}
            <div className="bg-gray-50 p-5 rounded-2xl shadow-md">
              <h1 className="font-bold text-lg text-gray-700 flex items-center">
                <MapPin size={18} className="mr-2 text-red-500" />
                Location:
                <span className="pl-3 font-normal text-gray-600">
                  {singleJob?.location}
                </span>
              </h1>
            </div>

            {/* Description */}
            <div className="bg-gray-50 p-5 rounded-2xl shadow-md md:col-span-2">
              <h1 className="font-bold text-lg text-gray-700">
                Description:
              </h1>

              <p className="mt-2 text-gray-600 leading-7">
                {singleJob?.description}
              </p>
            </div>

            {/* Experience */}
            <div className="bg-gray-50 p-5 rounded-2xl shadow-md">
              <h1 className="font-bold text-lg text-gray-700">
                Experience:
                <span className="pl-3 font-normal text-gray-600">
                  {singleJob?.experienceLevel} Years
                </span>
              </h1>
            </div>

            {/* Salary */}
            <div className="bg-gray-50 p-5 rounded-2xl shadow-md">
              <h1 className="font-bold text-lg text-gray-700">
                Salary:
                <span className="pl-3 font-normal text-gray-600">
                  {singleJob?.salary} LPA
                </span>
              </h1>
            </div>

            {/* Applicants */}
            <div className="bg-gray-50 p-5 rounded-2xl shadow-md">
              <h1 className="font-bold text-lg text-gray-700 flex items-center">
                <Users size={18} className="mr-2 text-blue-600" />
                Total Applicants:
                <span className="pl-3 font-normal text-gray-600">
                  {singleJob?.applications?.length}
                </span>
              </h1>
            </div>

            {/* Posted Date */}
            <div className="bg-gray-50 p-5 rounded-2xl shadow-md">
              <h1 className="font-bold text-lg text-gray-700">
                Posted Date:
                <span className="pl-3 font-normal text-gray-600">
                  {singleJob?.createdAt?.split("T")[0]}
                </span>
              </h1>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default JobDescription;