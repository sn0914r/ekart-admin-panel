import { memo } from "react";
import styled from "@emotion/styled";
import { Wallet, Package, Timer, BellRing } from "lucide-react";

const S = {
  StatsGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-bottom: 16px;

    @media (min-width: 1024px) {
      grid-template-columns: repeat(4, 1fr);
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
            background: var(--accent-light);
            color: var(--accent);
          `;
        case "orders":
          return `
            background: var(--badge-green-bg);
            color: var(--badge-green-text);
          `;
        case "pending":
          return `
            background: var(--badge-amber-bg);
            color: var(--badge-amber-text);
          `;
        case "alerts":
          return `
            background: var(--badge-red-bg);
            color: var(--badge-red-text);
          `;
        default:
          return `
            background: var(--surface2);
            color: var(--text);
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
    font-weight: 400;
  `,
};

const STATS_CONFIG = [
  {
    key: "totalRevenue",
    label: "Total Revenue",
    icon: Wallet,
    variant: "revenue",
    format: (val) => `₹${Number(val || 0).toLocaleString("en-IN")}`,
  },
  {
    key: "totalOrders",
    label: "Total Orders",
    icon: Package,
    variant: "orders",
    format: (val) => Number(val || 0).toLocaleString("en-IN"),
  },
  {
    key: "pendingOrders",
    label: "Pending Orders",
    icon: Timer,
    variant: "pending",
    format: (val) => Number(val || 0).toLocaleString("en-IN"),
  },
  {
    key: "lowStockCount",
    label: "Low Stock Alerts",
    icon: BellRing,
    variant: "alerts",
    format: (val) => Number(val || 0).toLocaleString("en-IN"),
  },
];

const DashboardStats = memo(({ stats }) => {
  return (
    <S.StatsGrid>
      {STATS_CONFIG.map(({ key, label, icon: Icon, variant, format }) => (
        <S.StatCard key={key}>
          <S.StatIcon $variant={variant}>
            <Icon />
          </S.StatIcon>
          <S.StatNumber>{format(stats?.[key])}</S.StatNumber>
          <S.StatLabel>{label}</S.StatLabel>
        </S.StatCard>
      ))}
    </S.StatsGrid>
  );
});

DashboardStats.displayName = "DashboardStats";

export default DashboardStats;
