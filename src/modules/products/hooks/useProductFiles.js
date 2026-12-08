import { useState, useEffect, useCallback } from "react";

export const useProductFiles = (setValue) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [draggedIdx, setDraggedIdx] = useState(null);

  useEffect(() => {
    setValue("files", selectedFiles, { shouldValidate: true });
  }, [selectedFiles, setValue]);

  const handleFilesChange = useCallback((e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...newFiles]);
      // INFO: Reset input value so re-uploading the same file triggers onChange
      e.target.value = "";
    }
  }, []);

  const removeFile = useCallback((idxToRemove) => {
    setSelectedFiles((prev) => prev.filter((_, idx) => idx !== idxToRemove));
  }, []);

  const handleDragStart = useCallback((idx) => {
    setDraggedIdx(idx);
  }, []);

  const handleDragOver = useCallback(
    (e, idx) => {
      e.preventDefault();
      if (draggedIdx === null || draggedIdx === idx) return;

      setSelectedFiles((prev) => {
        const next = [...prev];
        const draggedFile = next[draggedIdx];
        next.splice(draggedIdx, 1);
        next.splice(idx, 0, draggedFile);
        return next;
      });
      setDraggedIdx(idx);
    },
    [draggedIdx],
  );

  const handleDragEnd = useCallback(() => {
    setDraggedIdx(null);
  }, []);

  return {
    selectedFiles,
    draggedIdx,
    handleFilesChange,
    removeFile,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    setSelectedFiles,
  };
};

export default useProductFiles;
