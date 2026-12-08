import { memo } from "react";
import styled from "@emotion/styled";

const S = {
  Card: styled.div`
    background: var(--surface);
    border: 0.5px solid var(--border);
    border-radius: 10px;
    padding: 16px;
    margin-bottom: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  `,
  CardTitle: styled.div`
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 14px;
    color: var(--text);
  `,
  ItemList: styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
  `,
  Item: styled.div`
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
  ItemContent: styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
  `,
  ItemImage: styled.img`
    width: 36px;
    height: 36px;
    border-radius: 6px;
    object-fit: cover;
    border: 0.5px solid var(--border);
    background: var(--bg);
  `,
  ItemImagePlaceholder: styled.div`
    width: 36px;
    height: 36px;
    border-radius: 6px;
    border: 0.5px solid var(--border);
    background: var(--surface2);
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  ItemDetails: styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
  `,
  ItemName: styled.span`
    font-size: 12px;
    font-weight: 500;
    color: var(--text);
    max-width: 150px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  `,
  ItemCategory: styled.span`
    font-size: 10px;
    color: var(--muted);
  `,
  Badge: styled.span`
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 500;

    &.critical {
      background: var(--badge-red-bg);
      color: var(--badge-red-text);
    }

    &.low {
      background: var(--badge-amber-bg);
      color: var(--badge-amber-text);
    }
  `,
  EmptyStateText: styled.div`
    font-size: 12px;
    color: var(--muted);
    font-weight: 400;
    text-align: center;
    padding: 12px 0;
  `,
};

const LowStockAlerts = memo(({ items }) => {
  return (
    <S.Card>
      <S.CardTitle>Low Stock Alerts</S.CardTitle>
      <S.ItemList>
        {items?.map((item) => (
          <S.Item key={item._id}>
            <S.ItemContent>
              {item.images && item.images.length > 0 ? (
                <S.ItemImage src={item.images[0]} alt={item.name} />
              ) : (
                <S.ItemImagePlaceholder />
              )}
              <S.ItemDetails>
                <S.ItemName>{item.name}</S.ItemName>
                <S.ItemCategory>{item.category}</S.ItemCategory>
              </S.ItemDetails>
            </S.ItemContent>
            <S.Badge className={item.stock < 5 ? "critical" : "low"}>
              {item.stock} left
            </S.Badge>
          </S.Item>
        ))}
        {(!items || items.length === 0) && (
          <S.EmptyStateText>Stock is looking good.</S.EmptyStateText>
        )}
      </S.ItemList>
    </S.Card>
  );
});

LowStockAlerts.displayName = "LowStockAlerts";

export default LowStockAlerts;
