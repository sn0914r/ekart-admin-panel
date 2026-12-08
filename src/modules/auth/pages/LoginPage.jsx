import styled from "@emotion/styled";
import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@app/store/useThemeStore";
import { LoginForm } from "../components";

const S = {
  ThemeToggle: styled.button`
    position: absolute;
    top: 32px;
    right: 32px;
    background: transparent;
    border: 1px solid var(--border);
    color: var(--text);
    width: 40px;
    height: 40px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      background: var(--surface2);
    }
  `,
};

const LoginPage = () => {
  const { isDark, toggleTheme } = useThemeStore();

  return (
    <>
      <S.ThemeToggle onClick={toggleTheme} aria-label="Toggle theme">
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </S.ThemeToggle>

      <LoginForm />
    </>
  );
};

export default LoginPage;
