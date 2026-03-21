import styled from 'styled-components';

const theme = {
  colors: {
    background: '#000000',
    surface: 'rgba(18, 18, 18, 0.6)',
    surfaceHighlight: 'rgba(30, 30, 30, 0.6)',
    primary: '#FFFFFF',
    secondary: '#A1A1AA',
    success: '#22C55E',
    danger: '#EF4444',
    text: {
      primary: '#FFFFFF',
      secondary: '#A1A1AA',
      tertiary: '#52525B',
    },
    border: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'rgba(255, 255, 255, 0.15)',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '16px',
    xl: '24px',
  },
  blur: 'backdrop-filter: blur(12px);',
};

export const CalendarWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  color: ${theme.colors.text.primary};
`;

export const CalendarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

export const MonthYearTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  min-width: 200px;
  text-align: center;
`;

export const NavButton = styled.button`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  color: ${theme.colors.text.primary};
  padding: 8px;
  border-radius: ${theme.radius.md};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  ${theme.blur}

  &:hover {
    background: ${theme.colors.surfaceHighlight};
    border-color: ${theme.colors.borderHover};
  }
`;

export const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  background: ${theme.colors.border};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.lg};
  overflow: hidden;
  ${theme.blur}
`;

export const DayHeader = styled.div`
  background: rgba(255, 255, 255, 0.03);
  padding: 12px;
  text-align: center;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${theme.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const DayCell = styled.div<{ $isToday?: boolean; $hasPnL?: boolean; $isProfit?: boolean }>`
  background: ${props => props.$isToday ? 'rgba(255, 255, 255, 0.08)' : 'rgba(18, 18, 18, 0.6)'};
  min-height: 100px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.2s ease;
  border: ${props => props.$isToday ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid transparent'};

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }

  @media (max-width: 768px) {
    min-height: 80px;
    padding: 8px;
  }
`;

export const DayNumber = styled.span<{ $isToday?: boolean }>`
  font-size: 1rem;
  font-weight: ${props => props.$isToday ? '700' : '500'};
  color: ${props => props.$isToday ? theme.colors.primary : theme.colors.text.secondary};
`;

export const PnLAmount = styled.div<{ $isProfit?: boolean }>`
  font-size: 0.9rem;
  font-weight: 700;
  text-align: right;
  color: ${props => props.$isProfit ? theme.colors.success : theme.colors.danger};
`;

export const StatsContainer = styled.div`
  display: flex;
  gap: 16px;
  background: ${theme.colors.surface};
  padding: 12px 20px;
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.border};
  ${theme.blur}
`;

export const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const StatLabel = styled.span`
  font-size: 0.75rem;
  color: ${theme.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const StatValue = styled.span<{ $isPositive?: boolean; $isWarning?: boolean }>`
  font-size: 1.1rem;
  font-weight: 700;
  color: ${props =>
    props.$isWarning ? theme.colors.danger :
      (props.$isPositive === undefined ? theme.colors.text.primary :
        (props.$isPositive ? theme.colors.success : theme.colors.danger))};
`;

export const ConsistencyStats = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  background: rgba(255, 255, 255, 0.03);
  padding: 16px;
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.border};
  width: 100%;
`;
