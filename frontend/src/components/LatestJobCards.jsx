import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const LatestJobCards = ({ job }) => {

    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/description/${job._id}`)}
            className='p-6 rounded-2xl shadow-lg bg-white border border-gray-200 cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300'
        >

            <div>
                <h1 className='font-bold text-xl text-gray-800'>
                    {job?.company?.name}
                </h1>

                <p className='text-sm text-gray-500'>
                    India
                </p>
            </div>

            <div className='my-4'>
                <h1 className='font-bold text-2xl text-[#6A38C2]'>
                    {job?.title}
                </h1>

                <p className='text-sm text-gray-600 mt-2 line-clamp-3'>
                    {job?.description}
                </p>
            </div>

            <div className='flex items-center gap-3 mt-5 flex-wrap'>

                <Badge className='text-blue-700 font-bold bg-blue-100 px-3 py-1 rounded-full'>
                    {job?.position} Positions
                </Badge>

                <Badge className='text-red-700 font-bold bg-red-100 px-3 py-1 rounded-full'>
                    {job?.jobType}
                </Badge>

                <Badge className='text-purple-700 font-bold bg-purple-100 px-3 py-1 rounded-full'>
                    {job?.salary} LPA
                </Badge>

            </div>

        </div>
    )
}

export default LatestJobCards