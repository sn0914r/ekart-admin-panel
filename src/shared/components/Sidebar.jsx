import styled from "@emotion/styled";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "@app/store/authStore";
import { useLogoutMutation } from "@modules/auth/auth.query";
import {
  BarChart2,
  ShoppingCart,
  Package,
  Users,
  LogOut,
  LogIn,
  PieChart,
  CircleUser,
} from "lucide-react";

const S = {
  SidebarContainer: styled.aside`
    background: var(--surface);
    border-right: 0.5px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 0;
    overflow: hidden;
    transition: width 0.3s ease;
    width: ${({ $isOpen }) => ($isOpen ? "240px" : "0px")};
    white-space: nowrap;
  `,
  SidebarProfileBlock: styled.div`
    padding: 32px 24px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
  `,
  ProfileIconWrapper: styled.div`
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--surface2);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--muted);

    svg {
      width: 36px;
      height: 36px;
      stroke-width: 1.5;
    }
  `,
  ProfileInfo: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  `,
  ProfileName: styled.div`
    font-size: 15px;
    font-weight: 600;
    color: var(--text);
  `,
  ProfileEmail: styled.div`
    font-size: 11px;
    font-weight: 400;
    color: var(--muted);
    margin-top: -4px;
    margin-bottom: 4px;
  `,
  ProfileRole: styled.div`
    font-size: 11px;
    font-weight: 600;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    background: var(--accent-light);
    padding: 4px 10px;
    border-radius: 12px;
  `,
  NavList: styled.nav`
    padding: 10px;
    display: flex;
    flex-direction: column;
    flex: 1;
    overflow-y: auto;
  `,
  NavSectionLabel: styled.div`
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 0.08em;
    font-weight: 500;
    padding: 8px 10px 4px;
  `,
  StyledNavLink: styled(NavLink)`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 8px;
    font-size: 13px;
    color: var(--muted);
    cursor: pointer;
    margin-bottom: 2px;
    transition:
      background 0.15s,
      color 0.15s;
    text-decoration: none;

    &:hover {
      background: var(--surface2);
      color: var(--text);
    }

    &.active {
      background: var(--accent-light);
      color: var(--accent);
      font-weight: 500;
    }

    svg {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
      stroke: currentColor;
      fill: none;
      stroke-width: 1.8;
      stroke-linecap: round;
    }
  `,
  LogoutSection: styled.div`
    padding: 0 24px;
    margin-top: auto;
    margin-bottom: 24px;
  `,
  LogoutButton: styled.button`
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 12px;
    background: transparent;
    border: none;
    color: var(--badge-red-text);
    cursor: pointer;
    font-weight: 500;
    font-size: 13px;
    border-radius: 8px;
    transition: background 0.2s;
    font-family: inherit;

    &:hover {
      background: var(--badge-red-bg);
    }
  `,
  LoginButton: styled.button`
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 12px;
    background: transparent;
    border: none;
    color: var(--accent);
    cursor: pointer;
    font-weight: 500;
    font-size: 13px;
    border-radius: 8px;
    transition: background 0.2s;
    font-family: inherit;

    &:hover {
      background: var(--accent-light);
    }
  `,
};

const Sidebar = ({ isOpen }) => {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const { mutate: mutateLogout } = useLogoutMutation();

  return (
    <S.SidebarContainer $isOpen={isOpen}>
      <S.SidebarProfileBlock>
        <S.ProfileIconWrapper>
          <CircleUser />
        </S.ProfileIconWrapper>
        <S.ProfileInfo>
          <S.ProfileName>{user?.name || "Admin User"}</S.ProfileName>
          <S.ProfileEmail>{user?.email || "admin@ekart.com"}</S.ProfileEmail>
          <S.ProfileRole>
            {user?.role === "demo-admin" ? "Demo Admin" : "Admin"}
          </S.ProfileRole>
        </S.ProfileInfo>
      </S.SidebarProfileBlock>

      <S.NavList>
        <S.NavSectionLabel>MAIN</S.NavSectionLabel>
        <S.StyledNavLink to="/">
          <BarChart2 />
          <span>Dashboard</span>
        </S.StyledNavLink>
        <S.StyledNavLink to="/orders">
          <ShoppingCart />
          <span>Orders</span>
        </S.StyledNavLink>
        <S.StyledNavLink to="/products">
          <Package />
          <span>Products</span>
        </S.StyledNavLink>
        <S.StyledNavLink to="/users">
          <Users />
          <span>Users</span>
        </S.StyledNavLink>
        <S.StyledNavLink to="/analytics">
          <PieChart />
          <span>Analytics</span>
        </S.StyledNavLink>
      </S.NavList>

      <S.LogoutSection>
        {user ? (
          <S.LogoutButton onClick={() => mutateLogout()}>
            <LogOut size={20} />
            <span>Logout</span>
          </S.LogoutButton>
        ) : (
          <S.LoginButton onClick={() => navigate("/auth/login")}>
            <LogIn size={20} />
            <span>Login</span>
          </S.LoginButton>
        )}
      </S.LogoutSection>
    </S.SidebarContainer>
  );
};

export default Sidebar;
