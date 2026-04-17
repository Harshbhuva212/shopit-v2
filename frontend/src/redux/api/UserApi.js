import { setIsAuthenticated, setLoading } from "../features/userSlice";
import { api } from "./Api";   // adjust path if needed
import { setUser } from "../features/userSlice";
import { data } from "react-router-dom";

export const userApi = api.injectEndpoints({
    tagTypes: ["User"],
    endpoints: (builder) => ({
        getMe: builder.query({
            query: () => "/me",
            // transformResponse: (result) => result.user,
            async onQueryStarted(args, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    dispatch(setUser(data.user));
                    dispatch(setIsAuthenticated(true));
                    dispatch(setLoading(false));
                } catch (error) {
                    dispatch(setLoading(false));
                    console.log(error);
                }
            },
            providesTags: ["User"],
        }),
        UpdateProfile: builder.mutation({
            query(body) {
                return {
                    url: "/me/update",
                    method: "PUT",
                    body: data,
                };
            },
            invalidatesTags: ["User"],
        }),
        uploadAvatar: builder.mutation({
            query(body) {
                return {
                    url: "/me/upload_avatar",
                    method: "PUT",
                    body,
                };
            },
            invalidatesTags: ["User"],
        }),
        updatePassword: builder.mutation({
            query(body) {
                return {
                    url: "/password/update",
                    method: "PUT",
                    body,
                };
            },
        }),
        forgotPassword: builder.mutation({
            query(body) {
                return {
                    url: "/password/forgot",
                    method: "POST",
                    body,
                };
            },
        }),
        resetPassword: builder.mutation({
            query({ token, body }) {
                return {
                    url: `/password/reset/${token}`,
                    method: "PUT",
                    body,
                };
            },
        }),
    }),
});

export const { useGetMeQuery, useUpdateProfileMutation, useUploadAvatarMutation, useUpdatePasswordMutation, useForgotPasswordMutation, useResetPasswordMutation } = userApi;