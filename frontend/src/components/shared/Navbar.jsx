import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { BriefcaseBusiness, LogOut, Menu, User2, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-2 py-2 text-xs font-semibold transition-colors duration-200 sm:px-4 sm:text-sm ${
      isActive
        ? "bg-violet-100 text-violet-800"
        : "text-slate-600 hover:bg-violet-50 hover:text-violet-800"
    }`;

  const navItems =
    user?.role === "recruiter"
      ? [
          { label: "Companies", to: "/admin/companies" },
          { label: "Jobs", to: "/admin/jobs" },
        ]
      : [
          { label: "Home", to: "/", end: true },
          { label: "Jobs", to: "/jobs" },
          { label: "Browse", to: "/browse" },
          ...(user?.role === "student"
            ? [{ label: "Saved jobs", to: "/saved-jobs" }]
            : []),
        ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="JobPortal home"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-violet-700 to-indigo-600 text-white shadow-md shadow-violet-200 transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105">
            <BriefcaseBusiness className="size-5" strokeWidth={2.2} />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Job<span className="text-violet-700">Portal</span>
          </span>
        </Link>

        <div className="hidden items-center gap-3 md:flex md:gap-6">
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-1 rounded-full bg-slate-50 p-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={navLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button
                  variant="outline"
                  className="h-10 rounded-full border-slate-200 px-4 font-semibold text-slate-700 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800"
                >
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="h-10 rounded-full bg-violet-700 px-5 font-semibold text-white shadow-sm shadow-violet-200 hover:bg-violet-800">
                  Sign up
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage
                    src={user?.profile?.profilePhoto}
                    alt={user?.fullname || "User"}
                  />
                  <AvatarFallback>
                    {user?.fullname?.charAt(0)?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="flex gap-4">
                  <Avatar>
                    <AvatarImage
                      src={user?.profile?.profilePhoto}
                      alt={user?.fullname || "User"}
                    />
                    <AvatarFallback>
                      {user?.fullname?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium">{user?.fullname}</h4>
                    <p className="text-sm text-gray-500">
                      {user?.profile?.bio}
                    </p>
                  </div>
                </div>

                <div className="my-4 flex flex-col gap-4 text-gray-600">
                  {user.role === "student" && (
                    <div className="flex w-fit items-center gap-2">
                      <User2 />
                      <Button variant="link" className="h-auto p-0">
                        <Link to="/profile">View Profile</Link>
                      </Button>
                    </div>
                  )}
                  <div className="flex w-fit items-center gap-2">
                    <LogOut />
                    <Button
                      onClick={logoutHandler}
                      variant="link"
                      className="h-auto p-0"
                    >
                      Logout
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>

        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
          className="grid size-10 shrink-0 place-items-center rounded-xl text-slate-700 transition hover:bg-violet-50 hover:text-violet-800 md:hidden"
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    isActive
                      ? "bg-violet-100 text-violet-800"
                      : "text-slate-600 hover:bg-violet-50 hover:text-violet-800"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {!user ? (
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-slate-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link to="/login">Login</Link>
                </Button>
                <Button
                  asChild
                  className="rounded-full bg-violet-700 text-white hover:bg-violet-800"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link to="/signup">Sign up</Link>
                </Button>
              </div>
            ) : (
              <div className="mt-2 grid gap-1 border-t border-slate-100 pt-3">
                {user.role === "student" && (
                  <Button
                    asChild
                    variant="ghost"
                    className="justify-start"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Link to="/profile">
                      <User2 className="mr-2 size-4" />
                      View Profile
                    </Link>
                  </Button>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  onClick={logoutHandler}
                  className="justify-start"
                >
                  <LogOut className="mr-2 size-4" />
                  Logout
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
