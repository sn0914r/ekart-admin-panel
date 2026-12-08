import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import {
  getProducts,
  getProductMeta,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./products.api";

export const PRODUCTS_QUERY_KEY = ["admin_products"];
export const PRODUCT_META_QUERY_KEY = ["product_meta"];

export const useGetProductsQuery = (queryParams = {}) => {
  return useQuery({
    queryKey: [...PRODUCTS_QUERY_KEY, queryParams],
    queryFn: ({ signal }) => getProducts(queryParams, signal),
    placeholderData: keepPreviousData,
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
};

export const useGetProductMetaQuery = () => {
  return useQuery({
    queryKey: PRODUCT_META_QUERY_KEY,
    queryFn: ({ signal }) => getProductMeta(signal),
    staleTime: 1000 * 60 * 30, // 30 minutes
    gcTime: 1000 * 60 * 60,
    select: (res) => res?.data,
  });
};

export const useCreateProductMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => qc.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY }),
  });
};

export const useUpdateProductMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => updateProduct({ id, payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY }),
  });
};

export const useDeleteProductMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id) => deleteProduct(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY }),
  });
};
