import { memo } from "react";
import styled from "@emotion/styled";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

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
  TooltipRevenue: styled.p`
    margin: 0;
    color: var(--accent);
  `,
  TooltipOrders: styled.p`
    margin: 0;
    color: var(--muted);
  `,
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const revenue = payload[0]?.value || 0;
    const orders = payload[1]?.value;

    return (
      <S.TooltipContainer>
        <S.TooltipTitle>{label}</S.TooltipTitle>
        <S.TooltipRevenue>
          Revenue: ₹{Number(revenue).toLocaleString("en-IN")}
        </S.TooltipRevenue>
        {orders !== undefined && (
          <S.TooltipOrders>
            Orders: {Number(orders).toLocaleString("en-IN")}
          </S.TooltipOrders>
        )}
      </S.TooltipContainer>
    );
  }
  return null;
};

export const RevenueChart = memo(({ data = [] }) => {
  const hasData = Boolean(data && data.length > 0);

  return (
    <S.Card>
      <S.CardTitle>Monthly Revenue</S.CardTitle>
      <S.ChartContainer>
        {!hasData ? (
          <S.EmptyState>No revenue data available.</S.EmptyState>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 0, left: -20, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--accent)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--accent)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="var(--border)"
                opacity={0.5}
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "var(--muted)" }}
                tickLine={false}
                axisLine={false}
                dy={10}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "var(--muted)" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `₹${val}`}
                dx={-10}
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{
                  stroke: "var(--border)",
                  strokeWidth: 1,
                  strokeDasharray: "4 4",
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="var(--accent)"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorRevenue)"
                activeDot={{
                  r: 6,
                  fill: "var(--surface)",
                  stroke: "var(--accent)",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </S.ChartContainer>
    </S.Card>
  );
});

RevenueChart.displayName = "RevenueChart";

export default RevenueChart;

