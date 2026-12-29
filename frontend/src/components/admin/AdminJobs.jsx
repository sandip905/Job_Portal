// AdminJobs.jsx

import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdminJobs from "@/hooks/useGetAllAdminJobs";
import { setSearchJobByText } from "@/redux/jobSlice";

import { Search, PlusCircle, BriefcaseBusiness } from "lucide-react";

const AdminJobs = () => {

  useGetAllAdminJobs();

  const [input, setInput] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">

      {/* Navbar */}
      <Navbar />

      <div className="max-w-6xl mx-auto my-10 px-4">

        {/* Header Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 p-6">

          {/* Top Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            {/* Left Side */}
            <div className="flex items-center gap-4">

              <div className="bg-indigo-100 p-4 rounded-2xl">
                <BriefcaseBusiness className="text-indigo-600 w-8 h-8" />
              </div>

              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  Admin Jobs Dashboard
                </h1>

                <p className="text-gray-500 mt-1 text-sm">
                  Manage all jobs and applications easily
                </p>
              </div>
            </div>

            {/* Button */}
            <Button
              onClick={() => navigate("/admin/jobs/create")}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-6 py-2 shadow-lg transition-all duration-300 hover:scale-105"
            >
              <PlusCircle className="mr-2 h-5 w-5" />
              New Jobs
            </Button>
          </div>

          {/* Search Input */}
          <div className="relative mt-8">

            <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />

            <Input
              className="w-full pl-12 py-6 rounded-2xl border border-gray-300 shadow-sm focus-visible:ring-2 focus-visible:ring-indigo-500 text-base"
              placeholder="Filter jobs by name and role..."
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
        </div>

        {/* Table Section */}
        <div className="mt-8 bg-white rounded-3xl shadow-2xl border border-gray-200 p-5">
          <AdminJobsTable />
        </div>

      </div>
    </div>
  );
};

export default AdminJobs ;
