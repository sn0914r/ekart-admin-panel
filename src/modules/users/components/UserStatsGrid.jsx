import styled from "@emotion/styled";
import { ShoppingBag, CreditCard, ShoppingCart, Heart } from "lucide-react";

const S = {
  StatsGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 12px;
  `,
  StatCard: styled.div`
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 14px 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  `,
  StatIconWrapper: styled.div`
    width: 38px;
    height: 38px;
    border-radius: 8px;
    background: var(--surface2);
    color: var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  `,
  StatInfo: styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
  `,
  StatValue: styled.span`
    font-size: 17px;
    font-weight: 600;
    color: var(--text);
  `,
  StatLabel: styled.span`
    font-size: 11px;
    color: var(--muted);
  `,
};

export const UserStatsGrid = ({ stats = {} }) => {
  return (
    <S.StatsGrid>
      <S.StatCard>
        <S.StatIconWrapper>
          <ShoppingBag size={18} />
        </S.StatIconWrapper>
        <S.StatInfo>
          <S.StatValue>{stats.totalOrders ?? 0}</S.StatValue>
          <S.StatLabel>Total Orders</S.StatLabel>
        </S.StatInfo>
      </S.StatCard>

      <S.StatCard>
        <S.StatIconWrapper>
          <CreditCard size={18} />
        </S.StatIconWrapper>
        <S.StatInfo>
          <S.StatValue>
            ₹{(stats.totalSpent ?? 0).toLocaleString("en-IN")}
          </S.StatValue>
          <S.StatLabel>Total Spend</S.StatLabel>
        </S.StatInfo>
      </S.StatCard>

      <S.StatCard>
        <S.StatIconWrapper>
          <ShoppingCart size={18} />
        </S.StatIconWrapper>
        <S.StatInfo>
          <S.StatValue>{stats.cartItemsCount ?? 0}</S.StatValue>
          <S.StatLabel>Cart Items</S.StatLabel>
        </S.StatInfo>
      </S.StatCard>

      <S.StatCard>
        <S.StatIconWrapper>
          <Heart size={18} />
        </S.StatIconWrapper>
        <S.StatInfo>
          <S.StatValue>{stats.wishlistItemsCount ?? 0}</S.StatValue>
          <S.StatLabel>Wishlist Items</S.StatLabel>
        </S.StatInfo>
      </S.StatCard>
    </S.StatsGrid>
  );
};

export default UserStatsGrid;
