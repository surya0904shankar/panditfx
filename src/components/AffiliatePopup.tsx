'use client';

import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { X, Heart, MessageCircle, Star, ArrowRight, Send, Youtube, TrendingUp } from 'lucide-react';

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

        <LinkList>
          <StyledLink href="https://t.me/panditfx7" target="_blank" style={{ background: '#0088cc' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Send size={24} fill="currentColor" />
              Join Telegram
            </div>
            <ArrowRight size={22} />
          </StyledLink>
          <StyledLink href="https://www.youtube.com/@panditfx" target="_blank" style={{ background: '#ff0000' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Youtube size={24} fill="currentColor" />
              Watch on YouTube
            </div>
            <ArrowRight size={22} />
          </StyledLink>
          <StyledLink href="https://broker-qx.pro/sign-up/?lid=526474" target="_blank" style={{ background: '#1d1d1f' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <TrendingUp size={24} />
              Join Quotex
            </div>
            <ArrowRight size={22} />
          </StyledLink>
        </LinkList>
      </Container>
    </Overlay>
  );
}
