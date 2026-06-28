// components/DateBubbleHeader.tsx
import React from 'react';
import styled from 'styled-components';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

// --- Theme Constants (match your existing theme) ---
const theme = {
  colors: {
    surface: 'rgba(18, 18, 18, 0.6)',
    surfaceHighlight: 'rgba(30, 30, 30, 0.6)',
    text: {
      primary: '#FFFFFF',
      tertiary: '#52525B',
    },
    border: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'rgba(255, 255, 255, 0.15)',
  },
  radius: {
    lg: '16px',
  },
  blur: 'backdrop-filter: blur(12px);',
};

// --- Styled Components ---
const DateCard = styled.div`
  position: relative;
  width: 96px;
  height: 90px;
  border-radius: ${theme.radius.lg};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${theme.colors.surface};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid ${theme.colors.border};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  transition: all 0.25s ease;
  cursor: default;
  flex-shrink: 0;

  &:hover {
    transform: translateY(-3px);
    border-color: ${theme.colors.borderHover};
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
    background: ${theme.colors.surfaceHighlight};
  }

  @media (max-width: 640px) {
    width: 80px;
    height: 76px;
  }
`;

const StatsRow = styled.div`
  position: absolute;
  top: 8px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 0 6px;
`;

const StatGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
`;

const StatIcon = styled.div<{ type: 'followed' | 'notfollowed' }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  color: ${({ type }) =>
    type === 'followed'
      ? 'rgba(34, 197, 94, 0.7)'
      : 'rgba(251, 191, 36, 0.7)'};

  svg {
    width: 14px;
    height: 14px;
    stroke-width: 1.8;
  }
`;

const StatCount = styled.span<{ type: 'followed' | 'notfollowed' }>`
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: ${({ type }) =>
    type === 'followed'
      ? 'rgba(34, 197, 94, 0.6)'
      : 'rgba(251, 191, 36, 0.6)'};
  line-height: 1;
`;

const DayNumber = styled.span`
  font-size: 2rem;
  font-weight: 700;
  color: ${theme.colors.text.primary};
  line-height: 1;
  letter-spacing: -0.02em;
  margin-top: 6px;

  @media (max-width: 640px) {
    font-size: 1.6rem;
  }
`;

const MonthLabel = styled.span`
  font-size: 0.6rem;
  font-weight: 600;
  text-transform: uppercase;
  color: ${theme.colors.text.tertiary};
  letter-spacing: 0.08em;
  margin-top: 2px;
`;

// --- Props ---
export interface DateBubbleHeaderProps {
  day: number;
  month: string;          // e.g., "JUN"
  rulesFollowed: number;
  rulesNotFollowed: number;
}

// --- Component ---
export const DateBubbleHeaders: React.FC<DateBubbleHeaderProps> = ({
  day,
  month,
  rulesFollowed,
  rulesNotFollowed,
}) => {
  return (
    <DateCard>
      <StatsRow>
        <StatGroup>
          <StatIcon type="followed">
            <CheckCircle2 />
          </StatIcon>
          <StatCount type="followed">{rulesFollowed}</StatCount>
        </StatGroup>
        <StatGroup>
          <StatIcon type="notfollowed">
            <AlertTriangle />
          </StatIcon>
          <StatCount type="notfollowed">{rulesNotFollowed}</StatCount>
        </StatGroup>
      </StatsRow>
      <DayNumber>{day}</DayNumber>
      <MonthLabel>{month}</MonthLabel>
    </DateCard>
  );
};