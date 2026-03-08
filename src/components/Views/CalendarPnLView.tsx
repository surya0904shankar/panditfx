import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Save } from 'lucide-react';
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
    StatValue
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
        setPnlInput(pnlData[dateStr] ? pnlData[dateStr].toString() : '');
        setIsDialogOpen(true);
    };

    const handleSavePnL = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedDate) {
            const amount = parseFloat(pnlInput);
            setPnlData(prev => {
                const newData = { ...prev };
                if (isNaN(amount) && pnlInput.trim() === '') {
                    delete newData[selectedDate];
                } else {
                    newData[selectedDate] = amount;
                }
                return newData;
            });
            setIsDialogOpen(false);
        }
    };

    const calculateMonthlyPnL = () => {
        let total = 0;
        let daysCount = 0;

        for (let i = 1; i <= daysInMonth; i++) {
            const dStr = formatDateStr(new Date(year, month, i));
            if (pnlData[dStr] !== undefined) {
                total += pnlData[dStr];
                daysCount++;
            }
        }
        return { total, daysCount };
    };

    const todayStr = formatDateStr(new Date());
    const stats = calculateMonthlyPnL();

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
                        <StatValue isPositive={stats.total >= 0}>
                            {stats.total >= 0 ? '+' : ''}${Math.abs(stats.total).toFixed(2)}
                        </StatValue>
                    </StatItem>
                    <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', height: '100%' }} />
                    <StatItem>
                        <StatLabel>Traded Days</StatLabel>
                        <StatValue>{stats.daysCount}</StatValue>
                    </StatItem>
                </StatsContainer>
            </CalendarHeader>

            <CalendarGrid>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <DayHeader key={day}>{day}</DayHeader>
                ))}
                {days.map((date, index) => {
                    if (!date) return <div key={`empty-${index}`} style={{ background: 'rgba(0,0,0,0.2)' }} />;

                    const dateStr = formatDateStr(date);
                    const pnl = pnlData[dateStr];
                    const isToday = dateStr === todayStr;

                    return (
                        <DayCell
                            key={index}
                            isToday={isToday}
                            onClick={() => handleDayClick(date)}
                        >
                            <DayNumber isToday={isToday}>{date.getDate()}</DayNumber>
                            {pnl !== undefined && (
                                <PnLAmount isProfit={pnl >= 0}>
                                    {pnl >= 0 ? '+' : ''}{pnl.toFixed(2)}
                                </PnLAmount>
                            )}
                        </DayCell>
                    );
                })}
            </CalendarGrid>

            {isDialogOpen && (
                <DialogOverlay onClick={() => setIsDialogOpen(false)}>
                    <Dialog onClick={e => e.stopPropagation()}>
                        <DialogTitle>PnL for {selectedDate}</DialogTitle>
                        <form onSubmit={handleSavePnL}>
                            <FormGroup>
                                <Label>Profit / Loss Amount ($)</Label>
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
                                    Save PnL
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
