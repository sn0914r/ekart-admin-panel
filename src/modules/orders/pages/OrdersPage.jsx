import styled from "@emotion/styled";
import { Pagination, Loader, ErrorState } from "@shared/components";
import { OrdersHeader, OrderTable, OrderDetailsModal } from "../components";
import { useOrderPageFlow } from "../hooks";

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
};

const LIMIT_OPTIONS = [10, 20, 30, 50];

const OrdersPage = () => {
  const {
    orders,
    pagination,
    isLoading,
    isError,
    error,
    refetch,
    activeOrderId,
    openOrderDetailsModal,
    closeOrderDetailsModal,
    searchTerm,
    setSearchTerm,
    filters,
    handleFilterChange,
    sorts,
    handleSort,
    page,
    setPage,
    limit,
    setLimit,
  } = useOrderPageFlow();

  return (
    <S.PageLayout>
      <S.MainContentWrapper>
        <OrdersHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        {isLoading ? (
          <Loader />
        ) : isError ? (
          <ErrorState
            title="Failed to load orders"
            message={error?.message}
            onRetry={refetch}
          />
        ) : (
          <>
            <OrderTable
              orders={orders}
              onView={openOrderDetailsModal}
              sorts={sorts}
              onSort={handleSort}
              hasPagination={!!pagination}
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

      {activeOrderId && (
        <OrderDetailsModal
          isOpen={!!activeOrderId}
          onClose={closeOrderDetailsModal}
          orderId={activeOrderId}
        />
      )}
    </S.PageLayout>
  );
};

export default OrdersPage;
