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

    // 🔥 HFT STATES
    const [jsonInput, setJsonInput] = useState('');
    const [hftResult, setHftResult] = useState<any[]>([]);
    const [hftError, setHftError] = useState('');
    const [underOneMinPercentage, setUnderOneMinPercentage] = useState<number>(0);
    const [payoutEligible, setPayoutEligible] = useState<boolean>(true);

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
    for (let i = 0; i < firstDayOfMonth; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i));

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
                    newData[selectedDate] = { pnl: pnlAmount };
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

    // 🔥 HFT LOGIC WITH <1 MIN TRADE CHECKER
    const checkHFTRules = (orders: any[]) => {
        // Filter market orders and map to trade objects
        const trades = orders
            .filter(o => o.order_type === "market")
            .map(o => ({
                time: new Date(o.created_at).getTime(),
                timeStr: new Date(o.created_at).toLocaleString(),
                side: o.side.toLowerCase(),
                id: o.order_id,
                symbol: o.symbol || 'Unknown'
            }))
            .sort((a, b) => a.time - b.time);

        // Rule 1: Check for HFT pattern (3+ same side trades in 3 minutes)
        let hftViolations: any[] = [];
        const seen = new Set();

        for (let i = 0; i < trades.length; i++) {
            let windowTrades: any[] = [];

            for (let j = i; j < trades.length; j++) {
                let diff = trades[j].time - trades[i].time;
                if (diff <= 180000) windowTrades.push(trades[j]);
                else break;
            }

            ["buy", "sell"].forEach((side) => {
                const sameSide = windowTrades.filter(t => t.side === side);

                if (sameSide.length > 3) {
                    const key = side + sameSide[0].time + sameSide[sameSide.length - 1].time;

                    if (!seen.has(key)) {
                        seen.add(key);

                        hftViolations.push({
                            type: `${side.toUpperCase()} HFT Pattern`,
                            count: sameSide.length,
                            start: sameSide[0].timeStr,
                            end: sameSide[sameSide.length - 1].timeStr,
                            trades: sameSide
                        });
                    }
                }
            });
        }

        // Rule 2: Check for trades under 1 minute
        let underOneMinCount = 0;
        let totalTrades = trades.length;

        // Group trades by potential round trips (buy-sell pairs within 1 min)
        for (let i = 0; i < trades.length; i++) {
            for (let j = i + 1; j < trades.length; j++) {
                // If it's a buy then sell (or sell then buy) within 60 seconds
                if (trades[j].side !== trades[i].side) {
                    const timeDiff = trades[j].time - trades[i].time;
                    if (timeDiff <= 60000) { // 60 seconds in milliseconds
                        underOneMinCount += 2; // Count both trades
                        break; // Move to next i to avoid double counting
                    }
                }
            }
        }

        // Calculate percentage of trades under 1 minute
        const underOneMinPercentage = totalTrades > 0 
            ? (underOneMinCount / totalTrades) * 100 
            : 0;

        // Determine payout eligibility (reject if under 1 min trades >= 10%)
        const isPayoutEligible = underOneMinPercentage < 10;

        return {
            hftViolations,
            underOneMinPercentage,
            underOneMinCount,
            totalTrades,
            isPayoutEligible
        };
    };

    const handleCheckHFT = () => {
        try {
            setHftError('');
            const parsed = JSON.parse(jsonInput);
            const result = checkHFTRules(parsed);
            
            setHftResult(result.hftViolations);
            setUnderOneMinPercentage(result.underOneMinPercentage);
            setPayoutEligible(result.isPayoutEligible);
            
        } catch {
            setHftError('Invalid JSON ❌');
            setHftResult([]);
            setUnderOneMinPercentage(0);
            setPayoutEligible(true);
        }
    };

    const todayStr = formatDateStr(new Date());
    const stats = calculateStats();

    // Check if payout should be rejected based on HFT rules
    const isPayoutRejected = !payoutEligible;

    return (
        <CalendarWrapper>

            {/* 🔥 HFT CHECKER WITH <10% UNDER 1 MIN RULE */}
            <div style={{
                margin: '16px 0',
                padding: '16px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px'
            }}>
                <div style={{ fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>🔍 HFT & Trade Duration Checker</span>
                    {jsonInput && (
                        <span style={{
                            fontSize: '0.8rem',
                            padding: '4px 8px',
                            background: isPayoutRejected ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)',
                            color: isPayoutRejected ? '#EF4444' : '#22C55E',
                            borderRadius: '4px'
                        }}>
                            {isPayoutRejected ? '⛔ Payout Rejected' : '✅ Payout Eligible'}
                        </span>
                    )}
                </div>

                <textarea
                    placeholder="Paste your orders JSON here..."
                    value={jsonInput}
                    onChange={(e) => setJsonInput(e.target.value)}
                    style={{
                        width: '100%',
                        height: '120px',
                        padding: '10px',
                        borderRadius: '8px',
                        background: '#111',
                        color: '#fff',
                        border: '1px solid #333',
                        fontFamily: 'monospace',
                        fontSize: '0.9rem'
                    }}
                />

                <button onClick={handleCheckHFT} style={{
                    marginTop: '10px',
                    padding: '8px 16px',
                    background: '#2563EB',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '500'
                }}>
                    Check HFT & Trade Duration
                </button>

                {hftError && <div style={{ color: '#EF4444', marginTop: '8px' }}>{hftError}</div>}

                {jsonInput && !hftError && (
                    <>
                        {/* Under 1 Minute Trade Stats */}
                        <div style={{
                            marginTop: '16px',
                            padding: '12px',
                            background: 'rgba(0,0,0,0.3)',
                            borderRadius: '8px',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <span style={{ fontWeight: 500 }}>⏱️ Trades Under 1 Minute:</span>
                                <span style={{
                                    fontWeight: 600,
                                    color: underOneMinPercentage < 10 ? '#22C55E' : '#EF4444'
                                }}>
                                    {underOneMinPercentage.toFixed(2)}%
                                </span>
                            </div>
                            
                            <div style={{
                                width: '100%',
                                height: '8px',
                                background: 'rgba(255,255,255,0.1)',
                                borderRadius: '4px',
                                overflow: 'hidden',
                                marginBottom: '8px'
                            }}>
                                <div style={{
                                    width: `${Math.min(underOneMinPercentage, 100)}%`,
                                    height: '100%',
                                    background: underOneMinPercentage < 10 ? '#22C55E' : '#EF4444',
                                    transition: 'width 0.3s ease'
                                }} />
                            </div>

                            <div style={{
                                fontSize: '0.9rem',
                                color: '#A1A1AA',
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}>
                                <span>Target: {'<'}10%</span>
                                <span>
                                    {underOneMinPercentage < 10 
                                        ? '✓ Within limit' 
                                        : '✗ Exceeds limit - Payout rejected'}
                                </span>
                            </div>
                        </div>

                        {/* Payout Status */}
                        {isPayoutRejected && (
                            <div style={{
                                marginTop: '12px',
                                padding: '12px',
                                background: 'rgba(239,68,68,0.1)',
                                border: '1px solid #EF4444',
                                borderRadius: '8px',
                                color: '#EF4444',
                                fontWeight: 500,
                                textAlign: 'center'
                            }}>
                                ⛔ PAYOUT REJECTED: {underOneMinPercentage.toFixed(2)}% of trades under 1 minute exceeds 10% limit
                            </div>
                        )}

                        {/* HFT Pattern Violations */}
                        {hftResult.length > 0 && (
                            <div style={{ marginTop: '16px' }}>
                                <div style={{ color: '#EF4444', fontWeight: 600, marginBottom: '8px' }}>
                                    ⚠️ HFT Pattern Violations Found: {hftResult.length}
                                </div>

                                {hftResult.map((v, i) => (
                                    <div key={i} style={{
                                        marginTop: '8px',
                                        padding: '12px',
                                        background: '#1a1a1a',
                                        borderRadius: '8px',
                                        border: '1px solid #EF4444'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <div><b>{v.type}</b> ({v.count} trades in 3 min)</div>
                                        </div>
                                        <div style={{ fontSize: '0.85rem', color: '#A1A1AA', marginTop: '4px' }}>
                                            {v.start} → {v.end}
                                        </div>
                                        <details style={{ marginTop: '8px' }}>
                                            <summary style={{ fontSize: '0.85rem', cursor: 'pointer', color: '#888' }}>
                                                View trade details
                                            </summary>
                                            <div style={{ marginTop: '8px', fontSize: '0.8rem' }}>
                                                {v.trades.map((t: any, idx: number) => (
                                                    <div key={idx} style={{ 
                                                        padding: '4px 0',
                                                        borderBottom: idx < v.trades.length - 1 ? '1px solid #333' : 'none'
                                                    }}>
                                                        ID: {t.id} | {t.side.toUpperCase()} | {t.symbol} | {t.timeStr}
                                                    </div>
                                                ))}
                                            </div>
                                        </details>
                                    </div>
                                ))}
                            </div>
                        )}

                        {hftResult.length === 0 && (
                            <div style={{ 
                                color: '#22C55E', 
                                marginTop: '12px',
                                padding: '8px',
                                background: 'rgba(34,197,94,0.1)',
                                borderRadius: '6px',
                                textAlign: 'center'
                            }}>
                                ✅ No HFT Pattern Violations
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* 🔥 ORIGINAL UI */}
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
                    <StatLabel><Target size={14} /> Consistency %</StatLabel>
                    <StatValue>
                        {stats.consistency.toFixed(1)}%
                        <span style={{
                            fontSize: '0.8rem',
                            color: stats.consistency <= 15 ? '#22C55E' : '#EF4444',
                            marginLeft: '8px'
                        }}>
                            {stats.consistency <= 15 ? '(Pass)' : '(Target: <15%)'}
                        </span>
                    </StatValue>
                </StatItem>

                <StatItem>
                    <StatLabel><TrendingUp size={14} /> Min. Profit for Withdrawal</StatLabel>
                    <StatValue>
                        ${stats.requiredProfit.toFixed(2)}
                        <span style={{ fontSize: '0.8rem', color: '#A1A1AA', marginLeft: '8px' }}>
                            Ref: ${stats.highestProfitDay.toFixed(0)}
                        </span>
                    </StatValue>
                </StatItem>
            </ConsistencyStats>

            {/* CALENDAR SAME AS BEFORE */}
            <CalendarGrid>
                {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day => (
                    <DayHeader key={day}>{day}</DayHeader>
                ))}

                {days.map((date, index) => {
                    if (!date) return <div key={index} />;

                    const dateStr = formatDateStr(date);
                    const dayData = pnlData[dateStr];
                    const isToday = dateStr === todayStr;

                    return (
                        <DayCell key={index} isToday={isToday} onClick={() => handleDayClick(date)}>
                            <DayNumber isToday={isToday}>{date.getDate()}</DayNumber>
                            {dayData && (
                                <PnLAmount isProfit={dayData.pnl >= 0}>
                                    {dayData.pnl >= 0 ? '+' : ''}{dayData.pnl.toFixed(2)}
                                </PnLAmount>
                            )}
                        </DayCell>
                    );
                })}
            </CalendarGrid>

            {/* DIALOG SAME */}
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
                                    value={pnlInput}
                                    onChange={(e: any) => setPnlInput(e.target.value)}
                                />
                            </FormGroup>
                            <DialogActions>
                                <Button type="button" className="secondary" onClick={() => setIsDialogOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" className="primary">
                                    <Save size={18} /> Save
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
