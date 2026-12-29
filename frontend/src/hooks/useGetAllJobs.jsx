import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import axios from 'axios'
import { setAllJobs } from '@/redux/jobSlice'
import { JOB_API_END_POINT } from '@/utils/constant'

const useGetAllJobs = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const controller = new AbortController();
        dispatch(setAllJobs([]));

        const fetchAllJobs = async () => {
            try {
                const res = await axios.get(
                    `${JOB_API_END_POINT}/get`,
                    {
                        withCredentials: true,
                        signal: controller.signal,
                    }
                );

                if (res.data.success) {
                    dispatch(setAllJobs(res.data.jobs));
                }
            } catch (error) {
                if (!axios.isCancel(error)) {
                    console.log(error);
                }
            }
        };

        fetchAllJobs();
        return () => controller.abort();
    }, [dispatch]);

};

export default useGetAllJobs;