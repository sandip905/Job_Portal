// AdminJobsTable.jsx

import { useMemo } from "react";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../ui/table";


import { Badge } from "../ui/badge";
import {
    Eye,
    Building2,
    CalendarDays,
    BriefcaseBusiness,
    MoreHorizontal,
    Edit2,

} from "lucide-react";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

const formatPostedDate = (createdAt) => {
    if (!createdAt) {
        return "Unavailable";
    }

    const postedDate = new Date(createdAt);
    if (Number.isNaN(postedDate.getTime())) {
        return "Unavailable";
    }

    return postedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const AdminJobsTable = () => {

    const { allAdminJobs, searchJobByText } = useSelector(
        (store) => store.job
    );

    const navigate = useNavigate();
    const filterJobs = useMemo(
        () =>
            (allAdminJobs || []).filter((job) => {
                if (!searchJobByText) {
                    return true;
                }

                return (
                    job?.title
                        ?.toLowerCase()
                        .includes(searchJobByText.toLowerCase()) ||
                    job?.company?.name
                        ?.toLowerCase()
                        .includes(searchJobByText.toLowerCase())
                );
            }),
        [allAdminJobs, searchJobByText]
    );

    return (
        <div className="overflow-x-auto">

            {/* Heading */}
            <div className="flex items-center justify-between mb-6">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Posted Jobs
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage all your recently posted jobs
                    </p>
                </div>

                <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-4 py-1 rounded-full text-sm">
                    {filterJobs.length} Jobs
                </Badge>
            </div>

            {/* Table */}
            <div className="rounded-2xl border border-gray-200 shadow-lg overflow-hidden">

                <Table>

                    <TableCaption className="py-4 text-gray-500 text-sm">
                        List of your recent posted jobs
                    </TableCaption>

                    <TableHeader className="bg-gradient-to-r from-indigo-500 to-blue-500">

                        <TableRow>

                            <TableHead className="text-white font-semibold">
                                <div className="flex items-center gap-2">
                                    <Building2 className="w-4 h-4" />
                                    Company Name
                                </div>
                            </TableHead>

                            <TableHead className="text-white font-semibold">
                                <div className="flex items-center gap-2">
                                    <BriefcaseBusiness className="w-4 h-4" />
                                    Role
                                </div>
                            </TableHead>

                            <TableHead className="text-white font-semibold">
                                Posted On
                            </TableHead>

                            <TableHead className="text-right text-white font-semibold">
                                Action
                            </TableHead>

                        </TableRow>
                    </TableHeader>

                    <TableBody>

                        {
                            filterJobs?.length <= 0 ? (

                                <TableRow>
                                    <TableCell
                                        colSpan={4}
                                        className="text-center py-10 text-gray-500"
                                    >
                                        No Jobs Found
                                    </TableCell>
                                </TableRow>

                            ) : (

                                filterJobs?.map((job) => (

                                    <TableRow
                                        key={job._id}
                                        className="hover:bg-blue-50 transition duration-200"
                                    >

                                        {/* Company Name */}
                                        <TableCell className="font-medium text-gray-700">
                                            {job?.company?.name}
                                        </TableCell>

                                        {/* Job Role */}
                                        <TableCell>
                                            <Badge className="bg-green-100 text-green-700 hover:bg-green-200 rounded-full px-3 py-1">
                                                {job?.title}
                                            </Badge>
                                        </TableCell>

                                        {/* Date */}
                                        <TableCell className="text-gray-600">
                                            <div className="flex items-center gap-2">
                                                <CalendarDays className="w-4 h-4 text-indigo-500" />
                                                <time dateTime={job?.createdAt || undefined}>
                                                    {formatPostedDate(job?.createdAt)}
                                                </time>
                                            </div>
                                        </TableCell>

                                        {/* Action */}
                                        <TableCell className="text-right cursor-pointer">

                                            <Popover>

                                                <PopoverTrigger>
                                                    <MoreHorizontal />
                                                </PopoverTrigger>

                                                <PopoverContent className="w-40 p-2 bg-white rounded-xl shadow-2xl border border-gray-200">

                                                    <div
                                                        onClick={() =>
                                                            navigate(`/admin/jobs/edit/${job._id}`)
                                                        }
                                                        className="flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-300 hover:bg-green-100 hover:text-green-700 hover:translate-x-1"
                                                    >
                                                        <Edit2 className="w-4 h-4" />
                                                        <span className="font-medium">Edit</span>
                                                    </div>

                                                    <div
                                                        onClick={() =>
                                                            navigate(`/admin/jobs/${job._id}/applicants`)
                                                        }
                                                        className="flex items-center gap-3 p-2 mt-2 rounded-lg cursor-pointer transition-all duration-300 hover:bg-indigo-100 hover:text-indigo-700 hover:translate-x-1"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                        <span className="font-medium">Applicants</span>
                                                    </div>

                                                </PopoverContent>

                                            </Popover>

                                        </TableCell>
                                    </TableRow>
                                ))
                            )
                        }




                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default AdminJobsTable;