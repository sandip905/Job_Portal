import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Loader2,
  User,
  Mail,
  Phone,
  FileText,
  Code2,
  UploadCloud,
  Sparkles,
  Camera,
} from "lucide-react";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";



const UpdateProfileDialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  const [input, setInput] = useState(() => ({
    fullname: user?.fullname ?? "",
    email: user?.email ?? "",
    phoneNumber: user?.phoneNumber ?? "",
    bio: user?.profile?.bio ?? "",
    skills: user?.profile?.skills?.join(", ") ?? "",
    profilePhoto: null,
    resume: null,
  }));
  const [photoPreview, setPhotoPreview] = useState(user?.profile?.profilePhoto ?? "");

  useEffect(() => () => {
    if (photoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(photoPreview);
    }
  }, [photoPreview]);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0] ?? null;
    setInput({ ...input, [e.target.name]: file });
    if (e.target.name === "profilePhoto") {
      setPhotoPreview(file ? URL.createObjectURL(file) : user?.profile?.profilePhoto ?? "");
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    formData.append("skills", input.skills);

    if (input.profilePhoto) {
      formData.append("profilePhoto", input.profilePhoto);
    }
    if (input.resume) {
      formData.append("resume", input.resume);
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${USER_API_END_POINT}/profile/update`,
        formData,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
        setOpen(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[700px] rounded-3xl border-0 shadow-2xl bg-gradient-to-br from-white via-blue-50 to-purple-50 p-8" onInteractOutside={() => setOpen(false)}>
        
        {/* Header */}
        <DialogHeader>
          <DialogTitle className="text-3xl font-extrabold text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent flex justify-center items-center gap-3">
            <Sparkles className="text-purple-600" />
            Update Profile
          </DialogTitle>

          <p className="text-center text-gray-500 mt-2">
            Upgrade your profile to attract better career opportunities 🚀
          </p>
        </DialogHeader>

        {/* Form */}
        <form onSubmit={submitHandler} className="space-y-6 mt-8">

          {/* Profile Photo */}
          <div className="flex flex-col items-center gap-3">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Profile photo preview"
                className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <User size={40} />
              </div>
            )}
            <Label
              htmlFor="profilePhoto"
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium hover:bg-gray-50"
            >
              <Camera size={18} />
              Change profile photo
            </Label>
            <Input
              id="profilePhoto"
              name="profilePhoto"
              type="file"
              accept="image/*"
              onChange={fileChangeHandler}
              className="hidden"
            />
          </div>
          
          {/* Full Name */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="font-semibold flex items-center gap-2">
              <User size={18} className="text-blue-600" />
              Full Name
            </Label>

            <Input
              type="text"
              name="fullname"
              value={input.fullname}
              onChange={changeEventHandler}
              placeholder="Enter your full name"
              className="col-span-3 rounded-xl border-gray-300 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="font-semibold flex items-center gap-2">
              <Mail size={18} className="text-purple-600" />
              Email
            </Label>

            <Input
              type="email"
              name="email"
              value={input.email}
              onChange={changeEventHandler}
              placeholder="Enter your email"
              className="col-span-3 rounded-xl border-gray-300 focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Phone */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="font-semibold flex items-center gap-2">
              <Phone size={18} className="text-green-600" />
              Phone
            </Label>

            <Input
              type="text"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={changeEventHandler}
              placeholder="Enter phone number"
              className="col-span-3 rounded-xl border-gray-300 focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Bio */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="font-semibold flex items-center gap-2">
              <FileText size={18} className="text-orange-500" />
              Bio
            </Label>

            <Input
              type="text"
              name="bio"
              value={input.bio}
              onChange={changeEventHandler}
              placeholder="Write short bio"
              className="col-span-3 rounded-xl border-gray-300 focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Skills */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="font-semibold flex items-center gap-2">
              <Code2 size={18} className="text-pink-500" />
              Skills
            </Label>

            <Input
              type="text"
              name="skills"
              value={input.skills}
              onChange={changeEventHandler}
              placeholder="HTML, CSS, React..."
              className="col-span-3 rounded-xl border-gray-300 focus:ring-2 focus:ring-pink-500"
            />
          </div>

          {/* Resume Upload */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="font-semibold flex items-center gap-2">
              <UploadCloud size={18} className="text-indigo-500" />
              Resume
            </Label>

            <Input
              name="resume"
              type="file"
              accept="application/pdf,.doc,.docx"
              onChange={fileChangeHandler}
              className="col-span-3 rounded-xl border-gray-300 cursor-pointer"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            {loading ? (
              <Button
                disabled
                className="w-full bg-gray-500 rounded-2xl py-6 text-lg"
              >
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Updating...
              </Button>
            ) : (
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:scale-105 transition-all duration-300 rounded-2xl py-6 text-lg font-bold shadow-xl"
              >
                Update Profile
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDialog;
