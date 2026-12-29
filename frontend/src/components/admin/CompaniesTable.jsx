import { useMemo, useState } from "react";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../ui/table";

import { Avatar, AvatarImage } from "../ui/avatar";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "../ui/popover";

import {
    Edit2,
    MoreHorizontal,
    Trash2,
    Eye,
    Building2,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { setCompanies } from "@/redux/companySlice";
import { setAllAdminJobs, setAllJobs } from "@/redux/jobSlice";
import { setUser } from "@/redux/authSlice";
import { Button } from "../ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";

const formatRegistrationDate = (createdAt) => {
    if (!createdAt) {
        return "Unavailable";
    }

    const registrationDate = new Date(createdAt);
    if (Number.isNaN(registrationDate.getTime())) {
        return "Unavailable";
    }

    return registrationDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const CompaniesTable = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { companies, searchCompanyByText } = useSelector(
        (store) => store.company
    );
    const { user } = useSelector((store) => store.auth);
    const { allAdminJobs, allJobs } = useSelector((store) => store.job);
    const [viewCompany, setViewCompany] = useState(null);
    const [loadingCompanyDetails, setLoadingCompanyDetails] = useState(false);
    const [companyToDelete, setCompanyToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const openCompanyView = async (company) => {
        setLoadingCompanyDetails(true);
        setViewCompany(company);
        try {
            const res = await axios.get(
                `${COMPANY_API_END_POINT}/get/${company._id}`,
                { withCredentials: true }
            );
            if (res.data.success) {
                setViewCompany(res.data.company);
            } else {
                toast.error(res.data.message || "Unable to load company details.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to load company details.");
        } finally {
            setLoadingCompanyDetails(false);
        }
    };

    const filterCompany = useMemo(
        () =>
            (companies || []).filter((company) => {
                if (!searchCompanyByText) {
                    return true;
                }

                return company?.name
                    ?.toLowerCase()
                    .includes(searchCompanyByText.toLowerCase());
            }),
        [companies, searchCompanyByText]
    );

    const deleteCompanyHandler = async () => {
        if (!companyToDelete) {
            return;
        }

        try {
            setDeleting(true);
            const res = await axios.delete(
                `${COMPANY_API_END_POINT}/delete/${companyToDelete._id}`,
                { withCredentials: true }
            );

            if (res.data.success) {
                const deletedJobIds = new Set(res.data.deletedJobIds || []);
                dispatch(
                    setCompanies(
                        companies.filter((company) => company._id !== companyToDelete._id)
                    )
                );
                dispatch(
                    setAllAdminJobs(
                        allAdminJobs.filter((job) => !deletedJobIds.has(job._id))
                    )
                );
                dispatch(
                    setAllJobs(allJobs.filter((job) => !deletedJobIds.has(job._id)))
                );
                if (user) {
                    dispatch(
                        setUser({
                            ...user,
                            savedJobs: (user.savedJobs || []).filter(
                                (job) => !deletedJobIds.has(String(job?._id || job))
                            ),
                        })
                    );
                }
                toast.success(res.data.message);
                setCompanyToDelete(null);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to delete company.");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="bg-white shadow-2xl rounded-2xl p-6 border border-gray-200">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        <Building2 className="text-blue-600" />
                        Registered Companies
                    </h1>

                    <p className="text-gray-500 text-sm mt-1">
                        Manage all your registered companies easily
                    </p>
                </div>
            </div>

            {/* Table */}
            <Table>
                <TableCaption className="text-gray-500 text-sm mt-4">
                    A list of your recent registered companies 🚀
                </TableCaption>

                <TableHeader>
                    <TableRow className="bg-gradient-to-r from-blue-100 to-indigo-100 hover:bg-blue-100">
                        <TableHead className="font-bold text-gray-700">
                            Logo
                        </TableHead>

                        <TableHead className="font-bold text-gray-700">
                            Name
                        </TableHead>

                        <TableHead className="font-bold text-gray-700">
                            Registered On
                        </TableHead>

                        <TableHead className="text-right font-bold text-gray-700">
                            Action
                        </TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {filterCompany?.map((company) => (
                        <TableRow
                            key={company._id}
                            className="hover:bg-blue-50 transition-all duration-300"
                        >
                            {/* Logo */}
                            <TableCell>
                                <Avatar className="h-12 w-12 border-2 border-blue-200 shadow-md">
                                    <AvatarImage
                                        src={company.logo}
                                        alt={company.name}
                                    />
                                </Avatar>
                            </TableCell>

                            {/* Name */}
                            <TableCell>
                                <div>
                                    <h1 className="font-semibold text-gray-800 text-base">
                                        {company.name}
                                    </h1>

                                    <p className="text-xs text-gray-500">
                                        Company Profile
                                    </p>
                                </div>
                            </TableCell>

                            {/* Date */}
                            <TableCell className="text-gray-600">
                                <time dateTime={company.createdAt || undefined}>
                                    {formatRegistrationDate(company.createdAt)}
                                </time>
                            </TableCell>

                            {/* Action */}
                            <TableCell className="text-right">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label={`Actions for ${company.name}`}
                                            className="rounded-full text-gray-500 hover:bg-blue-50 hover:text-blue-700"
                                        >
                                            <MoreHorizontal />
                                        </Button>
                                    </PopoverTrigger>

                                    <PopoverContent className="w-44 rounded-xl shadow-xl border border-gray-200">
                                        <div className="flex flex-col gap-3">

                                            {/* Edit */}
                                            <button
                                                type="button"
                                                onClick={() => navigate(`/admin/companies/${company._id}`)}
                                                className="flex items-center gap-2 rounded-lg p-2 text-left transition-all hover:bg-blue-50"
                                            >
                                                <Edit2 width={16} />
                                                <span>Edit</span>
                                            </button>

                                            {/* View */}
                                            <button
                                                type="button"
                                                onClick={() => openCompanyView(company)}
                                                className="flex items-center gap-2 rounded-lg p-2 text-left transition-all hover:bg-green-50 hover:text-green-700"
                                            >
                                                <Eye width={16} />
                                                <span>View</span>
                                            </button>

                                            {/* Delete */}
                                            <button
                                                type="button"
                                                onClick={() => setCompanyToDelete(company)}
                                                className="flex items-center gap-2 rounded-lg p-2 text-left text-red-600 transition-all hover:bg-red-50"
                                            >
                                                <Trash2 width={16} />
                                                <span>Delete</span>
                                            </button>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            <Dialog
                open={Boolean(viewCompany)}
                onOpenChange={(open) => {
                    if (!open) setViewCompany(null);
                }}
            >
                <DialogContent className="rounded-2xl border-gray-200 bg-white sm:max-w-lg">
                    <DialogHeader>
                        <div className="mb-2 flex items-center gap-4">
                            <Avatar className="size-14 border border-gray-200">
                                <AvatarImage
                                    src={viewCompany?.logo}
                                    alt={viewCompany?.name || "Company"}
                                />
                            </Avatar>
                            <div>
                                <DialogTitle className="text-xl font-bold text-gray-900">
                                    {viewCompany?.name}
                                </DialogTitle>
                                <DialogDescription>Company profile</DialogDescription>
                            </div>
                        </div>
                    </DialogHeader>
                    <div className="grid gap-4 text-sm">
                        <div>
                            <p className="font-semibold text-gray-700">Description</p>
                            <p className="mt-1 whitespace-pre-wrap text-gray-600">
                                {loadingCompanyDetails
                                    ? "Loading description..."
                                    : viewCompany?.description || viewCompany?.descrption || "No description provided."}
                            </p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                                <p className="font-semibold text-gray-700">Website</p>
                                {viewCompany?.website ? (
                                    <a
                                        href={viewCompany.website}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-1 block break-all text-blue-700 hover:underline"
                                    >
                                        {viewCompany.website}
                                    </a>
                                ) : (
                                    <p className="mt-1 text-gray-500">Not provided</p>
                                )}
                            </div>
                            <div>
                                <p className="font-semibold text-gray-700">Location</p>
                                <p className="mt-1 text-gray-600">
                                    {viewCompany?.location || "Not provided"}
                                </p>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-700">Registered on</p>
                                <p className="mt-1 text-gray-600">
                                    {formatRegistrationDate(viewCompany?.createdAt)}
                                </p>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setViewCompany(null)}
                        >
                            Close
                        </Button>
                        <Button
                            type="button"
                            onClick={() => {
                                const companyId = viewCompany._id;
                                setViewCompany(null);
                                navigate(`/admin/companies/${companyId}`);
                            }}
                            className="bg-blue-600 text-white hover:bg-blue-700"
                        >
                            <Edit2 className="mr-2 size-4" />
                            Edit company
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog
                open={Boolean(companyToDelete)}
                onOpenChange={(open) => {
                    if (!open && !deleting) setCompanyToDelete(null);
                }}
            >
                <DialogContent className="rounded-2xl border-gray-200 bg-white sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-gray-900">
                            Delete {companyToDelete?.name}?
                        </DialogTitle>
                        <DialogDescription className="text-gray-600">
                            This permanently deletes the company, all its linked jobs,
                            applications to those jobs, and saved-job references. This
                            action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            disabled={deleting}
                            onClick={() => setCompanyToDelete(null)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            disabled={deleting}
                            onClick={deleteCompanyHandler}
                            className="bg-red-600 text-white hover:bg-red-700"
                        >
                            {deleting ? "Deleting..." : "Delete company"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default CompaniesTable;