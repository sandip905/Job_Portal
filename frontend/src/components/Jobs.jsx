import { useMemo, useState } from "react";
import Navbar from "./shared/Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { useSelector } from "react-redux";
import useGetAllJobs from "@/hooks/useGetAllJobs";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai", "Bhubaneswar"],
  },
  {
    filterType: "Industry",
    array: ["Frontend Developer", "Backend Developer", "FullStack Developer"],
  },
  {
    filterType: "Salary",
    array: [
      { label: "0-5 LPA", value: "0-5", min: 0, max: 5 },
      { label: "5-10 LPA", value: "5-10", min: 5, max: 10 },
      { label: "10+ LPA", value: "10-plus", min: 10 },
    ],
  },
];

const Jobs = () => {
  useGetAllJobs();
  const { allJobs } = useSelector((state) => state.job);
  const [filters, setFilters] = useState({});

  const filteredJobs = useMemo(() => {
    const normalize = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const locationAliases = {
      Bhubaneswar: ["bhubaneswar", "bhubaneshwar", "bbsr"],
    };

    return allJobs.filter((job) => {
      const location = filters.Location;
      const normalizedJobLocation = normalize(job.location);
      const normalizedLocationTerms = locationAliases[location] || [location];
      if (
        location &&
        !normalizedLocationTerms.some((term) =>
          normalizedJobLocation.includes(normalize(term))
        )
      ) {
        return false;
      }

      const industry = filters.Industry;
      if (industry && !normalize(job.title).includes(normalize(industry))) {
        return false;
      }

      const salaryBand = filterData
        .find((filter) => filter.filterType === "Salary")
        ?.array.find((band) => band.value === filters.Salary);
      if (
        salaryBand &&
        (Number(job.salary) < salaryBand.min ||
          (salaryBand.max !== undefined && Number(job.salary) >= salaryBand.max))
      ) {
        return false;
      }

      return true;
    });
  }, [allJobs, filters]);

  return (
    <div>
      <Navbar />

      <div className="mx-auto mt-5 max-w-7xl px-4">
        <div className="flex flex-col items-start gap-5 md:flex-row">
          
          {/* Filter Sidebar */}
          <div className="w-full shrink-0 md:sticky md:top-20 md:w-1/4 lg:w-1/5">
            <FilterCard
              filterData={filterData}
              filters={filters}
              onFilterChange={(filterType, value) =>
                setFilters((current) => ({ ...current, [filterType]: value }))
              }
              onClearFilters={() => setFilters({})}
            />
          </div>

          {/* Jobs Section */}
          {filteredJobs.length <= 0 ? (
            <div className="flex-1 py-10 text-center text-gray-500">
              {allJobs.length === 0
                ? "No jobs are available right now."
                : "No jobs match the selected filters."}
            </div>
          ) : (
            <div className="h-[calc(100vh-6rem)] min-w-0 flex-1 overflow-y-auto pb-5">
              <p className="mb-4 text-sm text-gray-500">
                {filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"} found
              </p>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
                {filteredJobs.map((job) => (
                  <div key={job?._id}>
                    <Job job={job}
                     />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;