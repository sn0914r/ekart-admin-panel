import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft, Compass } from "lucide-react";

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
`;

const pulse = keyframes`
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.2);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 15px rgba(79, 70, 229, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(79, 70, 229, 0);
  }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const S = {
  NotFoundWrapper: styled.div`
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
    color: var(--accent);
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

    .icon {
      animation: ${spin} 20s linear infinite;
    }
  `,
  ErrorCode: styled.h1`
    font-size: 80px;
    font-weight: 700;
    line-height: 1;
    color: var(--text);
    margin: 0 0 8px 0;
    letter-spacing: -0.04em;
    background: linear-gradient(135deg, var(--text) 0%, var(--muted) 100%);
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

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <S.NotFoundWrapper>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <S.ContentBox>
              <S.AnimatedIconWrapper>
                <div className="pulse-ring" />
                <Compass size={38} className="icon" />
              </S.AnimatedIconWrapper>

              <S.ErrorCode>404</S.ErrorCode>
              <S.Title>Page not found</S.Title>
              <S.Description>
                Sorry, but we couldn't find the page you are looking for. It may
                have been moved, deleted, or you might have mistyped the URL.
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
    </S.NotFoundWrapper>
  );
};

export default NotFoundPage;
