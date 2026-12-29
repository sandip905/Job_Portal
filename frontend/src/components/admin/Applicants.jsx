import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import ApplicantsTable from "./ApplicantsTable";

import axios from "axios";

import { APPLICATION_API_END_POINT } from "@/utils/constant";

import { useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { setAllApplicants } from "@/redux/applicationSlice";

import { Users } from "lucide-react";

const Applicants = () => {

  const params = useParams();

  const dispatch = useDispatch();

  const { applicants } = useSelector(
    (store) => store.application
  );

  useEffect(() => {

    const fetchAllApplicants = async () => {

      try {

        const res = await axios.get(
          `${APPLICATION_API_END_POINT}/${params.id}/applicants`,
          {
            withCredentials: true,
          }
        );

        if (res.data.success) {
          dispatch(setAllApplicants(res.data.job));
        }

      } catch (error) {
        console.log(error);
      }
    };

    fetchAllApplicants();

  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">

      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">

          <div>
            <h1 className="text-4xl font-bold text-white flex items-center gap-3">
              <Users className="w-10 h-10 text-indigo-400" />
              Applicants
            </h1>

            <p className="text-gray-400 mt-2">
              Manage and review job applicants
            </p>
          </div>

          <div className="bg-indigo-600 text-white px-5 py-2 rounded-full shadow-lg font-semibold">
            {applicants?.applications?.length || 0} Applicants
          </div>

        </div>

        {/* Table Section */}
        <div className="bg-gray-800/70 backdrop-blur-md border border-gray-700 rounded-3xl shadow-2xl p-6 hover:shadow-indigo-500/20 transition-all duration-300">

          <ApplicantsTable />

        </div>

      </div>

    </div>
  );
};

export default Applicants;