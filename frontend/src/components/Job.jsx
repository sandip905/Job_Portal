import { Button } from "./ui/button";
import { Bookmark, BookmarkCheck, MapPin, IndianRupee } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";

const Job = ({ job, onSavedJobRemoved }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [saving, setSaving] = useState(false);
  const savedJobs = user?.savedJobs || [];
  const isSaved = savedJobs.some((savedJob) =>
    String(savedJob?._id || savedJob) === String(job?._id)
  );

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();

    const timeDifference = currentTime - createdAt;

    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  };

  const saveJobHandler = async () => {
    if (!user) {
      toast.info("Log in as a student to save jobs.");
      navigate("/login");
      return;
    }
    if (user.role !== "student") {
      toast.error("Only student accounts can save jobs.");
      return;
    }

    setSaving(true);
    try {
      const res = isSaved
        ? await axios.delete(`${USER_API_END_POINT}/saved-jobs/${job._id}`, {
            withCredentials: true,
          })
        : await axios.post(
            `${USER_API_END_POINT}/saved-jobs/${job._id}`,
            {},
            { withCredentials: true }
          );

      if (res.data.success) {
        dispatch(setUser({ ...user, savedJobs: res.data.savedJobs }));
        toast.success(res.data.message);
        if (isSaved) {
          onSavedJobRemoved?.(job._id);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update saved jobs.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 rounded-2xl shadow-lg bg-white border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group">

      {/* Top Section */}
      <div className="flex items-center justify-between">
        <p className='text-sm text-gray-500'>
          {daysAgoFunction(job?.createdAt) === 0
            ? "Today"
            : `${daysAgoFunction(job?.createdAt)} days ago`}
        </p>

        <Button
          type="button"
          variant="outline"
          className={`rounded-full transition ${
            isSaved
              ? "border-violet-300 bg-violet-50 text-violet-700 hover:bg-violet-100"
              : "hover:bg-[#6A38C2] hover:text-white"
          }`}
          size="icon"
          aria-label={isSaved ? "Remove saved job" : "Save job"}
          title={isSaved ? "Remove saved job" : "Save job"}
          onClick={saveJobHandler}
          disabled={saving}
        >
          {isSaved ? <BookmarkCheck /> : <Bookmark />}
        </Button>
      </div>

      {/* Company Info */}
      <div className="flex items-center gap-3 my-4">
        <Button
          className="p-6 rounded-full border border-gray-200"
          variant="outline"
          size="icon"
        >
          <Avatar>
            <AvatarImage src={job?.company?.logo} />
          </Avatar>
        </Button>

        <div>
          <h1 className="font-semibold text-lg group-hover:text-[#6A38C2] transition">
            {job?.company?.name}
          </h1>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <MapPin size={14} /> {job?.location || "Location not specified"}
          </p>
        </div>
      </div>

      {/* Job Title */}
      <div>
        <h1 className="font-bold text-xl my-2">{job?.title}</h1>
        <p className="text-sm text-gray-600 leading-relaxed">
          {job?.description}
        </p>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <Badge
          className="text-blue-700 font-bold px-3 py-1 rounded-full bg-blue-50"
          variant="ghost"
        >
          {job?.position} Positions
        </Badge>

        <Badge
          className="text-[#F83002] font-bold px-3 py-1 rounded-full bg-red-50"
          variant="ghost"
        >
          {job?.jobType}
        </Badge>

        <Badge
          className="text-[#7209B7] font-bold px-3 py-1 rounded-full bg-purple-50 flex items-center gap-1"
          variant="ghost"
        >
          <IndianRupee size={14} />
          {job?.salary}LPA
        </Badge>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-3 mt-6">
        <Button onClick={() => navigate(`/description/${job?._id}`)}
          variant="outline"
          className="flex-1 rounded-xl hover:bg-gray-100"
        >
          Details
        </Button>

        <Button
          type="button"
          onClick={saveJobHandler}
          disabled={saving}
          className={`flex-1 rounded-xl text-white shadow-md ${
            isSaved
              ? "bg-slate-600 hover:bg-slate-700"
              : "bg-[#6A38C2] hover:bg-[#5b30a6]"
          }`}
        >
          {saving ? "Saving..." : isSaved ? "Remove Saved" : "Save For Later"}
        </Button>
      </div>
    </div>
  );
};

export default Job;