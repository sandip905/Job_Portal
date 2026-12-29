import { useState } from "react";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";
import useGetCompanyById from "@/hooks/useGetCompanyById";
import { toast } from "sonner";

const CompanySetup = () => {
  const params = useParams();
  useGetCompanyById(params.id);
  const { singleCompany } = useSelector((store) => store.company);

  if (!singleCompany || String(singleCompany._id) !== params.id) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <Navbar />
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <CompanySetupForm
      key={`${singleCompany._id}-${singleCompany.updatedAt || ""}`}
      company={singleCompany}
      companyId={params.id}
    />
  );
};

const CompanySetupForm = ({ company, companyId }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const [input, setInput] = useState({
    name: company.name || "",
    description: company.description || company.descrption || "",
    website: company.website || "",
    location: company.location || "",
    file: null,
  });

  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);

      const res = await axios.put(
        `${COMPANY_API_END_POINT}/update/${companyId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data.message);
        navigate("/admin/companies");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <Navbar />

      <div className="max-w-4xl mx-auto my-10 px-4">
        <form
          onSubmit={submitHandler}
          className="bg-white shadow-2xl rounded-3xl border border-gray-200 p-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => navigate("/admin/companies")}
                variant="outline"
                className="flex items-center gap-2 rounded-full hover:bg-blue-100 transition-all duration-300"
              >
                <ArrowLeft size={18} />
                Back
              </Button>

              <h1 className="font-extrabold text-3xl text-gray-800">
                Company Setup
              </h1>
            </div>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Company Name */}
            <div>
              <Label className="text-gray-700 font-semibold">
                Company Name
              </Label>
              <Input
                type="text"
                name="name"
                value={input.name}
                onChange={changeEventHandler}
                placeholder="Enter company name"
                className="mt-2 rounded-xl border-gray-300 focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Website */}
            <div>
              <Label className="text-gray-700 font-semibold">Website</Label>
              <Input
                type="text"
                name="website"
                value={input.website}
                onChange={changeEventHandler}
                placeholder="https://example.com"
                className="mt-2 rounded-xl border-gray-300 focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Location */}
            <div>
              <Label className="text-gray-700 font-semibold">Location</Label>
              <Input
                type="text"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                placeholder="Enter location"
                className="mt-2 rounded-xl border-gray-300 focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Logo Upload */}
            <div>
              <Label className="text-gray-700 font-semibold">
                Company Logo
              </Label>
              <Input
                type="file"
                accept="image/*"
                onChange={changeFileHandler}
                className="mt-2 rounded-xl cursor-pointer border-gray-300 focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <Label className="text-gray-700 font-semibold">
              Description
            </Label>

            <textarea
              name="description"
              value={input.description}
              onChange={changeEventHandler}
              rows="5"
              placeholder="Write company description..."
              className="w-full mt-2 p-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex justify-end">
            {loading ? (
              <Button
                disabled
                className="bg-blue-600 hover:bg-blue-700 rounded-xl px-8 py-2 text-white"
              >
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
              </Button>
            ) : (
              <Button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 transition-all duration-300 rounded-xl px-8 py-2 text-white shadow-lg"
              >
                Update Company
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompanySetup;