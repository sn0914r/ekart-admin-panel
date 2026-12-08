import { memo } from "react";
import styled from "@emotion/styled";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = {
  CONFIRMED: "var(--badge-green-text)",
  PAID: "var(--badge-green-text)",
  CREATED: "var(--badge-amber-text)",
  PENDING: "var(--badge-amber-text)",
  CANCELLED: "var(--badge-red-text)",
  FAILED: "var(--badge-red-text)",
  UNKNOWN: "var(--muted)",
};

const S = {
  Card: styled.div`
    background: var(--surface);
    border: 0.5px solid var(--border);
    border-radius: 10px;
    padding: 16px;
    margin-bottom: 16px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
    height: 350px;
    display: flex;
    flex-direction: column;
  `,
  CardTitle: styled.div`
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 20px;
    color: var(--text);
  `,
  ChartContainer: styled.div`
    flex: 1;
    width: 100%;
    min-height: 0;

    * {
      outline: none !important;
    }

    .recharts-pie-sector,
    .recharts-sector {
      filter: drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.05));
    }
  `,
  EmptyState: styled.div`
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--muted);
    font-size: 12px;
  `,
  TooltipContainer: styled.div`
    background: var(--surface);
    border: 0.5px solid var(--border);
    padding: 10px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    font-size: 12px;
  `,
  TooltipTitle: styled.p`
    margin: 0 0 4px 0;
    font-weight: 600;
    color: var(--text);
  `,
  TooltipCount: styled.p`
    margin: 0;
    color: var(--muted);
  `,
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const item = payload[0];
    return (
      <S.TooltipContainer>
        <S.TooltipTitle>{item.name}</S.TooltipTitle>
        <S.TooltipCount>Count: {item.value}</S.TooltipCount>
      </S.TooltipContainer>
    );
  }
  return null;
};

export const OrderStatusChart = memo(({ data = [] }) => {
  const hasData = Boolean(data && data.length > 0);

  return (
    <S.Card>
      <S.CardTitle>Order Status Distribution</S.CardTitle>
      <S.ChartContainer>
        {!hasData ? (
          <S.EmptyState>No status data available.</S.EmptyState>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={6}
                cornerRadius={10}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[entry.name] || COLORS.UNKNOWN}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} cursor={false} />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: "11px", color: "var(--muted)" }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </S.ChartContainer>
    </S.Card>
  );
});

OrderStatusChart.displayName = "OrderStatusChart";

export default OrderStatusChart;

