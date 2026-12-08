import { memo } from "react";
import styled from "@emotion/styled";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? "—" : dateFormatter.format(d);
  } catch {
    return "—";
  }
};

const S = {
  Card: styled.div`
    background: var(--surface);
    border: 0.5px solid var(--border);
    border-radius: 10px;
    padding: 16px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  `,
  CardTitle: styled.div`
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--text);
  `,
  TableWrapper: styled.div`
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  `,
  Table: styled.table`
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-size: 12px;

    th {
      text-align: left;
      font-size: 11px;
      font-weight: 400;
      color: var(--muted);
      padding: 8px 12px;
      border-bottom: 0.5px solid var(--border);
      white-space: nowrap;
    }

    td {
      padding: 10px 12px;
      border-bottom: 0.5px solid var(--border);
      color: var(--text);
      vertical-align: middle;
      white-space: nowrap;
    }

    tr:last-child td {
      border-bottom: none;
    }
  `,
  Badge: styled.span`
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 500;
    text-transform: capitalize;

    &.confirmed,
    &.paid {
      background: var(--badge-green-bg);
      color: var(--badge-green-text);
    }

    &.created,
    &.pending {
      background: var(--badge-amber-bg);
      color: var(--badge-amber-text);
    }

    &.cancelled,
    &.failed {
      background: var(--badge-red-bg);
      color: var(--badge-red-text);
    }
  `,
  EmptyRow: styled.td`
    text-align: center;
    color: var(--muted);
    padding: 24px 12px;
  `,
};

const RecentOrders = memo(({ orders }) => {
  return (
    <S.Card>
      <S.CardTitle>Recent Orders</S.CardTitle>
      <S.TableWrapper>
        <S.Table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders?.map((order) => (
              <tr key={order._id}>
                <td>#{order._id ? order._id.slice(-6).toUpperCase() : "—"}</td>
                <td>{order.email || "—"}</td>
                <td>{formatDate(order.createdAt)}</td>
                <td>₹{Number(order.subTotal || 0).toLocaleString("en-IN")}</td>
                <td>
                  <S.Badge className={order.orderStatus?.toLowerCase()}>
                    {order.orderStatus || "—"}
                  </S.Badge>
                </td>
              </tr>
            ))}
            {(!orders || orders.length === 0) && (
              <tr>
                <S.EmptyRow colSpan="5">No recent orders found.</S.EmptyRow>
              </tr>
            )}
          </tbody>
        </S.Table>
      </S.TableWrapper>
    </S.Card>
  );
});

RecentOrders.displayName = "RecentOrders";

export default RecentOrders;
