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
    const [hftResult, setHftResult] = useState<any>(null);
    const [hftError, setHftError] = useState('');

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const formatDateStr = (d: Date) => {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    };

    // 🚀 ADVANCED HFT CHECKER
    const checkHFTFullList = (orders: any[]) => {
        const trades = orders
            .filter(o => o.order_type === "market")
            .map(o => ({
                time: new Date(o.created_at).getTime(),
                timeStr: new Date(o.created_at).toLocaleString(),
                side: o.side.toLowerCase(),
                id: o.order_id
            }))
            .sort((a, b) => a.time - b.time);

        let violations: any[] = [];
        const seen = new Set();

        for (let i = 0; i < trades.length; i++) {
            let windowTrades: any[] = [];

            for (let j = i; j < trades.length; j++) {
                let diff = trades[j].time - trades[i].time;

                if (diff <= 180000) {
                    windowTrades.push(trades[j]);
                } else break;
            }

            ["buy", "sell"].forEach((side) => {
                const sameSide = windowTrades.filter(t => t.side === side);

                if (sameSide.length > 3) {
                    const key = side + sameSide[0].time + sameSide[sameSide.length - 1].time;

                    if (!seen.has(key)) {
                        seen.add(key);

                        violations.push({
                            type: `${side.toUpperCase()} HFT`,
                            count: sameSide.length,
                            start: sameSide[0].timeStr,
                            end: sameSide[sameSide.length - 1].timeStr,
                            trades: sameSide.map(t => ({
                                id: t.id,
                                time: t.timeStr,
                                side: t.side
                            }))
                        });
                    }
                }
            });
        }

        return violations;
    };

    const handleCheckHFT = () => {
        try {
            setHftError('');
            const parsed = JSON.parse(jsonInput);
            const result = checkHFTFullList(parsed);
            setHftResult(result);
        } catch {
            setHftError('Invalid JSON ❌');
            setHftResult(null);
        }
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
        const totalProfit = allDays.filter(d => d.pnl > 0).reduce((s, d) => s + d.pnl, 0);
        const pnls = allDays.map(d => d.pnl);
        const highestProfitDay = pnls.length ? Math.max(...pnls, 0) : 0;

        const consistency = totalProfit > 0 ? (highestProfitDay / totalProfit) * 100 : 0;
        const requiredProfit = highestProfitDay / 0.15;

        return { monthlyTotal: totalMonthlyPnL, monthlyDays: monthlyDaysCount, consistency, requiredProfit, highestProfitDay };
    };

    const stats = calculateStats();

    return (
        <CalendarWrapper>

            {/* 🔥 HFT CHECKER */}
            <div style={{ marginBottom: '16px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                <div style={{ marginBottom: '8px', fontWeight: 600 }}>
                    🔍 HFT Checker (Paste JSON)
                </div>

                <textarea
                    placeholder="Paste orders JSON here..."
                    value={jsonInput}
                    onChange={(e) => setJsonInput(e.target.value)}
                    style={{
                        width: '100%',
                        height: '120px',
                        padding: '10px',
                        borderRadius: '8px',
                        background: '#111',
                        color: '#fff',
                        border: '1px solid #333'
                    }}
                />

                <button
                    onClick={handleCheckHFT}
                    style={{
                        marginTop: '10px',
                        padding: '8px 16px',
                        background: '#2563EB',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer'
                    }}
                >
                    Check HFT
                </button>

                {hftError && <div style={{ color: '#EF4444', marginTop: '10px' }}>{hftError}</div>}

                {hftResult && (
                    <div style={{ marginTop: '12px' }}>
                        {hftResult.length === 0 ? (
                            <div style={{ color: '#22C55E' }}>✅ No HFT Violation</div>
                        ) : (
                            <div style={{ color: '#EF4444' }}>
                                ❌ Violations Found: {hftResult.length}

                                {hftResult.map((v: any, i: number) => (
                                    <div key={i} style={{
                                        marginTop: '12px',
                                        padding: '12px',
                                        background: '#1a1a1a',
                                        borderRadius: '8px'
                                    }}>
                                        <div><b>{v.type}</b></div>
                                        <div>Trades: {v.count}</div>
                                        <div>Window: {v.start} → {v.end}</div>

                                        <div style={{ marginTop: '6px', fontSize: '0.85rem' }}>
                                            🔽 Trade List:
                                        </div>

                                        {v.trades.map((t: any, idx: number) => (
                                            <div key={idx} style={{ borderBottom: '1px solid #333' }}>
                                                ID: {t.id} | {t.side.toUpperCase()} | {t.time}
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* 📊 EXISTING CALENDAR */}
            <CalendarHeader>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <NavButton onClick={prevMonth}><ChevronLeft size={20} /></NavButton>
                    <MonthYearTitle>
                        {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </MonthYearTitle>
                    <NavButton onClick={nextMonth}><ChevronRight size={20} /></NavButton>
                    <NavButton onClick={goToToday}>Today</NavButton>
                </div>

                <StatsContainer>
                    <StatItem>
                        <StatLabel>Total PnL</StatLabel>
                        <StatValue isPositive={stats.monthlyTotal >= 0}>
                            ${stats.monthlyTotal.toFixed(2)}
                        </StatValue>
                    </StatItem>
                    <StatItem>
                        <StatLabel>Days</StatLabel>
                        <StatValue>{stats.monthlyDays}</StatValue>
                    </StatItem>
                </StatsContainer>
            </CalendarHeader>

            <CalendarGrid>
                {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <DayHeader key={d}>{d}</DayHeader>)}

                {days.map((date, i) => {
                    if (!date) return <div key={i} />;
                    const dStr = formatDateStr(date);
                    const data = pnlData[dStr];

                    return (
                        <DayCell key={i} onClick={() => handleDayClick(date)}>
                            <DayNumber>{date.getDate()}</DayNumber>
                            {data && (
                                <PnLAmount isProfit={data.pnl >= 0}>
                                    {data.pnl.toFixed(2)}
                                </PnLAmount>
                            )}
                        </DayCell>
                    );
                })}
            </CalendarGrid>

        </CalendarWrapper>
    );
};

export default CalendarPnLView;
