import React, { useState } from 'react';
import Navbar from '../shared/Navbar';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { COMPANY_API_END_POINT } from '@/utils/constant';
import { useDispatch } from 'react-redux';
import { setSingleCompany } from '@/redux/companySlice';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

const CompanyCreate = () => {

    const [companyName, setCompanyName] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const registerNewCompany = async () => {

        try {

            setLoading(true);

            const res = await axios.post(
                `${COMPANY_API_END_POINT}/register`,
                { companyName },
                {
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    withCredentials: true
                }
            );

            if (res?.data?.success) {

                dispatch(setSingleCompany(res.data.company));

                toast.success(res.data.message);

                const companyId = res.data.company._id;

                navigate(`/admin/companies/${companyId}`);
            }

        } catch (error) {

            console.log(error);

            toast.error(
                error?.response?.data?.message || "Something went wrong"
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <div className='min-h-screen bg-gradient-to-b from-[#f8f7ff] to-white'>

            {/* Navbar */}
            <Navbar />

            {/* Main Container */}
            <div className='max-w-4xl mx-auto py-12 px-4'>

                {/* Card */}
                <div className='bg-white shadow-2xl rounded-3xl border border-gray-100 overflow-hidden'>

                    {/* Top Section */}
                    <div className='bg-gradient-to-r from-[#6A38C2] to-[#8B5CF6] p-8 text-white'>

                        <h1 className='text-3xl font-bold'>
                            Create New Company
                        </h1>

                        <p className='mt-2 text-gray-200'>
                            Add your company details to start posting jobs and hiring candidates.
                        </p>
                    </div>

                    {/* Form Section */}
                    <div className='p-8'>

                        {/* Input Field */}
                        <div className='space-y-2'>

                            <Label className='text-base font-semibold text-gray-700'>
                                Company Name
                            </Label>

                            <Input
                                type='text'
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                placeholder='Google, Microsoft, Amazon etc.'
                                className='h-12 rounded-xl border-gray-300 focus-visible:ring-2 focus-visible:ring-[#6A38C2]'
                            />

                            <p className='text-sm text-gray-500'>
                                You can change this later anytime.
                            </p>

                        </div>

                        {/* Buttons */}
                        <div className='flex items-center gap-4 mt-8'>

                            {/* Cancel Button */}
                            <Button
                                variant='outline'
                                onClick={() => navigate('/admin/companies')}
                                className='rounded-xl px-6 border-gray-300 hover:bg-gray-100'
                            >
                                Cancel
                            </Button>

                            {/* Continue Button */}
                            <Button
                                onClick={registerNewCompany}
                                disabled={loading || !companyName}
                                className='bg-[#6A38C2] hover:bg-[#5529a5] rounded-xl px-6 shadow-lg transition-all duration-300 hover:scale-105'
                            >

                                {
                                    loading ? (
                                        <>
                                            <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                            Creating...
                                        </>
                                    ) : (
                                        "Continue"
                                    )
                                }

                            </Button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default CompanyCreate;
