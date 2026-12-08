import httpClient from "@lib/http";

const mapProductData = (payload = {}) => ({
  name: payload.name,
  price: payload.price,
  stock: payload.stock,
  isActive: payload.isActive,
  description: payload.description,
  category: payload.category ? payload.category.toLowerCase() : undefined,
  attributes: payload.attributes,
});

export const getProducts = async (queryParams = {}, signal) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    status = "",
    stockStatus = "",
    sort = "",
    category = "",
  } = queryParams;

  const urlParams = new URLSearchParams({ page, limit });
  if (search) urlParams.append("search", search);
  if (status) urlParams.append("status", status);
  if (stockStatus) urlParams.append("stockStatus", stockStatus);
  if (category) urlParams.append("category", category);
  if (sort) urlParams.append("sort", sort);

  const queryString = urlParams.toString();
  return await httpClient(`/admin/products?${queryString}`, {
    method: "GET",
    signal,
  });
};

export const getProductMeta = async (signal) => {
  return await httpClient("/products/meta", {
    method: "GET",
    signal,
  });
};

export const createProduct = async (payload) => {
  const formData = new FormData();
  formData.append("data", JSON.stringify(mapProductData(payload)));

  if (payload.files && payload.files.length > 0) {
    Array.from(payload.files).forEach((file) => formData.append("files", file));
  }

  return await httpClient("/admin/products", {
    method: "POST",
    body: formData,
  });
};

export const updateProduct = async ({ id, payload }) => {
  return await httpClient(`/admin/products/${id}`, {
    method: "PATCH",
    body: mapProductData(payload),
  });
};

export const deleteProduct = async (id) => {
  return await httpClient(`/admin/products/${id}`, {
    method: "DELETE",
  });
};
