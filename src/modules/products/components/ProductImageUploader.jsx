import { useMemo, useEffect } from "react";
import styled from "@emotion/styled";
import { Upload, X, GripHorizontal } from "lucide-react";

const S = {
  Container: styled.div`
    display: flex;
    flex-direction: column;
  `,
  Label: styled.label`
    font-size: 11px;
    font-weight: 500;
    color: var(--muted);
    margin-bottom: 6px;
  `,
  FileLabel: styled.div`
    border: 1px dashed var(--border);
    border-radius: 8px;
    padding: 24px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
    background: var(--bg);
    min-height: 120px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    &:hover {
      border-color: var(--accent);
      background: var(--surface2);
    }

    span {
      font-size: 12px;
      color: var(--text);
      font-weight: 500;
    }
  `,
  UploadIconWrapper: styled.div`
    margin: 0 auto 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--muted);
  `,
  HiddenInput: styled.input`
    display: none;
  `,
  HelperText: styled.span`
    font-size: 11px;
    color: var(--muted);
    margin-top: 4px;
  `,
  DndGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
    gap: 12px;
    margin-top: 16px;
    width: 100%;
  `,
  ImagePreviewWrapper: styled.div`
    position: relative;
    width: 100%;
    aspect-ratio: 1;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid var(--border);
    cursor: grab;
    opacity: ${({ $isDragging }) => ($isDragging ? 0.5 : 1)};

    &:active {
      cursor: grabbing;
    }

    .overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: white;
      opacity: 0;
      transition: opacity 0.2s;
    }

    &:hover .overlay {
      opacity: 1;
    }
  `,
  ImagePreview: styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  `,
  GripIcon: styled.div`
    margin-bottom: 8px;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  RemoveButton: styled.button`
    position: absolute;
    top: 4px;
    right: 4px;
    background: rgba(0, 0, 0, 0.6);
    border: none;
    color: #fff;
    border-radius: 50%;
    padding: 4px;
    cursor: pointer;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;

    &:hover {
      background: rgba(0, 0, 0, 0.8);
    }
  `,
  ErrorText: styled.span`
    color: var(--badge-red-text);
    font-size: 10px;
    margin-top: 4px;
  `,
};

const FilePreviewItem = ({
  file,
  idx,
  draggedIdx,
  onDragStart,
  onDragOver,
  onDragEnd,
  onRemoveFile,
}) => {
  const previewUrl = useMemo(() => URL.createObjectURL(file), [file]);

  useEffect(() => {
    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  return (
    <S.ImagePreviewWrapper
      draggable
      onDragStart={() => onDragStart(idx)}
      onDragOver={(e) => onDragOver(e, idx)}
      onDragEnd={onDragEnd}
      $isDragging={draggedIdx === idx}
    >
      <S.ImagePreview src={previewUrl} alt="Preview Drop" />
      <div className="overlay">
        <S.GripIcon>
          <GripHorizontal size={14} />
        </S.GripIcon>
      </div>
      <S.RemoveButton
        type="button"
        onClick={(e) => {
          e.preventDefault();
          onRemoveFile(idx);
        }}
      >
        <X size={10} />
      </S.RemoveButton>
    </S.ImagePreviewWrapper>
  );
};

const ProductImageUploader = ({
  files,
  draggedIdx,
  onFilesChange,
  onRemoveFile,
  onDragStart,
  onDragOver,
  onDragEnd,
  error,
}) => {
  return (
    <S.Container>
      <S.Label>Product Images</S.Label>
      <label>
        <S.FileLabel>
          <S.UploadIconWrapper>
            <Upload size={24} />
          </S.UploadIconWrapper>
          <span>Drag & drop images here or click to upload</span>
        </S.FileLabel>
        <S.HiddenInput
          type="file"
          accept="image/*"
          multiple
          onChange={onFilesChange}
        />
      </label>
      <S.HelperText>
        The first image will be used as the product thumbnail.
      </S.HelperText>

      {files && files.length > 0 && (
        <S.DndGrid>
          {files.map((file, idx) => (
            <FilePreviewItem
              key={`${file.name}-${idx}`}
              file={file}
              idx={idx}
              draggedIdx={draggedIdx}
              onDragStart={onDragStart}
              onDragOver={onDragOver}
              onDragEnd={onDragEnd}
              onRemoveFile={onRemoveFile}
            />
          ))}
        </S.DndGrid>
      )}
      {error && <S.ErrorText>{error.message}</S.ErrorText>}
    </S.Container>
  );
};

export default ProductImageUploader;
