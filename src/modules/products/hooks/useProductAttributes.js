import { useEffect, useRef, useMemo, useCallback } from "react";
import { CATEGORY_SIZES } from "../products.constants";

const EMPTY_SIZES = [];

export const useProductAttributes = (watch, setValue) => {
  const category = watch("category");
  const rawSelectedSizes = watch("attributes.size");
  const selectedSizes = useMemo(
    () => rawSelectedSizes || EMPTY_SIZES,
    [rawSelectedSizes],
  );
  const prevCategoryRef = useRef(category);

  const availableSizes = useMemo(() => {
    if (!category) return EMPTY_SIZES;
    return (
      CATEGORY_SIZES[category] ||
      CATEGORY_SIZES[category.toLowerCase()] ||
      EMPTY_SIZES
    );
  }, [category]);

  useEffect(() => {
    if (
      prevCategoryRef.current !== undefined &&
      prevCategoryRef.current !== category
    ) {
      if (selectedSizes.length > 0) {
        const validSizes = selectedSizes.filter((s) =>
          availableSizes.includes(s),
        );
        if (validSizes.length !== selectedSizes.length) {
          setValue("attributes.size", validSizes, { shouldValidate: true });
        }
      }
    }
    prevCategoryRef.current = category;
  }, [category, availableSizes, selectedSizes, setValue]);

  const handleSizeToggle = useCallback(
    (size) => {
      const current = [...selectedSizes];
      if (current.includes(size)) {
        setValue(
          "attributes.size",
          current.filter((s) => s !== size),
          { shouldValidate: true },
        );
      } else {
        setValue("attributes.size", [...current, size], {
          shouldValidate: true,
        });
      }
    },
    [selectedSizes, setValue],
  );

  return {
    selectedSizes,
    availableSizes,
    handleSizeToggle,
  };
};

export default useProductAttributes;
