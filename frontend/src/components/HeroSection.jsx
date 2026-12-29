import { useState } from "react";
import { Button } from "./ui/button";
import { Search, Briefcase, Users, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const searchJobHandler = (event) => {
    event.preventDefault();
    navigate("/browse");
  };

  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-white via-purple-50 to-white py-16 text-center">
      <div className="hero-scene" aria-hidden="true">
        <div className="hero-glow hero-glow-violet" />
        <div className="hero-glow hero-glow-blue" />
        <div className="hero-portal-scene">
          <div className="hero-portal-halo" />
          <div className="hero-portal-ring hero-portal-ring-back" />
          <div className="hero-portal-ring hero-portal-ring-front" />
          <div className="hero-portal-core" />
          <div className="hero-portal-particle hero-portal-particle-one" />
          <div className="hero-portal-particle hero-portal-particle-two" />
        </div>
        <div className="hero-float-card hero-float-card-main">
          <span className="hero-card-icon" />
          <span className="hero-card-copy">
            <span className="hero-card-eyebrow">NEW OPPORTUNITY</span>
            <span className="hero-card-line" />
            <span className="hero-card-line hero-card-line-short" />
          </span>
          <span className="hero-card-action" />
        </div>
        <div className="hero-float-card hero-float-card-match">
          <span className="hero-match-dot" />
          <span className="hero-match-copy">
            <span className="hero-card-eyebrow">GREAT MATCH</span>
            <span className="hero-match-score">98%</span>
          </span>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col gap-6 px-4">
        <span className="mx-auto rounded-full bg-gray-100 px-6 py-2 font-medium text-[#F83002] shadow-sm">
          🚀 No. 1 Job Hunt Website
        </span>

        <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">
          Find jobs that <br />
          moves you <span className="text-[#6A38C2]">forward.</span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-gray-600">
          Explore thousands of job opportunities with top companies. Build your
          future with the perfect career path today.
        </p>

        <form
          onSubmit={searchJobHandler}
          className="mx-auto flex w-full items-center gap-3 rounded-full border border-gray-200 bg-white py-2 pl-4 pr-2 shadow-xl md:w-[70%]"
        >
          <input
            type="text"
            aria-label="Search jobs"
            placeholder="Find your dream jobs"
            onChange={(event) => setQuery(event.target.value)}
            value={query}
            className="w-full border-none text-gray-700 outline-none"
          />
          <Button
            type="submit"
            className="rounded-full bg-[#6A38C2] px-6 hover:bg-purple-700"
          >
            <Search className="h-5 w-5" />
          </Button>
        </form>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex flex-col items-center rounded-xl bg-white p-6 shadow-md">
            <Briefcase className="mb-2 h-10 w-10 text-[#6A38C2]" />
            <h2 className="text-2xl font-bold">10K+</h2>
            <p className="text-gray-500">Active Jobs</p>
          </div>
          <div className="flex flex-col items-center rounded-xl bg-white p-6 shadow-md">
            <Users className="mb-2 h-10 w-10 text-[#F83002]" />
            <h2 className="text-2xl font-bold">5K+</h2>
            <p className="text-gray-500">Companies</p>
          </div>
          <div className="flex flex-col items-center rounded-xl bg-white p-6 shadow-md">
            <TrendingUp className="mb-2 h-10 w-10 text-green-500" />
            <h2 className="text-2xl font-bold">25K+</h2>
            <p className="text-gray-500">Candidates Hired</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
