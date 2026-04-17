import { api } from "./Api";

export const orderApi = api.injectEndpoints({
    endpoints: (builder) => ({
        createNewOrder: builder.mutation({
            query(body) {
                return {
                url: "/order/new",
                method: "POST",
                body,
                };
            },
        }),
        myOrders: builder.query({
            query: () => `/me/orders`,
        }),
        orderDetails: builder.query({
            query: (id) => `/orders/${id}`,
        }),
        stripeCheckoutSession: builder.mutation({
            query(body) {
                return {
                url: "/payment/checkout_session",
                method: "POST",
                body,
                };
            },
        }),
        getDashboardSales: builder.query({
            query: ({ startDate, endDate }) => 
                `/admin/get_sales/?startDate=${startDate}&endDate=${endDate}`,
        }),
        getAdminOrders: builder.query({
            query: () => `/admin/orders`,
        }),
    }),
});

export const { 
    useCreateNewOrderMutation, 
    useStripeCheckoutSessionMutation, 
    useMyOrdersQuery, 
    useOrderDetailsQuery, 
    useLazyGetDashboardSalesQuery,
    useGetAdminOrdersQuery,
} = orderApi;