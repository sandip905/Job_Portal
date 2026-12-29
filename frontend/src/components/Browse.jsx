import Navbar from "./shared/Navbar";
import Job from "./Job";
import { useSelector } from "react-redux";
import useGetAllJobs from "@/hooks/useGetAllJobs";

const Browse = () => {
  useGetAllJobs();

  const { allJobs } = useSelector((store) => store.job);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Search Results
            </h1>
            <p className="text-gray-500 mt-2">
              Discover opportunities tailored to your skills.
            </p>
          </div>

          <div className="mt-4 md:mt-0">
            <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold">
              {allJobs?.length || 0} Jobs Found
            </span>
          </div>
        </div>

        {/* Jobs Section */}
        {allJobs?.length <= 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-600">
              No Jobs Found 😔
            </h2>
            <p className="text-gray-400 mt-2">
              Try searching with different keywords.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allJobs.map((job) => (
              <div
                key={job._id}
                className="transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <Job job={job} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;