import styled from "@emotion/styled";
import { Plus } from "lucide-react";
import { ProductFormModal, ProductTable } from "../components";
import {
  ConfirmModal,
  Loader,
  ErrorState,
  Pagination,
} from "@shared/components";
import { useProductsPageFlow } from "../hooks";

const S = {
  PageLayout: styled.div`
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  `,
  MainContentWrapper: styled.div`
    max-width: 1400px;
    width: 100%;
    margin: 0 auto;
    background: var(--surface);
    border: 0.5px solid var(--border);
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);
    display: flex;
    flex-direction: column;
    flex: 1;
    overflow: hidden;
    box-sizing: border-box;
  `,
  TopArea: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 24px;
    flex-wrap: wrap;
    gap: 16px;
  `,
  TitleSection: styled.div`
    display: flex;
    flex-direction: column;
  `,
  PageTitle: styled.h1`
    font-size: 20px;
    font-weight: 600;
    color: var(--text);
    margin: 0 0 4px 0;
  `,
  PageSubtitle: styled.p`
    font-size: 13px;
    color: var(--muted);
    margin: 0;
  `,
  ControlsSection: styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  `,
  SearchInput: styled.input`
    background: var(--surface2);
    border: 1px solid var(--border);
    color: var(--text);
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 13px;
    width: 250px;
    outline: none;
    transition:
      border-color 0.2s,
      box-shadow 0.2s;

    &:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent-light);
    }

    &::placeholder {
      color: var(--muted);
    }
  `,
  FilterSelect: styled.select`
    background: var(--surface2);
    border: 1px solid var(--border);
    color: var(--text);
    padding: 8px 32px 8px 12px;
    border-radius: 6px;
    font-size: 13px;
    outline: none;
    appearance: none;
    cursor: pointer;
    transition:
      border-color 0.2s,
      box-shadow 0.2s;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2371717a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 8px center;

    &:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent-light);
    }
  `,
  AddButton: styled.button`
    display: flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 16px;
    border: none;
    border-radius: 8px;
    background: var(--accent);
    color: #fff;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      opacity: 0.88;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.2);
    }
  `,
};

const LIMIT_OPTIONS = [10, 20, 30, 50];

const ProductsPage = () => {
  const {
    products,
    pagination,
    isLoading,
    isError,
    error,
    refetch,
    isModalOpen,
    setIsModalOpen,
    editingProduct,
    productToDelete,
    setProductToDelete,
    handleToggleStatus,
    handleAdd,
    handleEdit,
    handleDeleteClick,
    handleConfirmDelete,
    isDeleting,
    page,
    setPage,
    limit,
    setLimit,
    searchTerm,
    setSearchTerm,
    filters,
    handleFilterChange,
    sorts,
    handleSort,
    productMeta,
  } = useProductsPageFlow();

  return (
    <S.PageLayout>
      <S.MainContentWrapper>
        <S.TopArea>
          <S.TitleSection>
            <S.PageTitle>Products</S.PageTitle>
            <S.PageSubtitle>
              Showing {products?.length || 0} of{" "}
              {pagination?.totalProducts || 0} products
            </S.PageSubtitle>
          </S.TitleSection>

          <S.ControlsSection>
            <S.SearchInput
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <S.FilterSelect
              value={filters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
            >
              <option value="">All Categories</option>
              {productMeta?.categories?.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </S.FilterSelect>

            <S.FilterSelect
              value={filters.status}
              onChange={(e) => handleFilterChange("status", e.target.value)}
            >
              <option value="">All Statuses</option>
              {productMeta?.productStatuses ? (
                productMeta.productStatuses.map((st) => (
                  <option key={st.value} value={st.value}>
                    {st.label}
                  </option>
                ))
              ) : (
                <>
                  <option value="ACTIVE">Active</option>
                  <option value="NOT_ACTIVE">Not Active</option>
                </>
              )}
            </S.FilterSelect>

            <S.FilterSelect
              value={filters.stockStatus}
              onChange={(e) =>
                handleFilterChange("stockStatus", e.target.value)
              }
            >
              <option value="">All Stock</option>
              {productMeta?.stockStatuses ? (
                productMeta.stockStatuses.map((st) => (
                  <option key={st.value} value={st.value}>
                    {st.label}
                  </option>
                ))
              ) : (
                <>
                  <option value="IN_STOCK">In Stock</option>
                  <option value="LOW_STOCK">Low Stock</option>
                  <option value="OUT_OF_STOCK">Out of Stock</option>
                </>
              )}
            </S.FilterSelect>

            <S.AddButton onClick={handleAdd}>
              <Plus size={16} /> Add Product
            </S.AddButton>
          </S.ControlsSection>
        </S.TopArea>

        {isLoading ? (
          <Loader />
        ) : isError ? (
          <ErrorState
            title="Failed to load products"
            message={error?.message}
            onRetry={refetch}
          />
        ) : (
          <>
            <ProductTable
              products={products}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              onToggleStatus={handleToggleStatus}
              hasPagination={!!pagination}
              sorts={sorts}
              onSort={handleSort}
            />
            {pagination && (
              <Pagination
                currentPage={page}
                totalPages={pagination.totalPages}
                onPageChange={setPage}
                limit={limit}
                onLimitChange={setLimit}
                limitOptions={LIMIT_OPTIONS}
              />
            )}
          </>
        )}
      </S.MainContentWrapper>

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={editingProduct}
      />

      <ConfirmModal
        isOpen={!!productToDelete}
        onClose={() => setProductToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${productToDelete?.name}"?`}
        subMessage="This item will be permanently removed from your catalog. This action cannot be undone."
        confirmText="Yes, Delete"
        isLoading={isDeleting}
        isDestructive={true}
      />
    </S.PageLayout>
  );
};

export default ProductsPage;
