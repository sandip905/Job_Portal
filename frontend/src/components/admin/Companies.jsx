import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import CompaniesTable from './CompaniesTable'
import { Search, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'
import { useDispatch } from 'react-redux'
import { setSearchCompanyByText } from '@/redux/companySlice'

const Companies = () => {
    useGetAllCompanies();
    const [input, setInput] = useState("");

    // Hook always at top
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(setSearchCompanyByText(input));

    },[input]);



    return (
        <div className="min-h-screen bg-gradient-to-b from-[#f8f7ff] to-white">

            {/* Navbar */}
            <Navbar />

            {/* Main Section */}
            <div className='max-w-6xl mx-auto py-10 px-4'>

                {/* Top Header */}
                <div className='bg-white shadow-xl rounded-2xl p-6 border border-gray-100'>

                    {/* Heading */}
                    <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-5'>

                        {/* Left Section */}
                        <div>
                            <h1 className='text-3xl font-bold text-gray-800'>
                                Manage Companies
                            </h1>

                            <p className='text-gray-500 mt-1'>
                                Add, search and manage all recruiter companies easily.
                            </p>
                        </div>

                        {/* Right Section */}
                        <Button
                            onClick={() => navigate("/admin/companies/create")}
                            className='bg-[#6A38C2] hover:bg-[#5529a5] text-white rounded-xl px-5 py-2 shadow-lg transition-all duration-300 hover:scale-105'
                        >
                            <Plus className='w-4 h-4 mr-2' />
                            New Company
                        </Button>
                    </div>

                    {/* Search Bar */}
                    <div className='relative mt-8 w-full md:w-[350px]'>

                        <Search className='absolute left-3 top-3 text-gray-400 w-4 h-4' />

                        <Input
                            className='pl-10 rounded-xl border-gray-300 focus-visible:ring-2 focus-visible:ring-[#6A38C2] shadow-sm'
                            placeholder='Filter by company name'
                            onChange={(e) => setInput(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table Section */}
                <div className='mt-8 bg-white rounded-2xl shadow-xl p-5 border border-gray-100'>
                    <CompaniesTable />
                </div>

            </div>
        </div>
    )
}

export default Companies