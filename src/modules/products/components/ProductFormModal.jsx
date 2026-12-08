import { useEffect } from "react";
import styled from "@emotion/styled";
import { ShieldAlert } from "lucide-react";
import { Modal } from "@shared/components";
import { useProductForm } from "../hooks";
import { useGetProductMetaQuery } from "../products.query";
import ProductImageUploader from "./ProductImageUploader";

// ============================================================================
// Styles
// ============================================================================
const S = {
  FormWrapper: styled.form`
    display: flex;
    flex-direction: column;
    gap: 16px;
  `,
  FormRow: styled.div`
    display: flex;
    gap: 16px;

    @media (max-width: 600px) {
      flex-direction: column;
    }
  `,
  FormGroup: styled.div`
    display: flex;
    flex-direction: column;
    flex: ${({ $flex }) => $flex || 1};
  `,
  Label: styled.label`
    font-size: 11px;
    font-weight: 500;
    color: var(--muted);
    margin-bottom: ${({ $noMargin }) => ($noMargin ? "0" : "6px")};
    cursor: ${({ $cursor }) => $cursor || "default"};
  `,
  Input: styled.input`
    height: 38px;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0 12px;
    font-size: 13px;
    font-family: inherit;
    background: var(--surface);
    color: var(--text);
    outline: none;
    transition: border-color 0.2s;

    &:focus {
      border-color: var(--accent);
    }

    &::placeholder {
      color: var(--muted);
      opacity: 0.5;
    }
  `,
  Select: styled.select`
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    height: 38px;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0 32px 0 12px;
    font-size: 13px;
    font-family: inherit;
    background-color: var(--surface);
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 12px center;
    background-size: 14px;
    color: var(--text);
    outline: none;
    cursor: pointer;

    &:focus {
      border-color: var(--accent);
    }
  `,
  TextArea: styled.textarea`
    min-height: 80px;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 12px;
    font-size: 13px;
    font-family: inherit;
    background: var(--surface);
    color: var(--text);
    outline: none;
    resize: vertical;

    &:focus {
      border-color: var(--accent);
    }
  `,
  CheckboxGrid: styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 4px;

    label {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      cursor: pointer;
    }

    input[type="checkbox"] {
      position: absolute;
      opacity: 0;
      cursor: pointer;
      height: 0;
      width: 0;
    }

    .chip {
      padding: 6px 14px;
      font-size: 12px;
      font-weight: 500;
      border-radius: 8px;
      background: var(--surface2);
      color: var(--text);
      border: 1px solid var(--border);
      transition: all 0.2s ease;
      user-select: none;
    }

    input[type="checkbox"]:checked ~ .chip {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
      box-shadow: 0 2px 6px rgba(79, 70, 229, 0.2);
    }

    input[type="checkbox"]:focus-visible ~ .chip {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
  `,
  ErrorText: styled.span`
    color: var(--badge-red-text);
    font-size: 10px;
    margin-top: 4px;
  `,
  SubmitButton: styled.button`
    margin-top: 8px;
    background: var(--accent);
    color: #fff;
    border: none;
    height: 40px;
    border-radius: 8px;
    font-weight: 500;
    font-size: 13px;
    cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
    opacity: ${({ disabled }) => (disabled ? 0.7 : 1)};
    transition: all 0.2s ease;

    &:hover {
      opacity: ${({ disabled }) => (disabled ? 0.7 : 0.88)};
    }
  `,
  NotificationBox: styled.div`
    background: var(--badge-amber-bg);
    padding: 16px;
    border-radius: 8px;
    border: 1px solid var(--border);
  `,
  NotificationHeader: styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--badge-amber-text);
  `,
  NotificationTitle: styled.span`
    font-size: 12px;
    font-weight: 500;
  `,
  NotificationDescription: styled.span`
    display: block;
    font-size: 11px;
    color: var(--muted);
    margin-top: 4px;
  `,
  StatusCheckboxWrapper: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
    padding-bottom: 8px;
  `,
};

// ============================================================================
// Internal Sub-Components
// ============================================================================

const SizeSelector = ({ availableSizes, selectedSizes, onToggle }) => (
  <S.CheckboxGrid>
    {availableSizes.map((size) => (
      <label key={size}>
        <input
          type="checkbox"
          checked={selectedSizes.includes(size)}
          onChange={() => onToggle(size)}
        />
        <div className="chip">{size}</div>
      </label>
    ))}
  </S.CheckboxGrid>
);

const LockedNotification = () => (
  <S.NotificationBox>
    <S.NotificationHeader>
      <ShieldAlert size={16} />
      <S.NotificationTitle>Image Management Locked</S.NotificationTitle>
    </S.NotificationHeader>
    <S.NotificationDescription>
      Currently, images are not updatable for existing entries. Please generate
      a new product entity entirely if visual assets require remapping.
    </S.NotificationDescription>
  </S.NotificationBox>
);

const BasicInfoSection = ({ register, errors, categories }) => (
  <>
    <S.FormRow>
      <S.FormGroup $flex={2}>
        <S.Label>Product Name</S.Label>
        <S.Input
          type="text"
          {...register("name")}
          placeholder="E.g. Black Shirt"
        />
        {errors.name && <S.ErrorText>{errors.name.message}</S.ErrorText>}
      </S.FormGroup>
      <S.FormGroup $flex={1}>
        <S.Label>Category</S.Label>
        <S.Select {...register("category")}>
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </S.Select>
        {errors.category && (
          <S.ErrorText>{errors.category.message}</S.ErrorText>
        )}
      </S.FormGroup>
    </S.FormRow>

    <S.FormGroup>
      <S.Label>Product Description</S.Label>
      <S.TextArea
        {...register("description")}
        placeholder="Outline standard item specifics..."
      />
      {errors.description && (
        <S.ErrorText>{errors.description.message}</S.ErrorText>
      )}
    </S.FormGroup>
  </>
);

const PricingStockSection = ({ register, errors }) => (
  <S.FormRow>
    <S.FormGroup>
      <S.Label>Price (₹)</S.Label>
      <S.Input
        type="number"
        step="0.01"
        {...register("price", { valueAsNumber: true })}
        placeholder="129.00"
      />
      {errors.price && <S.ErrorText>{errors.price.message}</S.ErrorText>}
    </S.FormGroup>

    <S.FormGroup>
      <S.Label>Initial Stock</S.Label>
      <S.Input
        type="number"
        {...register("stock", { valueAsNumber: true })}
        placeholder="34"
      />
      {errors.stock && <S.ErrorText>{errors.stock.message}</S.ErrorText>}
    </S.FormGroup>
  </S.FormRow>
);

const AttributesSection = ({
  register,
  errors,
  availableSizes,
  selectedSizes,
  onToggleSize,
}) => (
  <S.FormRow>
    <S.FormGroup>
      <S.Label>Color</S.Label>
      <S.Input
        type="text"
        {...register("attributes.color")}
        placeholder="E.g. Midnight Blue"
      />
      {errors.attributes?.color && (
        <S.ErrorText>{errors.attributes.color.message}</S.ErrorText>
      )}
    </S.FormGroup>

    <S.FormGroup>
      <S.Label>Sizes</S.Label>
      <SizeSelector
        availableSizes={availableSizes}
        selectedSizes={selectedSizes}
        onToggle={onToggleSize}
      />
      {errors.attributes?.size && (
        <S.ErrorText>{errors.attributes.size.message}</S.ErrorText>
      )}
    </S.FormGroup>
  </S.FormRow>
);

const StatusToggleSection = ({ register }) => (
  <S.StatusCheckboxWrapper>
    <input type="checkbox" id="isActive" {...register("isActive")} />
    <S.Label htmlFor="isActive" $noMargin $cursor="pointer">
      Active (Product will be visible to customers)
    </S.Label>
  </S.StatusCheckboxWrapper>
);

// ============================================================================
// Main Modal Component
// ============================================================================

const ProductFormModal = ({ isOpen, onClose, initialData }) => {
  const { data: meta } = useGetProductMetaQuery();
  const categories = meta?.categories || [];

  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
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
  } = useProductForm(initialData, onClose);

  useEffect(() => {
    if (!isOpen) {
      setSelectedFiles([]);
    }
  }, [isOpen, setSelectedFiles]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Edit Product Settings" : "Add New Product"}
      maxWidth="650px"
    >
      <S.FormWrapper onSubmit={handleSubmit}>
        <BasicInfoSection
          register={register}
          errors={errors}
          categories={categories}
        />

        <PricingStockSection register={register} errors={errors} />

        <AttributesSection
          register={register}
          errors={errors}
          availableSizes={availableSizes}
          selectedSizes={selectedSizes}
          onToggleSize={handleSizeToggle}
        />

        {isEditing ? (
          <LockedNotification />
        ) : (
          <ProductImageUploader
            files={selectedFiles}
            draggedIdx={draggedIdx}
            onFilesChange={handleFilesChange}
            onRemoveFile={removeFile}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
            error={errors.files}
          />
        )}

        <StatusToggleSection register={register} />

        <S.SubmitButton type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Processing..."
            : isEditing
              ? "Update Product"
              : "Create Product"}
        </S.SubmitButton>
      </S.FormWrapper>
    </Modal>
  );
};

export default ProductFormModal;
