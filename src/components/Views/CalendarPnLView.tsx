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

    // HFT States
    const [jsonInput, setJsonInput] = useState('');
    const [hftResult, setHftResult] = useState<any[]>([]);
    const [hftError, setHftError] = useState('');
    const [underOneMinPercentage, setUnderOneMinPercentage] = useState<number>(0);
    const [payoutEligible, setPayoutEligible] = useState<boolean>(true);
    const [stats, setStats] = useState<any>({});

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

    // FIXED HFT DETECTION - Group by symbol and side, any filled order, sliding window with ID‑based deduplication
    const checkHFTRules = (orders: any[]) => {
        // Step 1: Get ALL filled orders (any order_type)
        const filledOrders = orders
            .filter(o => o.status === "filled")
            .map(o => ({
                time: new Date(o.created_at).getTime(),
                timeStr: new Date(o.created_at).toLocaleString(),
                side: o.side.toLowerCase(),
                id: o.order_id,
                symbol: o.trading_pair,
                quantity: parseFloat(o.quantity),
                price: parseFloat(o.price),
                order_type: o.order_type
            }))
            .sort((a, b) => a.time - b.time);

        // Step 2: Group by symbol and side
        const groups: Record<string, typeof filledOrders> = {};
        for (const order of filledOrders) {
            const key = `${order.symbol}|${order.side}`;
            if (!groups[key]) groups[key] = [];
            groups[key].push(order);
        }

        // Step 3: Find HFT violations (4+ orders within 3 minutes) with ID‑based deduplication
        const hftViolations: any[] = [];

        for (const [key, ordersInGroup] of Object.entries(groups)) {
            const [symbol, side] = key.split('|');
            const n = ordersInGroup.length;

            // Collect all windows with >=4 orders within 180 seconds
            const windows: { startIdx: number; endIdx: number; startTime: number; endTime: number; orderIds: Set<string> }[] = [];
            for (let i = 0; i < n; i++) {
                for (let j = i + 3; j < n; j++) {
                    if (ordersInGroup[j].time - ordersInGroup[i].time <= 180000) {
                        const orderIds = new Set(ordersInGroup.slice(i, j + 1).map(o => o.id));
                        windows.push({
                            startIdx: i,
                            endIdx: j,
                            startTime: ordersInGroup[i].time,
                            endTime: ordersInGroup[j].time,
                            orderIds
                        });
                    } else {
                        break;
                    }
                }
            }

            // Deduplicate: keep only windows that are not a subset of a larger window (by order IDs)
            // Sort by window size descending (largest first)
            windows.sort((a, b) => (b.endIdx - b.startIdx) - (a.endIdx - a.startIdx));

            const uniqueWindows: typeof windows = [];
            for (const win of windows) {
                let isSubset = false;
                for (const existing of uniqueWindows) {
                    // Check if win's order IDs are all in existing's order IDs
                    let allIn = true;
                    for (const id of win.orderIds) {
                        if (!existing.orderIds.has(id)) {
                            allIn = false;
                            break;
                        }
                    }
                    if (allIn) {
                        isSubset = true;
                        break;
                    }
                }
                if (!isSubset) {
                    uniqueWindows.push(win);
                }
            }

            // Create violation objects for each unique window
            for (const win of uniqueWindows) {
                const windowOrders = ordersInGroup.slice(win.startIdx, win.endIdx + 1);
                hftViolations.push({
                    type: `${side.toUpperCase()} HFT Pattern`,
                    symbol,
                    count: windowOrders.length,
                    start: windowOrders[0].timeStr,
                    end: windowOrders[windowOrders.length - 1].timeStr,
                    trades: windowOrders.map(t => ({
                        id: t.id,
                        side: t.side,
                        time: t.timeStr,
                        price: t.price,
                        quantity: t.quantity,
                        symbol: t.symbol
                    }))
                });
            }
        }

        // Step 4: Trade matching for under-1-minute detection (unchanged)
        const completedTrades: any[] = [];
        const usedOrders = new Set();

        for (let i = 0; i < filledOrders.length; i++) {
            const entry = filledOrders[i];
            if (usedOrders.has(entry.id)) continue;
            if (entry.order_type !== "market") continue;

            for (let j = i + 1; j < filledOrders.length; j++) {
                const exit = filledOrders[j];
                if (usedOrders.has(exit.id)) continue;
                if (exit.side !== entry.side &&
                    Math.abs(exit.quantity - entry.quantity) < 0.1) {

                    const duration = (exit.time - entry.time) / 1000;

                    completedTrades.push({
                        entryTime: entry.timeStr,
                        exitTime: exit.timeStr,
                        entryId: entry.id,
                        exitId: exit.id,
                        side: entry.side.toUpperCase(),
                        quantity: entry.quantity,
                        entryPrice: entry.price,
                        exitPrice: exit.price,
                        pnl: entry.side === 'buy'
                            ? (exit.price - entry.price) * entry.quantity
                            : (entry.price - exit.price) * entry.quantity,
                        durationSeconds: duration,
                        durationFormatted: `${duration.toFixed(0)}s`,
                        entryType: entry.order_type,
                        exitType: exit.order_type
                    });

                    usedOrders.add(entry.id);
                    usedOrders.add(exit.id);
                    break;
                }
            }
        }

        // Alternative matching if no matches found
        if (completedTrades.length === 0) {
            const entries = filledOrders.filter(o => o.order_type === "market");
            const exits = filledOrders.filter(o => o.order_type !== "market");

            entries.forEach(entry => {
                const possibleExits = exits
                    .filter(e => !usedOrders.has(e.id) && e.side !== entry.side)
                    .map(e => ({
                        ...e,
                        timeDiff: Math.abs(e.time - entry.time)
                    }))
                    .sort((a, b) => a.timeDiff - b.timeDiff);

                if (possibleExits.length > 0) {
                    const bestMatch = possibleExits[0];
                    const duration = (bestMatch.time - entry.time) / 1000;

                    completedTrades.push({
                        entryTime: entry.timeStr,
                        exitTime: bestMatch.timeStr,
                        entryId: entry.id,
                        exitId: bestMatch.id,
                        side: entry.side.toUpperCase(),
                        quantity: entry.quantity,
                        entryPrice: entry.price,
                        exitPrice: bestMatch.price,
                        pnl: entry.side === 'buy'
                            ? (bestMatch.price - entry.price) * entry.quantity
                            : (entry.price - bestMatch.price) * entry.quantity,
                        durationSeconds: duration,
                        durationFormatted: `${duration.toFixed(0)}s`,
                        entryType: entry.order_type,
                        exitType: bestMatch.order_type
                    });

                    usedOrders.add(entry.id);
                    usedOrders.add(bestMatch.id);
                }
            });
        }

        const underOneMinTrades = completedTrades.filter(t => Math.abs(t.durationSeconds) <= 61);
        const underOneMinCount = underOneMinTrades.length;
        const totalTrades = completedTrades.length;

        const underOneMinPercentage = totalTrades > 0
            ? (underOneMinCount / totalTrades) * 100
            : 0;

        const isPayoutEligible = underOneMinPercentage < 10;

        return {
            hftViolations,
            underOneMinPercentage,
            underOneMinCount,
            totalTrades,
            isPayoutEligible,
            completedTrades,
            underOneMinTrades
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

            setStats({
                totalTrades: result.totalTrades,
                underOneMinCount: result.underOneMinCount,
                underOneMinPercentage: result.underOneMinPercentage,
                underOneMinTrades: result.underOneMinTrades
            });

        } catch (error) {
            setHftError('Invalid JSON ❌');
            setHftResult([]);
            setUnderOneMinPercentage(0);
            setPayoutEligible(true);
            setStats({});
        }
    };

    const todayStr = formatDateStr(new Date());
    const calendarStats = calculateStats();

    return (
        <CalendarWrapper>

            {/* HFT CHECKER - FIXED VERSION */}
            <div style={{
                margin: '16px 0',
                padding: '16px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px'
            }}>
                <div style={{ fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>🔍 HFT & Trade Duration Checker (Fixed)</span>
                    {jsonInput && stats.totalTrades > 0 && (
                        <span style={{
                            fontSize: '0.8rem',
                            padding: '4px 8px',
                            background: !payoutEligible ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)',
                            color: !payoutEligible ? '#EF4444' : '#22C55E',
                            borderRadius: '4px'
                        }}>
                            {!payoutEligible ? '⛔ Payout Rejected' : '✅ Payout Eligible'}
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

                {jsonInput && !hftError && stats.totalTrades > 0 && (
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
                                justifyContent: 'space-between',
                                marginBottom: '16px'
                            }}>
                                <span>Target: {'<'}10%</span>
                                <span>
                                    {stats.underOneMinCount} of {stats.totalTrades} trades
                                </span>
                            </div>

                            {/* Under 1 Minute Trade Details Table */}
                            {stats.underOneMinCount > 0 && (
                                <div style={{
                                    marginTop: '16px',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '8px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        background: 'rgba(255,255,255,0.05)',
                                        padding: '10px',
                                        fontWeight: 600,
                                        fontSize: '0.9rem',
                                        borderBottom: '1px solid rgba(255,255,255,0.1)'
                                    }}>
                                        📋 Under 1 Minute Trade Details
                                    </div>
                                    <div style={{
                                        maxHeight: '300px',
                                        overflowY: 'auto'
                                    }}>
                                        <table style={{
                                            width: '100%',
                                            borderCollapse: 'collapse',
                                            fontSize: '0.85rem'
                                        }}>
                                            <thead style={{
                                                background: 'rgba(0,0,0,0.3)',
                                                position: 'sticky',
                                                top: 0
                                            }}>
                                                <tr>
                                                    <th style={{ padding: '8px', textAlign: 'left' }}>Duration</th>
                                                    <th style={{ padding: '8px', textAlign: 'left' }}>Side</th>
                                                    <th style={{ padding: '8px', textAlign: 'left' }}>Qty</th>
                                                    <th style={{ padding: '8px', textAlign: 'left' }}>Entry</th>
                                                    <th style={{ padding: '8px', textAlign: 'left' }}>Exit</th>
                                                    <th style={{ padding: '8px', textAlign: 'left' }}>Entry ID</th>
                                                    <th style={{ padding: '8px', textAlign: 'left' }}>Exit ID</th>
                                                    <th style={{ padding: '8px', textAlign: 'left' }}>Exit Type</th>
                                                    <th style={{ padding: '8px', textAlign: 'left' }}>P&L</th>
                                                 </tr>
                                            </thead>
                                            <tbody>
                                                {stats.underOneMinTrades?.map((trade: any, index: number) => (
                                                    <tr key={index} style={{
                                                        borderTop: '1px solid rgba(255,255,255,0.05)',
                                                        background: index % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent'
                                                    }}>
                                                        <td style={{ padding: '8px' }}>
                                                            <span style={{
                                                                background: '#EF4444',
                                                                color: 'white',
                                                                padding: '2px 6px',
                                                                borderRadius: '4px',
                                                                fontSize: '0.75rem',
                                                                fontWeight: 600
                                                            }}>
                                                                {trade.durationFormatted}
                                                            </span>
                                                        </td>
                                                        <td style={{ padding: '8px' }}>
                                                            <span style={{
                                                                color: trade.side === 'LONG' ? '#22C55E' : '#EF4444',
                                                                fontWeight: 600
                                                            }}>
                                                                {trade.side}
                                                            </span>
                                                        </td>
                                                        <td style={{ padding: '8px' }}>
                                                            {(trade.quantity * 0.01).toFixed(2)}
                                                        </td>
                                                        <td style={{ padding: '8px' }}>${trade.entryPrice.toFixed(2)}</td>
                                                        <td style={{ padding: '8px' }}>${trade.exitPrice.toFixed(2)}</td>
                                                        <td style={{ padding: '8px', fontFamily: 'monospace', fontSize: '0.75rem' }}>
                                                            {trade.entryId}
                                                        </td>
                                                        <td style={{ padding: '8px', fontFamily: 'monospace', fontSize: '0.75rem' }}>
                                                            {trade.exitId}
                                                        </td>
                                                        <td style={{ padding: '8px' }}>
                                                            <span style={{
                                                                background: trade.exitType === 'stop_loss' ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)',
                                                                color: trade.exitType === 'stop_loss' ? '#EF4444' : '#22C55E',
                                                                padding: '2px 6px',
                                                                borderRadius: '4px',
                                                                fontSize: '0.75rem',
                                                                textTransform: 'uppercase'
                                                            }}>
                                                                {trade.exitType}
                                                            </span>
                                                        </td>
                                                        <td style={{
                                                            padding: '8px',
                                                            color: trade.pnl >= 0 ? '#22C55E' : '#EF4444',
                                                            fontWeight: 600
                                                        }}>
                                                            {trade.pnl >= 0 ? '+' : ''}{trade.pnl.toFixed(2)}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Payout Status */}
                        {!payoutEligible && (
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
                                        <div><b>{v.type}</b> on <b>{v.symbol}</b> ({v.count} trades in 3 min)</div>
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

            {/* Calendar Header */}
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
                        <StatValue isPositive={calendarStats.monthlyTotal >= 0}>
                            {calendarStats.monthlyTotal >= 0 ? '+' : ''}${Math.abs(calendarStats.monthlyTotal).toFixed(2)}
                        </StatValue>
                    </StatItem>

                    <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', height: '100%' }} />

                    <StatItem>
                        <StatLabel>Traded Days</StatLabel>
                        <StatValue>{calendarStats.monthlyDays}</StatValue>
                    </StatItem>
                </StatsContainer>
            </CalendarHeader>

            <ConsistencyStats>
                <StatItem>
                    <StatLabel><Target size={14} /> Consistency %</StatLabel>
                    <StatValue>
                        {calendarStats.consistency.toFixed(1)}%
                        <span style={{
                            fontSize: '0.8rem',
                            color: calendarStats.consistency <= 15 ? '#22C55E' : '#EF4444',
                            marginLeft: '8px'
                        }}>
                            {calendarStats.consistency <= 15 ? '(Pass)' : '(Target: <15%)'}
                        </span>
                    </StatValue>
                </StatItem>

                <StatItem>
                    <StatLabel><TrendingUp size={14} /> Min. Profit for Withdrawal</StatLabel>
                    <StatValue>
                        ${calendarStats.requiredProfit.toFixed(2)}
                        <span style={{ fontSize: '0.8rem', color: '#A1A1AA', marginLeft: '8px' }}>
                            Ref: ${calendarStats.highestProfitDay.toFixed(0)}
                        </span>
                    </StatValue>
                </StatItem>
            </ConsistencyStats>

            {/* Calendar Grid */}
            <CalendarGrid>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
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

            {/* Dialog */}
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
