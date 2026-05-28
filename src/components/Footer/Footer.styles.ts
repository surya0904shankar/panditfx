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