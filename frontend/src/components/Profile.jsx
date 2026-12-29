import { useState } from "react";
import Navbar from "./shared/Navbar";
import AppliedJobTable from "./AppliedJobTable";
import { Badge } from "./ui/badge";
import { Mail, Contact, PenSquare, FileText, UserCircle2 } from "lucide-react";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";

// const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"];
const isResume = true;

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
   const {user} = useSelector(store=>store.auth);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#fdf2f8]">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Profile Card */}
        <div className="bg-white shadow-2xl rounded-3xl p-8 border border-gray-100 transition-all duration-300 hover:shadow-blue-200">

          {/* Top Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            {/* Left Side */}
            <div className="flex flex-col md:flex-row items-center gap-6">

              {/* Profile Image */}
              <div className="relative">
                {user?.profile?.profilePhoto ? (
                  <img
                    src={user.profile.profilePhoto}
                    alt={`${user.fullname}'s profile`}
                    className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-lg object-cover"
                  />
                ) : (
                  <div className="flex w-32 h-32 items-center justify-center rounded-full border-4 border-blue-500 bg-blue-100 text-5xl font-bold text-blue-600 shadow-lg">
                    {user?.fullname?.charAt(0)?.toUpperCase() ?? "?"}
                  </div>
                )}
                <span className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></span>
              </div>

              {/* User Info */}
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2 justify-center md:justify-start">
                  <UserCircle2 className="text-blue-500" />
                  {user?.fullname}
                </h1>
                <p className="text-gray-500 mt-2 text-sm md:text-base">
                 {user?.profile?.bio}
                </p>
              </div>
            </div>

            {/* Edit Button */}
            <button onClick={() => setOpen(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl shadow-md transition duration-300">
              <PenSquare size={18} />
              Edit Profile
            </button>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl shadow-sm">
              <Mail className="text-blue-500" />
              <span className="text-gray-700 font-medium">{user?.email}</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl shadow-sm">
              <Contact className="text-green-500" />
              <span className="text-gray-700 font-medium">{user?.phoneNumber}</span>
            </div>
          </div>

          {/* Skills Section */}
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Skills</h2>
            <div className="flex flex-wrap gap-3">
              {user?.profile.skills.length !== 0 ? (
                user?.profile.skills.map((item, index) => (
                  <Badge
                    key={index}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm shadow-md hover:scale-105 transition-transform"
                  >
                    {item}
                  </Badge>
                ))
              ) : (
                <span className="text-gray-500">No skills added</span>
              )}
            </div>
          </div>

          {/* Resume Section */}
          <div className="mt-10">
            <label className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-3">
              <FileText className="text-red-500" />
              Resume
            </label>

            {isResume ? (
              <a
                target="_blank"
                rel="noreferrer"
                href={user?.profile?.resume}
                className="text-blue-600 hover:underline font-medium text-lg"
              >
                
                {user?.profile?.resumeOriginalName}
                
              </a>
            ) : (
              <span className="text-gray-500">No resume uploaded</span>
            )}
          </div>
        </div>

        {/* Applied Jobs Section */}
        <div className="mt-12 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-3">
            Applied Jobs
          </h1>

          <div className="overflow-x-auto">
            <AppliedJobTable />
          </div>
          {open && <UpdateProfileDialog open={open} setOpen={setOpen} />}

        </div>
      </div>

    </div>
  );
};

export default Profile;
