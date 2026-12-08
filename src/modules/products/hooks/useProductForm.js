import { useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { productFormSchema } from "../products.schema";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
} from "../products.query";
import { useProductAttributes } from "./useProductAttributes";
import { useProductFiles } from "./useProductFiles";

const DEFAULT_FORM_VALUES = {
  name: "",
  price: 0,
  stock: 0,
  isActive: true,
  description: "",
  category: "",
  attributes: {
    color: "",
    size: [],
  },
  files: [],
};

export const useProductForm = (initialData, onSuccess) => {
  const isEditing = !!initialData;

  const { mutate: createMutation, isPending: isCreating } =
    useCreateProductMutation();
  const { mutate: updateMutation, isPending: isUpdating } =
    useUpdateProductMutation();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues: DEFAULT_FORM_VALUES,
  });

  const { selectedSizes, availableSizes, handleSizeToggle } =
    useProductAttributes(watch, setValue);

  const {
    selectedFiles,
    draggedIdx,
    handleFilesChange,
    removeFile,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    setSelectedFiles,
  } = useProductFiles(setValue);

  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || "",
        price: initialData.price || "",
        stock: initialData.stock || "",
        isActive: initialData.isActive ?? true,
        description: initialData.description || "",
        category: initialData.category
          ? initialData.category.toLowerCase()
          : "",
        attributes: {
          color: initialData.attributes?.color || "",
          size: initialData.attributes?.size || [],
        },
      });
    } else {
      reset(DEFAULT_FORM_VALUES);
    }
  }, [initialData, reset]);

  const onSubmit = useCallback(
    async (data) => {
      if (isEditing) {
        updateMutation(
          { id: initialData._id, payload: data },
          {
            onSuccess: () => {
              toast.success("Product updated successfully");
              onSuccess?.();
            },
            onError: (err) =>
              toast.error(err?.message || "Failed to update product"),
          },
        );
      } else {
        createMutation(data, {
          onSuccess: () => {
            toast.success("Product added successfully");
            onSuccess?.();
            setSelectedFiles([]);
          },
          onError: (err) =>
            toast.error(err?.message || "Failed to add product"),
        });
      }
    },
    [
      isEditing,
      initialData?._id,
      updateMutation,
      createMutation,
      onSuccess,
      setSelectedFiles,
    ],
  );

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isSubmitting: isCreating || isUpdating,
    isEditing,
    selectedFiles,
    draggedIdx,
    selectedSizes,
    availableSizes,
    handleSizeToggle,
    handleFilesChange,
    removeFile,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    setSelectedFiles,
  };
};

export default useProductForm;
