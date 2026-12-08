import { memo } from "react";
import styled from "@emotion/styled";
import { CheckCircle, Clock, XCircle } from "lucide-react";

const timeFormatter = new Intl.DateTimeFormat([], {
  hour: "2-digit",
  minute: "2-digit",
});

const getStatusIcon = (status) => {
  switch (status?.toLowerCase()) {
    case "confirmed":
    case "paid":
      return <CheckCircle />;
    case "created":
    case "pending":
      return <Clock />;
    case "cancelled":
    case "failed":
      return <XCircle />;
    default:
      return <CheckCircle />;
  }
};

const formatTime = (dateStr) => {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? "—" : timeFormatter.format(d);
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
    color: var(--text);
  `,
  ActivityList: styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
  `,
  ActivityItem: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    padding: 8px;
    margin: -8px;
    border-radius: 8px;
    transition:
      background 0.15s ease,
      transform 0.15s ease;

    &:hover {
      transform: translateX(2px);
      background: var(--surface2);
    }
  `,
  ActivityContent: styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
  `,
  ActivityIcon: styled.div`
    width: 28px;
    height: 28px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;

    ${({ $status }) => {
      switch ($status?.toLowerCase()) {
        case "confirmed":
        case "paid":
          return `
            background: var(--badge-green-bg);
            color: var(--badge-green-text);
          `;
        case "created":
        case "pending":
          return `
            background: var(--badge-amber-bg);
            color: var(--badge-amber-text);
          `;
        case "cancelled":
        case "failed":
          return `
            background: var(--badge-red-bg);
            color: var(--badge-red-text);
          `;
        default:
          return `
            background: var(--accent-light);
            color: var(--accent);
          `;
      }
    }}

    svg {
      width: 14px;
      height: 14px;
    }
  `,
  ActivityDetails: styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
  `,
  ActivityTitle: styled.span`
    font-size: 12px;
    font-weight: 500;
    color: var(--text);
    text-transform: capitalize;
  `,
  ActivityDesc: styled.span`
    font-size: 10px;
    color: var(--muted);
  `,
  ActivityTime: styled.span`
    font-size: 10px;
    color: var(--muted);
  `,
  EmptyStateText: styled.div`
    font-size: 12px;
    color: var(--muted);
    font-weight: 400;
    text-align: center;
    padding: 12px 0;
  `,
};

const RecentActivity = memo(({ activities }) => {
  return (
    <S.Card>
      <S.CardTitle>Recent Activity</S.CardTitle>
      <S.ActivityList>
        {activities?.map((activity) => (
          <S.ActivityItem key={activity._id}>
            <S.ActivityContent>
              <S.ActivityIcon $status={activity.orderStatus}>
                {getStatusIcon(activity.orderStatus)}
              </S.ActivityIcon>
              <S.ActivityDetails>
                <S.ActivityTitle>
                  Order {activity.orderStatus?.toLowerCase()}
                </S.ActivityTitle>
                <S.ActivityDesc>
                  ₹{Number(activity.subTotal || 0).toLocaleString("en-IN")}
                </S.ActivityDesc>
              </S.ActivityDetails>
            </S.ActivityContent>
            <S.ActivityTime>{formatTime(activity.createdAt)}</S.ActivityTime>
          </S.ActivityItem>
        ))}
        {(!activities || activities.length === 0) && (
          <S.EmptyStateText>No recent activity recorded.</S.EmptyStateText>
        )}
      </S.ActivityList>
    </S.Card>
  );
});

RecentActivity.displayName = "RecentActivity";

export default RecentActivity;
