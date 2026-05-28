import styled from 'styled-components';

export const FooterContainer = styled.footer`
  && {
    position: relative;
    z-index: 0;
  }

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

export const FooterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  max-width: 500px;
`;

export const FooterText = styled.p`
  margin: 0;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.58);

  @media (max-width: 768px) {
    font-size: 0.72rem;
    letter-spacing: 0.1em;
  }
`;

export const FooterQuote = styled.p`
  margin: 0;
  font-size: 0.9rem;
  font-style: italic;
  text-align: center;
  color: rgba(255, 255, 255, 0.78);

  @media (max-width: 768px) {
    font-size: 0.82rem;
  }
`;

export const SocialLinks = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
  align-items: center;
`;

export const SocialIconLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.9);
  transition: transform 120ms ease, background 120ms ease, color 120ms ease;

  &:hover {
    transform: translateY(-2px);
    background: rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 1);
  }

  svg {
    display: block;
  }
`;