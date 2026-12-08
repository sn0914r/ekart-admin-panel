import { useState, memo } from "react";
import styled from "@emotion/styled";
import { Edit2, Trash2, PackageOpen, ArrowUp, ArrowDown } from "lucide-react";
import { getCategoryBadgeColors } from "../products.constants";

// ============================================================================
// Styles
// ============================================================================
const S = {
  TableWrapper: styled.div`
    width: 100%;
    flex: 1;
    overflow-y: auto;
    overflow-x: auto;
    background: var(--surface);
    border: 0.5px solid var(--border);
    border-radius: 10px;

    ${({ $hasPagination }) =>
      $hasPagination &&
      `
      border-bottom: none;
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    `}

    &::-webkit-scrollbar {
      display: none;
      width: 0px;
      height: 0px;
    }
    -ms-overflow-style: none;
    scrollbar-width: none;
  `,
  DataTable: styled.table`
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
  `,
  Th: styled.th`
    text-align: ${({ $align }) => $align || "left"};
    width: ${({ $width }) => $width || "auto"};
    font-size: 11px;
    font-weight: 500;
    color: var(--muted);
    padding: 16px 8px;
    border-bottom: 0.5px solid var(--border);
    white-space: nowrap;
    position: sticky;
    top: 0;
    background: var(--surface);
    z-index: 10;
    user-select: none;

    &.sortable {
      cursor: pointer;
      transition: color 0.2s;

      &:hover {
        color: var(--text);
      }
    }

    .th-content {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .sort-icon-wrapper {
      display: inline-flex;
      align-items: center;
      opacity: 0;
      transition: opacity 0.2s ease;

      &.active {
        opacity: 1;
      }
    }

    &:hover .sort-icon-wrapper:not(.active) {
      opacity: 0.3;
    }

    &:first-of-type {
      padding-left: 24px;
    }

    &:last-of-type {
      padding-right: 24px;
    }
  `,
  Td: styled.td`
    padding: 12px 8px;
    border-bottom: 0.5px solid var(--border);
    color: var(--text);
    vertical-align: middle;
    text-align: ${({ $align }) => $align || "left"};

    tr:last-child & {
      border-bottom: none;
    }

    &:first-of-type {
      padding-left: 24px;
    }

    &:last-of-type {
      padding-right: 24px;
    }
  `,
  ProductCell: styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
  `,
  ProductImage: styled.img`
    width: 40px;
    height: 40px;
    border-radius: 8px;
    object-fit: cover;
    background: var(--surface2);
  `,
  PlaceholderImage: styled.div`
    width: 40px;
    height: 40px;
    background: var(--surface2);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  ProductTextContent: styled.div`
    display: flex;
    flex-direction: column;
  `,
  ProductName: styled.div`
    font-weight: 500;
    color: var(--text);
    font-size: 13px;
  `,
  CategoryBadge: styled.span`
    text-transform: capitalize;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.02em;
    padding: 3px 10px;
    border-radius: 9999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: ${({ $bg }) => $bg || "var(--surface2)"};
    color: ${({ $text }) => $text || "var(--muted)"};
    border: 1px solid ${({ $border }) => $border || "transparent"};
    white-space: nowrap;
  `,
  StockText: styled.span`
    color: ${({ $status }) => {
      if ($status === "critical") return "var(--badge-red-text)";
      if ($status === "low") return "var(--badge-amber-text)";
      return "inherit";
    }};
    font-weight: ${({ $status }) => ($status !== "normal" ? 600 : 400)};
  `,
  EmptyStateContainer: styled.div`
    text-align: center;
    padding: 60px 0;
    color: var(--muted);
  `,
  EmptyStateIcon: styled.div`
    opacity: 0.3;
    margin-bottom: 16px;
    display: flex;
    justify-content: center;
  `,
  ToggleWrapper: styled.label`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;

    input {
      display: none;
    }
  `,
  ToggleSwitch: styled.div`
    position: relative;
    width: 32px;
    height: 18px;
    background: ${({ $isOn }) => ($isOn ? "var(--accent)" : "var(--surface2)")};
    border: 1px solid
      ${({ $isOn }) => ($isOn ? "var(--accent)" : "var(--border)")};
    border-radius: 20px;
    transition: all 0.2s ease;

    &::after {
      content: "";
      position: absolute;
      top: 1px;
      left: ${({ $isOn }) => ($isOn ? "15px" : "1px")};
      width: 14px;
      height: 14px;
      background: ${({ $isOn }) => ($isOn ? "#fff" : "var(--muted)")};
      border-radius: 50%;
      transition: all 0.2s ease;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }
  `,
  ToggleText: styled.span`
    font-size: 11px;
    font-weight: 500;
    color: ${({ $isOn }) => ($isOn ? "var(--text)" : "var(--muted)")};
    width: 50px;
    display: inline-block;
  `,
  ActionGroup: styled.div`
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  `,
  ActionButton: styled.button`
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    background: var(--surface2);
    color: var(--text);

    &.edit {
      background: var(--accent-light);
      color: var(--accent);
    }

    &.delete {
      background: var(--badge-red-bg);
      color: var(--badge-red-text);
    }

    &:hover {
      opacity: 0.8;
      transform: translateY(-1px);
    }
  `,
};

// ============================================================================
// Internal Sub-Components
// ============================================================================

const TableEmptyState = () => (
  <S.TableWrapper>
    <S.EmptyStateContainer>
      <S.EmptyStateIcon>
        <PackageOpen size={48} />
      </S.EmptyStateIcon>
      <p>No products found in the catalog.</p>
    </S.EmptyStateContainer>
  </S.TableWrapper>
);

const SortHeader = ({ field, sorts = [], label, width, onSort }) => {
  const isAsc = sorts.includes(field);
  const isDesc = sorts.includes(`-${field}`);
  const isActive = isAsc || isDesc;

  return (
    <S.Th
      className="sortable"
      onClick={(e) => onSort && onSort(field, e.shiftKey)}
      title="Click to sort, Shift-Click for multi-sort"
      $width={width}
    >
      <div className="th-content">
        <span>{label}</span>
        <span className={`sort-icon-wrapper ${isActive ? "active" : ""}`}>
          {isDesc ? <ArrowDown size={12} /> : <ArrowUp size={12} />}
        </span>
      </div>
    </S.Th>
  );
};

const TableHeader = ({ sorts, onSort }) => (
  <thead>
    <tr>
      <SortHeader
        field="name"
        sorts={sorts}
        onSort={onSort}
        label="Product Name"
      />
      <SortHeader
        field="category"
        sorts={sorts}
        onSort={onSort}
        label="Category"
      />
      <SortHeader field="price" sorts={sorts} onSort={onSort} label="Price" />
      <SortHeader field="stock" sorts={sorts} onSort={onSort} label="Stock" />
      <S.Th>Status</S.Th>
      <S.Th $align="right">Action</S.Th>
    </tr>
  </thead>
);

const ProductImageThumbnail = ({ src, alt }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <S.PlaceholderImage>
        <PackageOpen size={20} color="var(--muted)" />
      </S.PlaceholderImage>
    );
  }

  return (
    <S.ProductImage src={src} alt={alt} onError={() => setHasError(true)} />
  );
};

const ProductTableRow = memo(
  ({ product, onEdit, onDelete, onToggleStatus }) => {
    let stockStatus = "normal";
    if (product.stock === 0) stockStatus = "critical";
    else if (product.stock <= 10) stockStatus = "low";

    const categoryColor = getCategoryBadgeColors(product.category);
    const thumbnailSrc =
      product.images && product.images.length > 0
        ? product.images[0]
        : product.imageUrl;

    return (
      <tr>
        <S.Td>
          <S.ProductCell>
            <ProductImageThumbnail src={thumbnailSrc} alt={product.name} />
            <S.ProductTextContent>
              <S.ProductName>{product.name}</S.ProductName>
            </S.ProductTextContent>
          </S.ProductCell>
        </S.Td>
        <S.Td>
          {product.category ? (
            <S.CategoryBadge
              $bg={categoryColor.bg}
              $text={categoryColor.text}
              $border={categoryColor.border}
            >
              {product.category}
            </S.CategoryBadge>
          ) : (
            <S.CategoryBadge>Unknown</S.CategoryBadge>
          )}
        </S.Td>
        <S.Td>₹{Number(product.price || 0).toLocaleString("en-IN")}</S.Td>
        <S.Td>
          <S.StockText $status={stockStatus}>{product.stock}</S.StockText>
        </S.Td>
        <S.Td>
          <S.ToggleWrapper>
            <input
              type="checkbox"
              checked={product.isActive}
              onChange={() => onToggleStatus && onToggleStatus(product)}
            />
            <S.ToggleSwitch $isOn={product.isActive} />
            <S.ToggleText $isOn={product.isActive}>
              {product.isActive ? "Active" : "Inactive"}
            </S.ToggleText>
          </S.ToggleWrapper>
        </S.Td>
        <S.Td $align="right">
          <S.ActionGroup>
            <S.ActionButton
              className="edit"
              title="Edit"
              onClick={(e) => {
                e.stopPropagation();
                onEdit && onEdit(product);
              }}
            >
              <Edit2 size={14} />
            </S.ActionButton>
            <S.ActionButton
              className="delete"
              title="Delete"
              onClick={(e) => {
                e.stopPropagation();
                onDelete && onDelete(product);
              }}
            >
              <Trash2 size={14} />
            </S.ActionButton>
          </S.ActionGroup>
        </S.Td>
      </tr>
    );
  },
);

ProductTableRow.displayName = "ProductTableRow";

// ============================================================================
// Main Table Component
// ============================================================================

const ProductTable = ({
  products,
  onEdit,
  onDelete,
  onToggleStatus,
  hasPagination,
  sorts = [],
  onSort,
}) => {
  if (!products || products.length === 0) {
    return <TableEmptyState />;
  }

  return (
    <S.TableWrapper $hasPagination={hasPagination}>
      <S.DataTable>
        <TableHeader sorts={sorts} onSort={onSort} />
        <tbody>
          {products.map((product) => (
            <ProductTableRow
              key={product._id}
              product={product}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </tbody>
      </S.DataTable>
    </S.TableWrapper>
  );
};

export default ProductTable;
