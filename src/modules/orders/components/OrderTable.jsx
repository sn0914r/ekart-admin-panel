import { memo } from "react";
import styled from "@emotion/styled";
import { PackageOpen, ArrowUp, ArrowDown, Eye } from "lucide-react";

const orderDateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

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
      width: 6px;
      height: 6px;
    }
    &::-webkit-scrollbar-thumb {
      background: var(--border);
      border-radius: 4px;
    }
  `,
  EmptyStateContainer: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80px 0;
    gap: 12px;

    svg {
      opacity: 0.6;
    }
  `,
  EmptyStateTextGroup: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  `,
  EmptyStateTitle: styled.span`
    font-size: 14px;
    font-weight: 500;
    color: var(--text);
  `,
  EmptyStateSubtitle: styled.span`
    font-size: 12px;
    color: var(--muted);
  `,
  DataTable: styled.table`
    width: 100%;
    min-width: 900px;
    border-collapse: collapse;
    font-size: 12px;
    table-layout: fixed;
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
  IdText: styled.span`
    font-family: monospace;
    font-weight: 600;
    color: var(--text);
    background: var(--surface2);
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 11px;
  `,
  DateText: styled.span`
    color: var(--muted);
    font-size: 11px;
  `,
  Badge: styled.span`
    font-size: 10px;
    font-weight: 500;
    padding: 4px 10px;
    border-radius: 20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    letter-spacing: 0.02em;

    &.payment.paid {
      background: var(--badge-green-bg);
      color: var(--badge-green-text);
    }
    &.payment.pending,
    &.payment.refund-pending {
      background: var(--badge-amber-bg);
      color: var(--badge-amber-text);
    }
    &.payment.refunded {
      background: var(--surface2);
      color: var(--text);
    }

    &.shipping.pending {
      background: var(--badge-amber-bg);
      color: var(--badge-amber-text);
    }
    &.shipping.packed {
      background: var(--surface2);
      color: var(--accent);
    }
    &.shipping.shipped {
      background: var(--accent-light);
      color: var(--accent);
    }
    &.shipping.delivered {
      background: var(--badge-green-bg);
      color: var(--badge-green-text);
    }
    &.shipping.cancelled {
      background: var(--badge-red-bg);
      color: var(--badge-red-text);
    }

    &.order.confirmed {
      background: var(--badge-green-bg);
      color: var(--badge-green-text);
    }
    &.order.created {
      background: var(--surface2);
      color: var(--text);
    }
    &.order.cancelled {
      background: var(--badge-red-bg);
      color: var(--badge-red-text);
    }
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

    &.view {
      background: var(--badge-green-bg);
      color: var(--badge-green-text);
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
      <PackageOpen size={48} strokeWidth={1.5} color="var(--muted)" />
      <S.EmptyStateTextGroup>
        <S.EmptyStateTitle>No orders found.</S.EmptyStateTitle>
        <S.EmptyStateSubtitle>
          Try adjusting your filters or search query.
        </S.EmptyStateSubtitle>
      </S.EmptyStateTextGroup>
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

const OrderRow = memo(({ order, onView }) => {
  const dateStr = order.createdAt
    ? orderDateFormatter.format(new Date(order.createdAt))
    : "—";

  return (
    <tr>
      <S.Td>
        <S.IdText>
          #{order.orderId || order._id?.slice(-6).toUpperCase() || "—"}
        </S.IdText>
      </S.Td>
      <S.Td>{order.email || "—"}</S.Td>
      <S.Td>₹{Number(order.subTotal || 0).toLocaleString("en-IN")}</S.Td>
      <S.Td>
        <S.Badge
          className={`payment ${order.paymentStatus?.toLowerCase().replace(/\s+/g, "-") || "pending"}`}
        >
          {order.paymentStatus || "PENDING"}
        </S.Badge>
      </S.Td>
      <S.Td>
        <S.Badge
          className={`order ${order.orderStatus?.toLowerCase().replace(/\s+/g, "-") || "created"}`}
        >
          {order.orderStatus || "CREATED"}
        </S.Badge>
      </S.Td>
      <S.Td>
        <S.Badge
          className={`shipping ${order.shippingStatus?.toLowerCase().replace(/\s+/g, "-") || "pending"}`}
        >
          {order.shippingStatus || "PENDING"}
        </S.Badge>
      </S.Td>
      <S.Td>
        <S.DateText>{dateStr}</S.DateText>
      </S.Td>
      <S.Td $align="right">
        <S.ActionGroup>
          <S.ActionButton
            className="view"
            title="View Order"
            onClick={(e) => {
              e.stopPropagation();
              onView?.(order);
            }}
          >
            <Eye size={14} />
          </S.ActionButton>
        </S.ActionGroup>
      </S.Td>
    </tr>
  );
});

OrderRow.displayName = "OrderRow";

// ============================================================================
// Main Table Component
// ============================================================================

const OrderTable = ({ orders, onView, sorts = [], onSort, hasPagination }) => {
  if (!orders || orders.length === 0) {
    return <TableEmptyState />;
  }

  return (
    <S.TableWrapper $hasPagination={hasPagination}>
      <S.DataTable>
        <thead>
          <tr>
            <SortHeader
              field="orderId"
              sorts={sorts}
              onSort={onSort}
              label="Order ID"
              width="12%"
            />
            <SortHeader
              field="email"
              sorts={sorts}
              onSort={onSort}
              label="User Email"
              width="22%"
            />
            <SortHeader
              field="subTotal"
              sorts={sorts}
              onSort={onSort}
              label="Amount"
              width="10%"
            />
            <SortHeader
              field="paymentStatus"
              sorts={sorts}
              onSort={onSort}
              label="Payment"
              width="12%"
            />
            <SortHeader
              field="orderStatus"
              sorts={sorts}
              onSort={onSort}
              label="Order Status"
              width="14%"
            />
            <SortHeader
              field="shippingStatus"
              sorts={sorts}
              onSort={onSort}
              label="Shipping"
              width="12%"
            />
            <SortHeader
              field="createdAt"
              sorts={sorts}
              onSort={onSort}
              label="Date"
              width="12%"
            />
            <S.Th $align="right" $width="6%">
              Action
            </S.Th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <OrderRow
              key={order.orderId || order._id}
              order={order}
              onView={onView}
            />
          ))}
        </tbody>
      </S.DataTable>
    </S.TableWrapper>
  );
};

export default OrderTable;
