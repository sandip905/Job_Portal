import { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";

import {
  Check,
  MoreHorizontal,
  CheckCircle2,
  Circle,
  XCircle,
  FileText,
  Loader2,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { toast } from "sonner";

import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { Button } from "../ui/button";
import { setApplicantStatus } from "@/redux/applicationSlice";

const shortlistingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {

  const { applicants } = useSelector(
    (store) => store.application
  );
  const dispatch = useDispatch();
  const [updatingApplicationId, setUpdatingApplicationId] = useState(null);

  const statusHandler = async (status, id) => {
    try {
      setUpdatingApplicationId(id);
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/status/${id}/update`,
        { status: status.toLowerCase() },
        { withCredentials: true }
      );

      if (res.data.success) {
        dispatch(setApplicantStatus({ applicationId: id, status: status.toLowerCase() }));
        toast.success(res.data.message);
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update applicant status.");
    } finally {
      setUpdatingApplicationId(null);
    }
  };

  return (
    <div className="overflow-x-auto">

      <Table>

        <TableCaption className="text-gray-400 mt-4">
          Recent applied users for your jobs
        </TableCaption>

        <TableHeader>

          <TableRow className="border-gray-700 hover:bg-gray-800">

            <TableHead className="text-gray-300">
              Full Name
            </TableHead>

            <TableHead className="text-gray-300">
              Email
            </TableHead>

            <TableHead className="text-gray-300">
              Contact
            </TableHead>

            <TableHead className="text-gray-300">
              Resume
            </TableHead>

            <TableHead className="text-gray-300">
              Date
            </TableHead>

            <TableHead className="text-gray-300">
              Decision
            </TableHead>

            <TableHead className="text-right text-gray-300">
              Action
            </TableHead>

          </TableRow>

        </TableHeader>

        <TableBody>

          {
            applicants &&
            applicants?.applications?.map((item) => (

              <TableRow
                key={item._id}
                className="border-gray-700 hover:bg-gray-800/60 transition-all duration-300"
              >

                <TableCell className="text-white font-medium">
                  {item?.applicant?.fullname}
                </TableCell>

                <TableCell className="text-gray-300">
                  {item?.applicant?.email}
                </TableCell>

                <TableCell className="text-gray-300">
                  {item?.applicant?.phoneNumber}
                </TableCell>

                <TableCell>

                  {
                    item.applicant?.profile?.resume ? (

                      <a
                        className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-all"
                        href={item.applicant?.profile?.resume}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FileText className="w-4 h-4" />
                        Resume
                      </a>

                    ) : (

                      <span className="text-red-400">
                        No Resume
                      </span>

                    )
                  }

                </TableCell>

                <TableCell className="text-gray-300">
                  {item?.createdAt?.split("T")[0]}
                </TableCell>

                <TableCell>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
                      item.status === "accepted"
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                        : item.status === "rejected"
                          ? "border-rose-400/30 bg-rose-400/10 text-rose-300"
                          : "border-amber-400/30 bg-amber-400/10 text-amber-200"
                    }`}
                  >
                    {item.status === "accepted" ? (
                      <CheckCircle2 className="size-3.5" />
                    ) : item.status === "rejected" ? (
                      <XCircle className="size-3.5" />
                    ) : (
                      <Circle className="size-3.5" />
                    )}
                    {item.status || "pending"}
                  </span>
                </TableCell>

                <TableCell className="text-right">

                  <Popover>

                    <PopoverTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-lg border-gray-600 bg-gray-800 text-gray-200 hover:border-indigo-400 hover:bg-indigo-500/10 hover:text-white"
                        disabled={updatingApplicationId === item._id}
                      >
                        {updatingApplicationId === item._id ? (
                          <Loader2 className="mr-2 size-4 animate-spin" />
                        ) : (
                          <MoreHorizontal className="mr-2 size-4" />
                        )}
                        Update decision
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent align="end" className="w-64 rounded-xl border border-gray-700 bg-gray-900 p-2 text-gray-100 shadow-2xl">
                      <div className="px-2 pb-2 pt-1">
                        <p className="text-sm font-semibold">Applicant decision</p>
                        <p className="mt-0.5 text-xs text-gray-400">
                          Choose an outcome for this application.
                        </p>
                      </div>

                      {
                        shortlistingStatus.map((status, index) => {
                          const isAccepted = status === "Accepted";
                          const isCurrentStatus = item.status === status.toLowerCase();

                          return (
                            <button
                              type="button"
                              onClick={() => statusHandler(status, item?._id)}
                              key={index}
                              disabled={updatingApplicationId === item._id || isCurrentStatus}
                              className={`mb-1 flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors disabled:cursor-default ${
                                isAccepted
                                  ? isCurrentStatus
                                    ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                                    : "border-transparent text-gray-200 hover:border-emerald-400/30 hover:bg-emerald-500/10 hover:text-emerald-300"
                                  : isCurrentStatus
                                    ? "border-rose-400/40 bg-rose-500/15 text-rose-300"
                                    : "border-transparent text-gray-200 hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-300"
                              }`}
                            >
                              {isAccepted ? (
                                <CheckCircle2 className="size-5 shrink-0" />
                              ) : (
                                <XCircle className="size-5 shrink-0" />
                              )}
                              <span className="flex-1">
                                <span className="block text-sm font-semibold">{status}</span>
                                <span className="block text-xs opacity-70">
                                  {isAccepted ? "Move forward with applicant" : "Decline this application"}
                                </span>
                              </span>
                              {isCurrentStatus && <Check className="size-4" />}
                            </button>
                          );
                        })
                      }

                    </PopoverContent>

                  </Popover>

                </TableCell>

              </TableRow>
            ))
          }

        </TableBody>

      </Table>

    </div>
  );
};

export default ApplicantsTable;
