import { createSlice } from "@reduxjs/toolkit";

const applicationSlice = createSlice({
    name: "application",

    initialState: {
        applicants: [],
    },

    reducers: {
        setAllApplicants: (state, action) => {
            state.applicants = action.payload;
        },
        setApplicantStatus: (state, action) => {
            const { applicationId, status } = action.payload;
            const application = state.applicants?.applications?.find(
                (item) => item._id === applicationId
            );
            if (application) {
                application.status = status;
            }
        },
    },
});

export const { setAllApplicants, setApplicantStatus } = applicationSlice.actions;

export default applicationSlice.reducer;