import { api } from "./Api";

export const productApi = api.injectEndpoints({
  tagTypes: ["Product", "AdminProducts"],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (params) => ({
        url: "/products",
        params: {
          page: params?.page,
          keyword: params?.keyword,
          category: params?.category,
          min: params?.min,
          max: params?.max,
          ratings: params?.ratings,
        },
      }),
    }),
    getProductDetails: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: ["Product"]
    }),
    submitReview: builder.mutation({
            query(body) {
                return {
                url: "/reviews",
                method: "PUT",
                body,
                };
            },
            invalidatesTags: ["Product"]
        }),
        canUserReview: builder.query({
        query: (productId) => `/can_review/?productId=${productId}`,
        }),
        getAdminProducts: builder.query({
          query: () => `/admin/products`,
          providesTags: ["AdminProducts"]
        }),
        createProduct: builder.mutation({
            query(body) {
                return {
                url: "/admin/products",
                method: "POST",
                body,
                };
            },
            invalidatesTags: ["AdminProducts"],
        }),
        updateProduct: builder.mutation({
            query({ id, body }) {
                return {
                url: `/admin/products/${id}`,
                method: "PUT",
                body,
                };
            },
            invalidatesTags: ["AdminProducts", "Product"],
        }),
        uploadProductImages: builder.mutation({
            query({ id, body }) {
                return {
                url: `/admin/products/${id}/upload+images`,
                method: "PUT",
                body,
                };
            },
            invalidatesTags: ["Product"],
        }),
        deleteProduct: builder.mutation({
            query(id) {
                return {
                url: `/admin/products/${id}`,
                method: "DELETE",
                };
            },
            invalidatesTags: ["AdminProducts"],
        }),
  }),
});

export const { 
  useGetProductsQuery, 
  useGetProductDetailsQuery,
  useSubmitReviewMutation, 
  useCanUserReviewQuery, 
  useGetAdminProductsQuery, 
  useCreateProductMutation, 
  useUpdateProductMutation,
  useUploadProductImagesMutation,
  useDeleteProductMutation,
} = productApi;