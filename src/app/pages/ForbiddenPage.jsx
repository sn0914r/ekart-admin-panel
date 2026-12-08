import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, ArrowLeft, Home } from "lucide-react";

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
`;

const pulse = keyframes`
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.2);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 15px rgba(220, 38, 38, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(220, 38, 38, 0);
  }
`;

const S = {
  ForbiddenWrapper: styled.div`
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg);
    padding: 2rem 0;
  `,
  ContentBox: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    animation: ${float} 6s ease-in-out infinite;
  `,
  AnimatedIconWrapper: styled.div`
    position: relative;
    width: 72px;
    height: 72px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
    color: var(--badge-red-text);
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.05);

    .pulse-ring {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      border-radius: inherit;
      animation: ${pulse} 2s infinite;
    }
  `,
  ErrorCode: styled.h1`
    font-size: 80px;
    font-weight: 700;
    line-height: 1;
    color: var(--text);
    margin: 0 0 8px 0;
    letter-spacing: -0.04em;
    background: linear-gradient(
      135deg,
      var(--badge-red-text) 0%,
      var(--muted) 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  `,
  Title: styled.h2`
    font-size: 16px;
    font-weight: 600;
    color: var(--text);
    margin: 0 0 12px 0;
  `,
  Description: styled.p`
    font-size: 12px;
    color: var(--muted);
    max-width: 400px;
    margin: 0 0 32px 0;
    line-height: 1.6;
  `,
  ButtonGroup: styled.div`
    display: flex;
    gap: 12px;
    justify-content: center;
    flex-wrap: wrap;
  `,
  PrimaryButton: styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: var(--accent);
    color: #ffffff;
    border: none;
    font-size: 12px;
    font-weight: 500;
    padding: 7px 16px;
    border-radius: 8px;
    cursor: pointer;
    font-family: inherit;
    transition: all 0.2s ease;

    &:hover {
      opacity: 0.88;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.2);
    }
  `,
  SecondaryButton: styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: var(--surface2);
    color: var(--text);
    border: 0.5px solid var(--border);
    font-size: 12px;
    font-weight: 400;
    padding: 7px 14px;
    border-radius: 8px;
    cursor: pointer;
    font-family: inherit;
    transition: all 0.2s ease;

    &:hover {
      background: var(--border);
      transform: translateY(-1px);
    }
  `,
};

const ForbiddenPage = () => {
  const navigate = useNavigate();

  return (
    <S.ForbiddenWrapper>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <S.ContentBox>
              <S.AnimatedIconWrapper>
                <div className="pulse-ring" />
                <ShieldAlert size={38} className="icon" />
              </S.AnimatedIconWrapper>

              <S.ErrorCode>403</S.ErrorCode>
              <S.Title>Access Forbidden</S.Title>
              <S.Description>
                You do not have the required permissions to access this page.
                Please contact your administrator if you believe this is a
                mistake.
              </S.Description>

              <S.ButtonGroup>
                <S.SecondaryButton onClick={() => navigate(-1)}>
                  <ArrowLeft size={16} />
                  Go Back
                </S.SecondaryButton>
                <S.PrimaryButton onClick={() => navigate("/")}>
                  <Home size={16} />
                  Dashboard
                </S.PrimaryButton>
              </S.ButtonGroup>
            </S.ContentBox>
          </div>
        </div>
      </div>
    </S.ForbiddenWrapper>
  );
};

export default ForbiddenPage;
