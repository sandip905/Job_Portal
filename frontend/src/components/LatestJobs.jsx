import React from 'react'
import LatestJobCards from './LatestJobCards'
import { useSelector } from 'react-redux'

const LatestJobs = () => {

    const { allJobs } = useSelector(store => store.job);

    return (
        <div className='max-w-7xl mx-auto my-20 px-4'>
            
            <div className='text-center mb-10'>
                <h1 className='text-5xl font-bold'>
                    <span className='text-[#6A38C2]'>Latest & Top</span> Job Openings
                </h1>

                <p className='text-gray-500 mt-3 text-lg'>
                    Discover exciting opportunities from top companies
                </p>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    allJobs.length <= 0 ? (
                        <span className='text-gray-500 text-xl'>
                            No Job Available
                        </span>
                    ) : (
                        allJobs?.slice(0, 6).map((job) => (
                            <LatestJobCards key={job._id} job={job} />
                        ))
                    )
                }
            </div>

        </div>
    )
}

export default LatestJobs