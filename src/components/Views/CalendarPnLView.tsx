import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Save, Target, TrendingUp } from 'lucide-react';
import { PnLData } from '@/types';
import {
    CalendarWrapper,
    CalendarHeader,
    MonthYearTitle,
    NavButton,
    CalendarGrid,
    DayHeader,
    DayCell,
    DayNumber,
    PnLAmount,
    StatsContainer,
    StatItem,
    StatLabel,
    StatValue,
    ConsistencyStats
} from './Calendar.styles';
import {
    DialogOverlay,
    Dialog,
    DialogTitle,
    FormGroup,
    Label,
    TextArea,
    DialogActions,
    Button
} from '../TradeDialog/TradeDialog.styles';

interface CalendarPnLViewProps {
    pnlData: PnLData;
    setPnlData: React.Dispatch<React.SetStateAction<PnLData>>;
}

const CalendarPnLView: React.FC<CalendarPnLViewProps> = ({ pnlData, setPnlData }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [pnlInput, setPnlInput] = useState('');

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const formatDateStr = (d: Date) => {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    };

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    const days: (Date | null)[] = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
        days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(new Date(year, month, i));
    }

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
    const goToToday = () => setCurrentDate(new Date());

    const handleDayClick = (date: Date | null) => {
        if (!date) return;
        const dateStr = formatDateStr(date);
        setSelectedDate(dateStr);
        const dayData = pnlData[dateStr];
        setPnlInput(dayData ? dayData.pnl.toString() : '');
        setIsDialogOpen(true);
    };

    const handleSavePnL = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedDate) {
            const pnlAmount = parseFloat(pnlInput);

            setPnlData(prev => {
                const newData = { ...prev };
                if (isNaN(pnlAmount) && pnlInput.trim() === '') {
                    delete newData[selectedDate];
                } else {
                    newData[selectedDate] = {
                        pnl: pnlAmount
                    };
                }
                return newData;
            });
            setIsDialogOpen(false);
        }
    };

    const calculateStats = () => {
        let totalMonthlyPnL = 0;
        let monthlyDaysCount = 0;

        for (let i = 1; i <= daysInMonth; i++) {
            const dStr = formatDateStr(new Date(year, month, i));
            const dayData = pnlData[dStr];
            if (dayData !== undefined) {
                totalMonthlyPnL += dayData.pnl;
                monthlyDaysCount++;
            }
        }

        const allDays = Object.values(pnlData);
        const totalProfit = allDays
            .filter(day => day.pnl > 0)
            .reduce((sum, day) => sum + day.pnl, 0);

        const pnls = allDays.map(day => day.pnl);
        const highestProfitDay = pnls.length > 0 ? Math.max(...pnls, 0) : 0;

        const consistency = totalProfit > 0 ? (highestProfitDay / totalProfit) * 100 : 0;
        const requiredProfit = highestProfitDay / 0.15;

        return {
            monthlyTotal: totalMonthlyPnL,
            monthlyDays: monthlyDaysCount,
            consistency,
            requiredProfit,
            highestProfitDay
        };
    };

    const todayStr = formatDateStr(new Date());
    const stats = calculateStats();

    return (
        <CalendarWrapper>
            <CalendarHeader>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <NavButton onClick={prevMonth}><ChevronLeft size={20} /></NavButton>
                    <MonthYearTitle>
                        {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </MonthYearTitle>
                    <NavButton onClick={nextMonth}><ChevronRight size={20} /></NavButton>
                    <NavButton onClick={goToToday} style={{ marginLeft: '8px', padding: '8px 16px', fontSize: '0.9rem', fontWeight: '600' }}>
                        Today
                    </NavButton>
                </div>

                <StatsContainer>
                    <StatItem>
                        <StatLabel>Total PnL</StatLabel>
                        <StatValue isPositive={stats.monthlyTotal >= 0}>
                            {stats.monthlyTotal >= 0 ? '+' : ''}${Math.abs(stats.monthlyTotal).toFixed(2)}
                        </StatValue>
                    </StatItem>
                    <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', height: '100%' }} />
                    <StatItem>
                        <StatLabel>Traded Days</StatLabel>
                        <StatValue>{stats.monthlyDays}</StatValue>
                    </StatItem>
                </StatsContainer>
            </CalendarHeader>

            <ConsistencyStats>
                <StatItem>
                    <StatLabel style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Target size={14} /> Consistency %
                    </StatLabel>
                    <StatValue style={{ fontSize: '1.4rem' }}>
                        {stats.consistency.toFixed(1)}%
                        <span style={{ fontSize: '0.8rem', color: stats.consistency <= 15 ? '#22C55E' : '#EF4444', marginLeft: '8px' }}>
                            {stats.consistency <= 15 ? '(Pass)' : '(Target: <15%)'}
                        </span>
                    </StatValue>
                </StatItem>
                <StatItem>
                    <StatLabel style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <TrendingUp size={14} /> Min. Profit for Withdrawal
                    </StatLabel>
                    <StatValue style={{ fontSize: '1.4rem' }}>
                        ${stats.requiredProfit.toFixed(2)}
                        <span style={{ fontSize: '0.8rem', color: '#A1A1AA', marginLeft: '8px', fontWeight: 'normal' }}>
                            Ref: ${stats.highestProfitDay.toFixed(0)} (Max Day)
                        </span>
                    </StatValue>
                </StatItem>
            </ConsistencyStats>

            <CalendarGrid>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <DayHeader key={day}>{day}</DayHeader>
                ))}
                {days.map((date, index) => {
                    if (!date) return <div key={`empty-${index}`} style={{ background: 'rgba(0,0,0,0.1)' }} />;

                    const dateStr = formatDateStr(date);
                    const dayData = pnlData[dateStr];
                    const isToday = dateStr === todayStr;

                    return (
                        <DayCell
                            key={index}
                            isToday={isToday}
                            onClick={() => handleDayClick(date)}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <DayNumber isToday={isToday}>{date.getDate()}</DayNumber>
                            </div>
                            {dayData !== undefined && (
                                <div>
                                    <PnLAmount isProfit={dayData.pnl >= 0}>
                                        {dayData.pnl >= 0 ? '+' : ''}{dayData.pnl.toFixed(2)}
                                    </PnLAmount>
                                </div>
                            )}
                        </DayCell>
                    );
                })}
            </CalendarGrid>

            {isDialogOpen && (
                <DialogOverlay onClick={() => setIsDialogOpen(false)}>
                    <Dialog onClick={e => e.stopPropagation()}>
                        <DialogTitle>Update Stats - {selectedDate}</DialogTitle>
                        <form onSubmit={handleSavePnL}>
                            <FormGroup>
                                <Label>Net Profit / Loss ($)</Label>
                                <TextArea
                                    as="input"
                                    type="number"
                                    step="0.01"
                                    placeholder="Enter amount (e.g. 100 or -50)"
                                    value={pnlInput}
                                    onChange={(e: any) => setPnlInput(e.target.value)}
                                    autoFocus
                                    style={{ minHeight: 'auto' }}
                                />
                            </FormGroup>
                            <DialogActions>
                                <Button type="button" className="secondary" onClick={() => setIsDialogOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" className="primary">
                                    <Save size={18} />
                                    Save Stats
                                </Button>
                            </DialogActions>
                        </form>
                    </Dialog>
                </DialogOverlay>
            )}
        </CalendarWrapper>
    );
};

export default CalendarPnLView;
