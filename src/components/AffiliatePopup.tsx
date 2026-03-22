'use client';

import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { X, Heart, MessageCircle, Star, ArrowRight, TrendingUp, Instagram, LineChart, Briefcase } from 'lucide-react';

const fadeIn = keyframes`
  from { opacity: 0; backdrop-filter: blur(0); }
  to { opacity: 1; backdrop-filter: blur(20px); }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(40px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

const Overlay = styled.div<{ $isVisible: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.2);
  z-index: 9999;
  display: ${props => props.$isVisible ? 'flex' : 'none'};
  align-items: center;
  justify-content: center;
  animation: ${fadeIn} 0.5s ease;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  pointer-events: auto;
  padding: 24px;

  @media (max-width: 768px) {
    padding: 16px;
    align-items: flex-start;
  }
`;

const Container = styled.div`
  width: 100%;
  max-width: 440px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(40px) saturate(200%);
  -webkit-backdrop-filter: blur(40px) saturate(200%);
  border-radius: 40px;
  padding: 40px;
  position: relative;
  box-shadow: 
    0 30px 60px -12px rgba(0, 0, 0, 0.15),
    0 18px 36px -18px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.6);
  animation: ${slideUp} 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  text-align: center;

  @media (max-width: 768px) {
    padding: 24px 20px;
    margin-top: 8px;
    border-radius: 32px;
  }
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 24px;
  right: 24px;
  background: rgba(0, 0, 0, 0.04);
  border: none;
  border-radius: 100px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #666;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.08);
    color: #000;
    transform: rotate(90deg);
  }

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
  }
`;

const IconGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: -12px;
  margin-bottom: 24px;
  
  .icon-circle {
    width: 64px;
    height: 64px;
    border-radius: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
    box-shadow: 0 10px 20px rgba(0,0,0,0.05);
    border: 4px solid #fff;
    margin-right: -16px;
    position: relative;
    
    &:nth-child(1) { z-index: 3; color: #ff4d94; }
    &:nth-child(2) { z-index: 2; color: #6366f1; }
    &:nth-child(3) { z-index: 1; color: #f59e0b; }
  }
`;

const Title = styled.h2`
  font-size: 1.8rem;
  font-weight: 800;
  color: #1d1d1f;
  margin: 0 0 12px 0;
  letter-spacing: -0.03em;
`;

const Text = styled.p`
  font-size: 1.05rem;
  color: #48484a;
  line-height: 1.6;
  margin: 0 0 32px 0;
  font-weight: 500;
`;

const LinkList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const StyledLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  border-radius: 20px;
  color: #fff;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 700;
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.25);

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    animation: ${shimmer} 2.5s infinite;
  }

  &:hover {
    transform: scale(1.02) translateY(-2px);
    box-shadow: 0 12px 28px rgba(99, 102, 241, 0.35);
    filter: brightness(1.1);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const AppleIcon = ({ size = 22, color = "#000" }) => (
  <svg width={size} height={size} viewBox="0 0 384 512" fill={color} xmlns="http://www.w3.org/2000/svg">
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);

const PlayStoreIcon = ({ size = 22, color = "#00C853" }) => (
  <svg width={size} height={size} viewBox="0 0 512 512" fill={color} xmlns="http://www.w3.org/2000/svg">
    <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
  </svg>
);

const TelegramIcon = ({ size = 24, fill = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 496 512" fill={fill} xmlns="http://www.w3.org/2000/svg">
    <path d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm121.8 169.9l-40.7 191.8c-3 13.6-11.1 16.9-22.4 10.5l-62-45.7-29.9 28.8c-3.3 3.3-6.1 6.1-12.5 6.1l4.4-63.1 114.9-103.8c5-4.4-1.1-6.9-7.7-2.5l-142 89.4-61.2-19.1c-13.3-4.2-13.6-13.3 2.8-19.7l239.1-92.2c11.1-4 20.8 2.7 17.2 19.5z" />
  </svg>
);

const YoutubeIcon = ({ size = 24, fill = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 576 512" fill={fill} xmlns="http://www.w3.org/2000/svg">
    <path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z" />
  </svg>
);

const SocialIconsContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin: 10px 0 28px 0;
  flex-wrap: wrap;
`;

const SocialIconWrapper = styled.div`
  position: relative;
`;

const SocialIconButton = styled.a<{ $bgColor: string }>`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: ${props => props.$bgColor};
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
  border: ${props => props.$bgColor === '#fff' ? '1px solid #eaeaea' : 'none'};

  &:hover {
    transform: translateY(-4px) scale(1.05);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
    filter: brightness(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const ComingSoonBadge = styled.div`
  position: absolute;
  top: -6px;
  right: -10px;
  font-size: 0.6rem;
  font-weight: 800;
  color: #fff;
  background: #6366f1;
  padding: 3px 6px;
  border-radius: 8px;
  letter-spacing: 0.5px;
  pointer-events: none;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
`;

export default function AffiliatePopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShownOnce, setHasShownOnce] = useState(false);

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
      setHasShownOnce(true);
    }, 500);

    const interval = setInterval(() => {
      setIsVisible(true);
    }, 180000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!hasShownOnce && !isVisible) return null;

  return (
    <Overlay $isVisible={isVisible}>
      <Container>
        <CloseBtn onClick={handleClose}>
          <X size={20} />
        </CloseBtn>

        <IconGroup>
          <div className="icon-circle"><Heart size={28} fill="currentColor" /></div>
          <div className="icon-circle"><MessageCircle size={28} fill="currentColor" /></div>
          <div className="icon-circle"><Star size={28} fill="currentColor" /></div>
        </IconGroup>

        <Title>Support Our Mission</Title>
        <Text>
          This website is freely built for the community. By joining here, you help us keep it running and add even more amazing features for you.
        </Text>

        <SocialIconsContainer>
          <SocialIconWrapper>
            <SocialIconButton href="https://t.me/panditfx7" target="_blank" $bgColor="#0088cc" title="Telegram">
              <TelegramIcon size={24} fill="currentColor" />
            </SocialIconButton>
          </SocialIconWrapper>

          <SocialIconWrapper>
            <SocialIconButton href="https://instagram.com/panditfx7" target="_blank" $bgColor="linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)" title="Instagram">
              <Instagram size={24} />
            </SocialIconButton>
          </SocialIconWrapper>

          <SocialIconWrapper>
            <SocialIconButton href="https://www.youtube.com/@panditfx77" target="_blank" $bgColor="#ff0000" title="YouTube">
              <YoutubeIcon size={24} fill="currentColor" />
            </SocialIconButton>
          </SocialIconWrapper>

          <SocialIconWrapper>
            <SocialIconButton as="div" style={{ cursor: 'default' }} $bgColor="#111" title="Apple App Store">
              <AppleIcon size={24} color="#fff" />
            </SocialIconButton>
            <ComingSoonBadge>SOON</ComingSoonBadge>
          </SocialIconWrapper>

          <SocialIconWrapper>
            <SocialIconButton as="div" style={{ cursor: 'default' }} $bgColor="#fff" title="Google Play Store">
              <PlayStoreIcon size={24} color="#00C853" />
            </SocialIconButton>
            <ComingSoonBadge>SOON</ComingSoonBadge>
          </SocialIconWrapper>
        </SocialIconsContainer>

        <LinkList>
          <StyledLink href="https://broker-qx.pro/sign-up/?lid=526474" target="_blank" style={{ background: '#1d1d1f' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <TrendingUp size={24} />
              Join Quotex
            </div>
            <ArrowRight size={22} />
          </StyledLink>
          <StyledLink href="https://app.fundingpips.com/register?ref=05C7A03E" target="_blank" style={{ background: '#1e3a8a' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <LineChart size={24} />
              Join Funding Pips
            </div>
            <ArrowRight size={22} />
          </StyledLink>
          <StyledLink href="https://thefundedroom.com/?ref=SLL7W76H" target="_blank" style={{ background: '#047857' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Briefcase size={24} />
              The Funded Room
            </div>
            <ArrowRight size={22} />
          </StyledLink>
        </LinkList>
      </Container>
    </Overlay>
  );
}
