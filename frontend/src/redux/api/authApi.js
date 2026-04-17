import { api } from "./Api";
import { setUser, setIsAuthenticated, setLoading } from "../features/userSlice";

export const authApi = api.injectEndpoints({
    endpoints: (builder) => ({

        getMe: builder.query({
            query: () => "/me",

            async onQueryStarted(args, { dispatch, queryFulfilled }) {
                try {

                    dispatch(setLoading(true));

                    const { data } = await queryFulfilled;

                    dispatch(setUser(data.user));
                    dispatch(setIsAuthenticated(true));
                    dispatch(setLoading(false));

                } catch (error) {

                    dispatch(setLoading(false));
                    dispatch(setIsAuthenticated(false));

                }
            }
        }),

        register: builder.mutation({
            query: (data) => ({
                url: "/register",
                method: "POST",
                body: data,
            }),
            async onQueryStarted(args, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                    dispatch(api.endpoints.getMe.initiate());
                } catch (error) {
                    console.log(error);
                }
            }
        }),

        login: builder.mutation({
            query: (data) => ({
                url: "/login",
                method: "POST",
                body: data,
            }),
            async onQueryStarted(args, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                    dispatch(api.endpoints.getMe.initiate());
                } catch (error) {
                    console.log(error);
                }
            }
        }),

        logout: builder.query({
            query: () => "/logout",
        }),
    }),
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useLazyLogoutQuery,
    useGetMeQuery
} = authApi;