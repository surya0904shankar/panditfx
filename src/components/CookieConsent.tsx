import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const BannerWrapper = styled.div<{ $isVisible: boolean }>`
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%) translateY(${props => props.$isVisible ? '0' : '150%'});
  width: 90%;
  max-width: 600px;
  background: white;
  color: black;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: 'Inter', sans-serif;

  @media (max-width: 640px) {
    bottom: 12px;
    padding: 16px;
  }
`;

const BannerHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const BannerTitle = styled.h4`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
`;

const BannerText = styled.p`
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: #444;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled.button`
  background: black;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  flex: 1;
  transition: all 0.2s;

  &:hover {
    background: #333;
  }
`;

const SecondaryButton = styled.button`
  background: transparent;
  color: black;
  border: 1px solid #ddd;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  flex: 1;
  transition: all 0.2s;

  &:hover {
    background: #f5f5f5;
  }
`;

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <BannerWrapper $isVisible={isVisible}>
      <BannerHeader>
        <BannerTitle>We value your privacy</BannerTitle>
        <BannerText>
          We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
        </BannerText>
      </BannerHeader>
      <ButtonRow>
        <PrimaryButton onClick={handleAccept}>Accept All</PrimaryButton>
        <SecondaryButton onClick={handleDecline}>Reject All</SecondaryButton>
        <SecondaryButton onClick={handleDecline}>Customize</SecondaryButton>
      </ButtonRow>
    </BannerWrapper>
  );
};

export default CookieConsent;
