
import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { setUser } from "./redux/authSlice";
import { USER_API_END_POINT } from "./utils/constant";

import Home from "./components/Home";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import Jobs from "./components/Jobs";
import Browse from "./components/Browse";
import Profile from "./components/Profile";
import JobDescription from "./components/JobDescription";
import Companies from "./components/admin/Companies";
import CompanyCreate from "./components/admin/CompanyCreate";
import CompanySetup from "./components/admin/CompanySetup";
import AdminJobs from "./components/admin/AdminJobs"; 
import PostJob from "./components/admin/PostJob";
import Applicants from "./components/admin/Applicants";
import SavedJobs from "./components/SavedJobs";



const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path:"/jobs",
    element:<Jobs/>
  },
  {
    path: "/description/:id",
    element: <JobDescription/>
  },
  {
    path:"/browse",
    element:<Browse/> 
  },
  {
    path:"/profile",
    element:<Profile/>
  },
  {
    path:"/saved-jobs",
    element:<SavedJobs/>
  },
  // admin ke liye yha se start hoga
  {
    path:"/admin/companies",
    element:<Companies/>
  },
  {
    path:"/admin/companies/create",
    element:<CompanyCreate/>
  },
  {
    path:"/admin/companies/:id",
    element:<CompanySetup/>
  },
  {
    path:"/admin/jobs",
    element:<AdminJobs/> 
  },
  {
    path:"/admin/jobs/create",
    element:<PostJob/> 
  },
  {
    path:"/admin/jobs/edit/:id",
    element:<PostJob/>
  },
  {
    path:"/admin/jobs/:id/applicants",
    element:<Applicants/> 
  },


]);

function App() {
  const [checkingSession, setCheckingSession] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      try {
        const res = await axios.get(`${USER_API_END_POINT}/me`, {
          withCredentials: true,
        });
        if (isMounted && res.data.success) {
          dispatch(setUser(res.data.user));
        }
      } catch (error) {
        if (error.response?.status !== 401 && isMounted) {
          console.error("Unable to restore the current session:", error);
        }
      } finally {
        if (isMounted) {
          setCheckingSession(false);
        }
      }
    };

    restoreSession();
    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  if (checkingSession) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <div>
      <RouterProvider router={appRouter} />
    </div>
  );
}

export default App;
