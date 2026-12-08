import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import loginSplash from "@assets/login-splash.png";
import {
  ShoppingCart,
  Package,
  Truck,
  Tag,
  CreditCard,
  Store,
  Gift,
  Percent,
} from "lucide-react";

const float = keyframes`
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
  100% { transform: translateY(0px) rotate(0deg); }
`;

const S = {
  AuthContainer: styled.div`
    display: grid;
    min-height: 100vh;
    background: var(--bg);
    width: 100vw;
    grid-template-columns: 1fr;

    @media (min-width: 768px) {
      grid-template-columns: 7fr 3fr;
    }
  `,
  AuthSplash: styled.div`
    display: none;
    background-image: url(${loginSplash});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border-right: 1px solid var(--border);
    position: relative;
    overflow: hidden;

    @media (min-width: 768px) {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
  FloatingIconWrapper: styled.div`
    position: absolute;
    color: rgba(255, 255, 255, 0.7);
    animation: ${float} ${({ $duration }) => $duration || "6s"} ease-in-out
      infinite;
    animation-delay: ${({ $delay }) => $delay || "0s"};
    top: ${({ $top }) => $top};
    left: ${({ $left }) => $left};
    right: ${({ $right }) => $right};
    bottom: ${({ $bottom }) => $bottom};
    backdrop-filter: blur(12px);
    background: rgba(255, 255, 255, 0.05);
    padding: 16px;
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  `,
  AuthContent: styled.div`
    display: flex;
    flex-direction: column;
    position: relative;
    justify-content: center;
    align-items: center;
    padding: 32px;
    width: 100%;
    background: var(--surface);
    border-left: 1px solid var(--border);

    @media (min-width: 768px) {
      padding: 64px;
    }
  `,
};

const AuthLayout = ({ children }) => {
  return (
    <S.AuthContainer>
      <S.AuthSplash>
        <S.FloatingIconWrapper $top="15%" $left="15%" $duration="7s" $delay="0s">
          <ShoppingCart size={40} strokeWidth={1.5} />
        </S.FloatingIconWrapper>
        <S.FloatingIconWrapper $top="25%" $right="15%" $duration="8s" $delay="1s">
          <Package size={32} strokeWidth={1.5} />
        </S.FloatingIconWrapper>
        <S.FloatingIconWrapper $bottom="30%" $left="20%" $duration="6s" $delay="2s">
          <Truck size={48} strokeWidth={1.5} />
        </S.FloatingIconWrapper>
        <S.FloatingIconWrapper
          $bottom="15%"
          $right="25%"
          $duration="9s"
          $delay="0.5s"
        >
          <Tag size={36} strokeWidth={1.5} />
        </S.FloatingIconWrapper>
        <S.FloatingIconWrapper
          $top="45%"
          $left="40%"
          $duration="7.5s"
          $delay="1.5s"
        >
          <CreditCard size={42} strokeWidth={1.5} />
        </S.FloatingIconWrapper>
        <S.FloatingIconWrapper
          $top="60%"
          $right="35%"
          $duration="6.5s"
          $delay="0.8s"
        >
          <Store size={38} strokeWidth={1.5} />
        </S.FloatingIconWrapper>
        <S.FloatingIconWrapper
          $bottom="45%"
          $left="10%"
          $duration="8.5s"
          $delay="2.5s"
        >
          <Gift size={34} strokeWidth={1.5} />
        </S.FloatingIconWrapper>
        <S.FloatingIconWrapper
          $top="10%"
          $right="40%"
          $duration="7.2s"
          $delay="1.2s"
        >
          <Percent size={28} strokeWidth={1.5} />
        </S.FloatingIconWrapper>
      </S.AuthSplash>
      <S.AuthContent>{children}</S.AuthContent>
    </S.AuthContainer>
  );
};

export default AuthLayout;

