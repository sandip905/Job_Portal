import { useEffect, useState } from "react";
import axios from "axios";
import { Bookmark, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "./shared/Navbar";
import Job from "./Job";
import { Button } from "./ui/button";
import { USER_API_END_POINT } from "@/utils/constant";

const SavedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchSavedJobs = async () => {
      try {
        const res = await axios.get(`${USER_API_END_POINT}/saved-jobs`, {
          withCredentials: true,
          signal: controller.signal,
        });
        if (res.data.success) {
          setJobs(res.data.jobs);
        }
      } catch (error) {
        if (!axios.isCancel(error)) {
          setErrorMessage(
            error.response?.data?.message || "Unable to load saved jobs."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchSavedJobs();
    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-violet-700">
              <Bookmark className="size-4" />
              YOUR SHORTLIST
            </div>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Saved jobs
            </h1>
            <p className="mt-2 text-slate-600">
              Keep track of roles you want to come back to.
            </p>
          </div>
          <span className="rounded-full border border-violet-100 bg-white px-4 py-2 text-sm font-semibold text-violet-800 shadow-sm">
            {jobs.length} {jobs.length === 1 ? "job" : "jobs"} saved
          </span>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-600 shadow-sm">
            Loading your saved jobs...
          </div>
        ) : errorMessage ? (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-800"
          >
            {errorMessage}
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-violet-50 text-violet-700">
              <BriefcaseBusiness className="size-7" />
            </span>
            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Your shortlist is ready
            </h2>
            <p className="mx-auto mt-2 max-w-md text-slate-600">
              Save jobs that interest you and they’ll be waiting here when
              you’re ready to apply.
            </p>
            <Button
              asChild
              className="mt-6 rounded-xl bg-violet-700 text-white hover:bg-violet-800"
            >
              <Link to="/jobs">Explore jobs</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {jobs.map((job) => (
              <Job
                key={job._id}
                job={job}
                onSavedJobRemoved={(jobId) =>
                  setJobs((currentJobs) =>
                    currentJobs.filter((currentJob) => currentJob._id !== jobId)
                  )
                }
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SavedJobs;
