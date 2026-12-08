import { memo } from "react";
import styled from "@emotion/styled";
import { TrendingUp, ShoppingBag, Banknote } from "lucide-react";

const S = {
  StatsGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-bottom: 16px;

    /* Target the 3rd card to span 2 columns on mobile */
    & > div:nth-of-type(3) {
      grid-column: span 2;
    }

    @media (min-width: 768px) {
      grid-template-columns: repeat(3, 1fr);

      /* Reset the 3rd card to span 1 column on desktop */
      & > div:nth-of-type(3) {
        grid-column: span 1;
      }
    }
  `,
  StatCard: styled.div`
    background: var(--surface);
    border: 0.5px solid var(--border);
    border-radius: 10px;
    padding: 14px 16px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    }
  `,
  StatIcon: styled.div`
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 10px;

    ${({ $variant }) => {
      switch ($variant) {
        case "revenue":
          return `
            background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
            color: #4338ca;
            box-shadow: 0 4px 10px rgba(67, 56, 202, 0.15);
          `;
        case "orders":
          return `
            background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
            color: #15803d;
            box-shadow: 0 4px 10px rgba(21, 128, 61, 0.15);
          `;
        case "aov":
        default:
          return `
            background: linear-gradient(135deg, #fef9c3 0%, #fef08a 100%);
            color: #a16207;
            box-shadow: 0 4px 10px rgba(161, 98, 7, 0.15);
          `;
      }
    }}

    svg {
      width: 16px;
      height: 16px;
      stroke: currentColor;
      fill: none;
      stroke-width: 1.8;
    }
  `,
  StatNumber: styled.div`
    font-size: 20px;
    font-weight: 600;
    color: var(--text);
  `,
  StatLabel: styled.div`
    font-size: 11px;
    color: var(--muted);
    margin-top: 2px;
  `,
};

export const AnalyticsMetrics = memo(({ metrics }) => {
  return (
    <S.StatsGrid>
      <S.StatCard>
        <S.StatIcon $variant="revenue">
          <TrendingUp />
        </S.StatIcon>
        <S.StatNumber>
          ₹{(metrics?.totalRevenue || 0).toLocaleString("en-IN")}
        </S.StatNumber>
        <S.StatLabel>Total Revenue</S.StatLabel>
      </S.StatCard>

      <S.StatCard>
        <S.StatIcon $variant="orders">
          <ShoppingBag />
        </S.StatIcon>
        <S.StatNumber>
          {(metrics?.totalPaidOrders || 0).toLocaleString("en-IN")}
        </S.StatNumber>
        <S.StatLabel>Total Paid Orders</S.StatLabel>
      </S.StatCard>

      <S.StatCard>
        <S.StatIcon $variant="aov">
          <Banknote />
        </S.StatIcon>
        <S.StatNumber>
          ₹{Math.round(metrics?.averageOrderValue || 0).toLocaleString("en-IN")}
        </S.StatNumber>
        <S.StatLabel>Average Order Value</S.StatLabel>
      </S.StatCard>
    </S.StatsGrid>
  );
});

AnalyticsMetrics.displayName = "AnalyticsMetrics";

export default AnalyticsMetrics;

