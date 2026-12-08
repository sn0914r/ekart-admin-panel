import styled from "@emotion/styled";
import { IdText } from "./UsersTable";

const S = {
  SectionContainer: styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
  `,
  SectionTitle: styled.h3`
    font-size: 14px;
    font-weight: 600;
    color: var(--text);
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
  `,
  SectionSubtitle: styled.span`
    font-size: 12px;
    color: var(--muted);
    font-weight: normal;
  `,
  OrdersTableWrapper: styled.div`
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow-x: auto;
    background: var(--surface);
  `,
  MiniTable: styled.table`
    width: 100%;
    border-collapse: collapse;
    font-size: 11px;
    min-width: 500px;
  `,
  MiniTh: styled.th`
    background: var(--surface2);
    color: var(--muted);
    font-weight: 500;
    padding: 8px 12px;
    text-align: left;
    border-bottom: 1px solid var(--border);
    white-space: nowrap;
  `,
  MiniTd: styled.td`
    padding: 10px 12px;
    border-bottom: 1px solid var(--border);
    color: var(--text);
    white-space: nowrap;
    ${({ $bold }) => $bold && "font-weight: 600;"}

    tr:last-child & {
      border-bottom: none;
    }
  `,
  EmptyOrders: styled.div`
    padding: 24px;
    text-align: center;
    color: var(--muted);
    font-size: 12px;
  `,
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

const formatDate = (dateString) => {
  if (!dateString) return "—";
  try {
    const d = new Date(dateString);
    return isNaN(d.getTime()) ? dateString : dateFormatter.format(d);
  } catch {
    return dateString;
  }
};

export const UserRecentOrders = ({ recentOrders = [] }) => {
  return (
    <S.SectionContainer>
      <S.SectionTitle>
        <span>Recent Orders</span>
        <S.SectionSubtitle>
          Latest {recentOrders.length} orders
        </S.SectionSubtitle>
      </S.SectionTitle>

      <S.OrdersTableWrapper>
        {recentOrders.length === 0 ? (
          <S.EmptyOrders>No orders recorded for this user.</S.EmptyOrders>
        ) : (
          <S.MiniTable>
            <thead>
              <tr>
                <S.MiniTh>Order ID</S.MiniTh>
                <S.MiniTh>Date</S.MiniTh>
                <S.MiniTh>Items</S.MiniTh>
                <S.MiniTh>Amount</S.MiniTh>
                <S.MiniTh>Order Status</S.MiniTh>
                <S.MiniTh>Payment</S.MiniTh>
                <S.MiniTh>Shipping</S.MiniTh>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((ord) => (
                <tr key={ord.id || ord.orderId}>
                  <S.MiniTd>
                    <IdText>{ord.orderId}</IdText>
                  </S.MiniTd>
                  <S.MiniTd>{formatDate(ord.createdAt)}</S.MiniTd>
                  <S.MiniTd>{ord.itemsCount ?? 1} item(s)</S.MiniTd>
                  <S.MiniTd $bold>
                    ₹{(ord.subTotal ?? 0).toLocaleString("en-IN")}
                  </S.MiniTd>
                  <S.MiniTd>{ord.orderStatus}</S.MiniTd>
                  <S.MiniTd>{ord.paymentStatus}</S.MiniTd>
                  <S.MiniTd>{ord.shippingStatus}</S.MiniTd>
                </tr>
              ))}
            </tbody>
          </S.MiniTable>
        )}
      </S.OrdersTableWrapper>
    </S.SectionContainer>
  );
};

export default UserRecentOrders;
