import styled from "@emotion/styled";
import { Menu, Moon, Sun } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useThemeStore } from "@app/store/useThemeStore";
import { getPageTitle } from "@constants/routes";

const ToggleButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--text);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 8px;
  transition: background 0.15s;

  &:hover {
    background: var(--surface2);
  }
`;

const S = {
  TopbarContainer: styled.header`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 24px;
    height: 56px;
    border-bottom: 0.5px solid var(--border);
    background: var(--surface);
  `,
  TopbarLeft: styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
  `,
  ToggleButton,
  SidebarToggleButton: styled(ToggleButton)`
    @media (min-width: 992px) {
      display: none;
    }
  `,
  TopbarTitleBlock: styled.div`
    display: flex;
    flex-direction: column;
  `,
  TopbarTitle: styled.h1`
    font-size: 16px;
    font-weight: 600;
    margin: 0;
    color: var(--text);
  `,
  TopbarSubtitle: styled.span`
    font-size: 12px;
    color: var(--muted);
    margin-top: 2px;
  `,
  TopbarRight: styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
  `,
};

const Topbar = ({ toggleSidebar, subtitle, title: customTitle }) => {
  const { isDark, toggleTheme } = useThemeStore();
  const location = useLocation();

  const title = customTitle || getPageTitle(location.pathname);

  return (
    <S.TopbarContainer>
      <S.TopbarLeft>
        <S.SidebarToggleButton
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
        >
          <Menu size={20} />
        </S.SidebarToggleButton>
        <S.TopbarTitleBlock>
          <S.TopbarTitle>{title}</S.TopbarTitle>
          {subtitle && <S.TopbarSubtitle>{subtitle}</S.TopbarSubtitle>}
        </S.TopbarTitleBlock>
      </S.TopbarLeft>

      <S.TopbarRight>
        <S.ToggleButton onClick={toggleTheme} aria-label="Toggle Theme">
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </S.ToggleButton>
      </S.TopbarRight>
    </S.TopbarContainer>
  );
};

export default Topbar;
