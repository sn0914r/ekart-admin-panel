import { useState } from "react";
import styled from "@emotion/styled";
import { Sidebar, Topbar } from "@shared/components";

const S = {
  LayoutShell: styled.div`
    display: flex;
    height: 100vh;
    overflow: hidden;
    background: var(--bg);
    color: var(--text);
    font-family: "Geist", "Inter", sans-serif;
  `,
  MainContent: styled.div`
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
  `,
  PageContent: styled.main`
    flex: 1;
    padding: 24px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  `,
};

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <S.LayoutShell>
      <Sidebar isOpen={isSidebarOpen} />
      <S.MainContent>
        <Topbar toggleSidebar={toggleSidebar} />
        <S.PageContent>{children}</S.PageContent>
      </S.MainContent>
    </S.LayoutShell>
  );
};

export default MainLayout;

