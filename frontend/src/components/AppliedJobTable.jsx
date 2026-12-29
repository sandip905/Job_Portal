import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import {
  CalendarDays,
  Briefcase,
  Building2,
  Sparkles,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((state) => state.job);
  const navigate = useNavigate();
  return (
    <div className="w-full bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#fdf4ff] rounded-3xl shadow-2xl border border-gray-100 p-8">

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">

        {/* Applied Jobs Title */}
        <div>
          <h1 className="text-4xl font-extrabold text-gray-800">
            Applied Jobs
          </h1>
          <p className="text-gray-500 mt-2 text-lg">
            Track your job applications and career progress 🚀
          </p>
        </div>

        {/* Total Applications Badge */}
        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-8 py-4 rounded-2xl shadow-xl text-lg font-bold flex items-center gap-3">
          <Sparkles size={22} />
          Total Applied: {allAppliedJobs.length}
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto rounded-3xl border border-gray-200 bg-white shadow-lg">
        <Table>
          <TableCaption className="text-gray-500 text-base py-5">
            A detailed list of your applied jobs
          </TableCaption>

          <TableHeader className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50">
            <TableRow>

              {/* Date */}
              <TableHead className="font-bold text-gray-800 text-lg">
                <div className="flex items-center gap-2">
                  <CalendarDays size={18} className="text-blue-600" />
                  Date
                </div>
              </TableHead>

              {/* Job Role */}
              <TableHead className="font-bold text-gray-800 text-lg">
                <div className="flex items-center gap-2">
                  <Briefcase size={18} className="text-purple-600" />
                  Job Role
                </div>
              </TableHead>

              {/* Company */}
              <TableHead className="font-bold text-gray-800 text-lg">
                <div className="flex items-center gap-2">
                  <Building2 size={18} className="text-pink-600" />
                  Company
                </div>
              </TableHead>

              {/* Status */}
              <TableHead className="text-right font-bold text-gray-800 text-lg">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {
              allAppliedJobs?.length <= 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-6 text-gray-500">
                    You haven't applied for any job yet.
                  </TableCell>
                </TableRow>
              ) : (
                allAppliedJobs?.map((appliedJob, index) => (
                  <TableRow
                    key={appliedJob._id}
                    className={`
            transition-all duration-300 cursor-pointer
            hover:bg-gray-100 hover:shadow-md
            ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}
          `}
                  >
                    <TableCell className="font-medium">
                      {appliedJob?.createdAt?.split("T")[0]}
                    </TableCell>

                    <TableCell className="font-semibold text-blue-600">
                      {appliedJob?.job?.title}
                    </TableCell>

                    <TableCell>
                      {appliedJob?.job?.company?.name}
                    </TableCell>

                    <TableCell className="text-right">
                      <Badge
                        className={`
                px-3 py-1 rounded-full text-white font-medium
                ${appliedJob?.status === "rejected"
                            ? "bg-red-500"
                            : appliedJob?.status === "pending"
                              ? "bg-yellow-500"
                              : "bg-green-500"
                          }
              `}
                      >
                        {appliedJob?.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )
            }
          </TableBody>
        </Table>
      </div>

      {/* Footer Section */}
      <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-5">

        <p className="text-gray-600 text-base font-medium">
          Keep applying and unlock your dream career opportunities ✨
        </p>

        <button
          type="button"
          onClick={() => navigate("/browse")}
          className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:scale-105 text-white px-8 py-3 rounded-2xl shadow-xl font-semibold transition-all duration-300"
        >
          Browse More Jobs
        </button>
      </div>
    </div>
  );
};

export default AppliedJobTable;