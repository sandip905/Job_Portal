import { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

import { Button } from "../ui/button";

import {
  Loader2,
  Briefcase,
  MapPin,
  IndianRupee,
} from "lucide-react";

import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";

const PostJob = () => {
  const navigate = useNavigate();
  const { id: jobId } = useParams();
  const isEditing = Boolean(jobId);
  useGetAllCompanies();

  const { companies } = useSelector((store) => store.company);

  const [loading, setLoading] = useState(false);
  const [loadingJob, setLoadingJob] = useState(isEditing);

  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: "",
    companyId: "",
  });

  useEffect(() => {
    if (!jobId) {
      return undefined;
    }

    const controller = new AbortController();
    const fetchJob = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
          signal: controller.signal,
        });

        if (res.data.success) {
          const job = res.data.job;
          setInput({
            title: job.title || "",
            description: job.description || "",
            requirements: Array.isArray(job.requirements)
              ? job.requirements.join(", ")
              : job.requirements || "",
            salary: String(job.salary ?? ""),
            location: job.location || "",
            jobType: job.jobType || "",
            experience: String(job.experienceLevel ?? ""),
            position: String(job.position ?? ""),
            companyId: job.company?._id || job.company || "",
          });
        }
      } catch (error) {
        if (!axios.isCancel(error)) {
          toast.error(error.response?.data?.message || "Unable to load this job.");
          navigate("/admin/jobs");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingJob(false);
        }
      }
    };

    fetchJob();
    return () => controller.abort();
  }, [jobId, navigate]);

  // input change handler
  const changeEventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  // select company handler
  const selectChangeHandler = (value) => {
    setInput({
      ...input,
      companyId: value,
    });
  };

  // submit handler
  const submitHandler = async (e) => {
    e.preventDefault();

   // console.log(input);

    try {
      setLoading(true);

      const request = isEditing ? axios.put : axios.post;
      const endpoint = isEditing
        ? `${JOB_API_END_POINT}/update/${jobId}`
        : `${JOB_API_END_POINT}/post`;
      const res = await request(
        endpoint,
        {
          ...input,
          salary: Number(input.salary),
          position: Number(input.position),
          experience: Number(input.experience),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);

        navigate("/admin/jobs");
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-black">
      <Navbar />

      <div className="max-w-5xl mx-auto py-10 px-4">
        {loadingJob ? (
          <div className="flex items-center justify-center gap-3 rounded-3xl border border-purple-500/20 bg-white/10 p-10 text-white">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading job details...
          </div>
        ) : (
        <div className="bg-white/10 backdrop-blur-xl border border-purple-500/20 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.25)] overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 p-8 text-white">
            <h1 className="text-4xl font-bold flex items-center gap-3">
              <Briefcase className="w-10 h-10" />
              {isEditing ? "Edit Job" : "Post New Job"}
            </h1>

            <p className="mt-2 text-gray-200">
              {isEditing
                ? "Update the role details and keep your opportunity current."
                : "Create beautiful opportunities for developers 🚀"}
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={submitHandler}
            className="grid md:grid-cols-2 gap-6 p-8"
          >

            {/* Job Title */}
            <div>
              <Label className="text-white mb-2 block">
                Job Title
              </Label>

              <Input
                type="text"
                name="title"
                value={input.title}
                onChange={changeEventHandler}
                placeholder="FullStack Developer"
                className="bg-gray-900 border-gray-700 text-white focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Salary */}
            <div>
              <Label className="text-white mb-2 block">
                Salary
              </Label>

              <div className="relative">
                <IndianRupee className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

                <Input
                  type="number"
                  name="salary"
                  value={input.salary}
                  onChange={changeEventHandler}
                  placeholder="20"
                  className="pl-10 bg-gray-900 border-gray-700 text-white focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <Label className="text-white mb-2 block">
                Description
              </Label>

              <textarea
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                rows={4}
                placeholder="Write complete job description..."
                className="w-full rounded-lg border border-gray-700 bg-gray-900 text-white p-3 outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Requirements */}
            <div className="md:col-span-2">
              <Label className="text-white mb-2 block">
                Requirements
              </Label>

              <textarea
                name="requirements"
                value={input.requirements}
                onChange={changeEventHandler}
                rows={3}
                placeholder="React, Node.js, MongoDB..."
                className="w-full rounded-lg border border-gray-700 bg-gray-900 text-white p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Location */}
            <div>
              <Label className="text-white mb-2 block">
                Location
              </Label>

              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

                <Input
                  type="text"
                  name="location"
                  value={input.location}
                  onChange={changeEventHandler}
                  placeholder="Bangalore"
                  className="pl-10 bg-gray-900 border-gray-700 text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Job Type */}
            <div>
              <Label className="text-white mb-2 block">
                Job Type
              </Label>

              <Input
                type="text"
                name="jobType"
                value={input.jobType}
                onChange={changeEventHandler}
                placeholder="Full Time"
                className="bg-gray-900 border-gray-700 text-white focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Experience */}
            <div>
              <Label className="text-white mb-2 block">
                Experience
              </Label>

              <Input
                type="number"
                min="0"
                step="1"
                name="experience"
                value={input.experience}
                onChange={changeEventHandler}
                placeholder="2"
                required
                className="bg-gray-900 border-gray-700 text-white focus:ring-2 focus:ring-pink-500"
              />
              <p className="mt-1 text-sm text-gray-300">
                Enter 0 for jobs that require no prior experience.
              </p>
            </div>

            {/* Position */}
            <div>
              <Label className="text-white mb-2 block">
                No. of Positions
              </Label>

              <input
                type="number"
                min="1"
                name="position"
                value={input.position}
                onChange={changeEventHandler}
                placeholder="5"
                className="w-full h-10 rounded-md px-3 bg-gray-900 border border-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Select Company */}
            <div className="md:col-span-2">
              <Label className="text-white mb-2 block">
                Select Company
              </Label>

              {companies?.length > 0 ? (
                <Select value={input.companyId} onValueChange={selectChangeHandler}>
                  <SelectTrigger className="w-full h-12 bg-gray-900 border border-gray-700 text-white rounded-lg">
                    <SelectValue placeholder="Select a Company" />
                  </SelectTrigger>

                  <SelectContent className="bg-gray-900 border-gray-700 text-white">
                    <SelectGroup>

                      {companies.map((company) => (
                        <SelectItem
                          key={company._id}
                          value={company._id}
                        >
                          {company.name}
                        </SelectItem>
                      ))}

                    </SelectGroup>
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-red-500 font-semibold">
                  Please register a company first.
                </p>
              )}
            </div>

            {/* Button */}
            <div className="md:col-span-2">
              {loading ? (
                <Button
                  disabled
                  className="w-full py-6 text-lg bg-gradient-to-r from-purple-600 to-blue-600"
                >
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Please wait...
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="w-full py-6 text-lg font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 hover:scale-105 hover:shadow-pink-500/40 hover:shadow-2xl transition-all duration-300"
                >
                  {isEditing ? "Save Changes" : "🚀 Post Job"}
                </Button>
              )}
            </div>

          </form>
        </div>
        )}
      </div>
    </div>
  );
};

export default PostJob;