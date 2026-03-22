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
            .reduce((sum, day) => sum + day.pnl, 0);

        const pnls = allDays.map(day => day.pnl);
        const highestProfitDay = pnls.length > 0 ? Math.max(...pnls, 0) : 0;

        const consistency = totalProfit > 0 ? (highestProfitDay / totalProfit) * 100 : 0;
        const requiredProfit = highestProfitDay / 0.15;
        console.log(requiredProfit, "requiredProfit")
        console.log(highestProfitDay, "highestProfitDay")
        console.log(totalProfit, "totalProfit")
        console.log(consistency, "consistency")
        console.log(monthlyDaysCount, "monthlyDaysCount")
        console.log(totalMonthlyPnL, "totalMonthlyPnL")
        return {
            monthlyTotal: totalMonthlyPnL,
            monthlyDays: monthlyDaysCount,
            consistency,
            requiredProfit,
            highestProfitDay
        };
    };

    // FIXED HFT DETECTION - Properly matching entries with exits using actual execution times
    // FIXED HFT DETECTION - Properly matching entries with exits using actual execution times
    const checkHFTRules = (orders: any[]) => {
        // Step 1: Get ALL filled orders with CORRECT execution timestamps
        // Use updated_at for execution time (especially important for stop loss fills)
        const filledOrders = orders
            .filter(o => o.status === "filled")
            .map(o => {
                // EXTREMELY CRITICAL FIX: The JSON ISO strings lack "Z", so JS parses them as LOCAL TIME.
                // This shifted ALL trades backward by your local timezone offset (IST). Appending Z forces UTC!
                const updatedStr = (o.updated_at || "").endsWith('Z') ? o.updated_at : o.updated_at + 'Z';
                const createdStr = (o.created_at || "").endsWith('Z') ? o.created_at : o.created_at + 'Z';
                
                return {
                    // CRITICAL FIX: Use updated_at for actual execution/fill time
                    time: new Date(updatedStr).getTime(),
                    timeStr: new Date(updatedStr).toLocaleString(),
                    originalDate: (o.updated_at || "").substring(0, 10), // Extract YYYY-MM-DD directly from raw string
                    createdTime: new Date(createdStr).getTime(),
                    createdTimeStr: new Date(createdStr).toLocaleString(),
                    side: o.side.toLowerCase(),
                    id: o.order_id,
                    symbol: o.trading_pair,  // Trading pair/symbol
                    quantity: parseFloat(o.quantity),
                    price: parseFloat(o.price),
                    order_type: o.order_type
                };
            })
            .sort((a, b) => a.time - b.time);

        console.log(`Found ${filledOrders.length} filled orders`);

        // Step 2: Match entries with exits
        const completedTrades: any[] = [];
        const usedOrders = new Set();

        // Primary matching: sequential market entry -> exit
        for (let i = 0; i < filledOrders.length; i++) {
            const entry = filledOrders[i];

            if (usedOrders.has(entry.id)) continue;
            if (entry.order_type !== "market") continue;

            // Find matching exit (opposite side, similar quantity)
            for (let j = i + 1; j < filledOrders.length; j++) {
                const exit = filledOrders[j];

                if (usedOrders.has(exit.id)) continue;
                if (exit.side === entry.side) continue;

                // Must be same trading pair
                if (exit.symbol !== entry.symbol) continue;

                // Allow quantity tolerance (0.1 units)
                if (Math.abs(exit.quantity - entry.quantity) > 0.1) continue;

                const durationSeconds = (exit.time - entry.time) / 1000;

                completedTrades.push({
                    entryTime: entry.timeStr,
                    entryCreatedTime: entry.createdTimeStr,
                    exitTime: exit.timeStr,
                    exitCreatedTime: exit.createdTimeStr,
                    entryId: entry.id,
                    exitId: exit.id,
                    side: entry.side.toUpperCase(),
                    symbol: entry.symbol,
                    quantity: entry.quantity,
                    entryPrice: entry.price,
                    exitPrice: exit.price,
                    pnl: entry.side === 'buy'
                        ? (exit.price - entry.price) * entry.quantity
                        : (entry.price - exit.price) * entry.quantity,
                    durationSeconds: durationSeconds,
                    durationFormatted: formatDuration(durationSeconds),
                    entryType: entry.order_type,
                    exitType: exit.order_type,
                    entryTimestamp: entry.time,
                    exitTimestamp: exit.time,
                    exitDateStr: exit.originalDate
                });

                usedOrders.add(entry.id);
                usedOrders.add(exit.id);
                break;
            }
        }

        // Fallback matching for any remaining trades
        if (completedTrades.length === 0) {
            const entries = filledOrders.filter(o => o.order_type === "market");
            const exits = filledOrders.filter(o => o.order_type !== "market" && !usedOrders.has(o.id));

            entries.forEach(entry => {
                if (usedOrders.has(entry.id)) return;

                const possibleExits = exits
                    .filter(e => !usedOrders.has(e.id) && e.side !== entry.side && e.symbol === entry.symbol)
                    .map(e => ({
                        ...e,
                        timeDiff: Math.abs(e.time - entry.time)
                    }))
                    .sort((a, b) => a.timeDiff - b.timeDiff);

                if (possibleExits.length > 0) {
                    const bestMatch = possibleExits[0];
                    const durationSeconds = (bestMatch.time - entry.time) / 1000;

                    completedTrades.push({
                        entryTime: entry.timeStr,
                        entryCreatedTime: entry.createdTimeStr,
                        exitTime: bestMatch.timeStr,
                        exitCreatedTime: bestMatch.createdTimeStr,
                        entryId: entry.id,
                        exitId: bestMatch.id,
                        side: entry.side.toUpperCase(),
                        symbol: entry.symbol,
                        quantity: entry.quantity,
                        entryPrice: entry.price,
                        exitPrice: bestMatch.price,
                        pnl: entry.side === 'buy'
                            ? (bestMatch.price - entry.price) * entry.quantity
                            : (entry.price - bestMatch.price) * entry.quantity,
                        durationSeconds: durationSeconds,
                        durationFormatted: formatDuration(durationSeconds),
                        entryType: entry.order_type,
                        exitType: bestMatch.order_type,
                        entryTimestamp: entry.time,
                        exitTimestamp: bestMatch.time,
                        exitDateStr: bestMatch.originalDate
                    });

                    usedOrders.add(entry.id);
                    usedOrders.add(bestMatch.id);
                }
            });
        }

        // Count trades under 1 minute (using actual execution times)
        const underOneMinTrades = completedTrades.filter(t => Math.abs(t.durationSeconds) <= 60);
        const underOneMinCount = underOneMinTrades.length;
        const totalTrades = completedTrades.length;
        const underOneMinPercentage = totalTrades > 0
            ? (underOneMinCount / totalTrades) * 100
            : 0;

        const underOneMinProfit = underOneMinTrades
            .filter(t => t.pnl > 0)
            .reduce((sum, t) => sum + t.pnl, 0);

        const totalPnL = completedTrades.reduce((sum, t) => sum + t.pnl, 0);
        const adjustedPnL = totalPnL - underOneMinProfit;
        
        const dailyPnLMaps = new Map<string, { gross: number, deducted: number, adjusted: number }>();
        completedTrades.forEach(t => {
            // Trading day is 2:00 AM UTC to 2:00 AM UTC
            // Subtracting 2 hours aligns 2:00 AM UTC with UTC midnight for grouping
            const shiftedDate = new Date(t.exitTimestamp - 2 * 60 * 60 * 1000);
            const y = shiftedDate.getUTCFullYear();
            const m = String(shiftedDate.getUTCMonth() + 1).padStart(2, '0');
            const d = String(shiftedDate.getUTCDate()).padStart(2, '0');
            const dateStr = `${y}-${m}-${d}`;
            if (!dailyPnLMaps.has(dateStr)) {
                dailyPnLMaps.set(dateStr, { gross: 0, deducted: 0, adjusted: 0 });
            }
            const dayStats = dailyPnLMaps.get(dateStr)!;
            dayStats.gross += t.pnl;
            if (Math.abs(t.durationSeconds) <= 60 && t.pnl > 0) {
                dayStats.deducted += t.pnl;
            }
            dayStats.adjusted = dayStats.gross - dayStats.deducted;
        });

        const dailyPnL = Array.from(dailyPnLMaps.entries()).map(([date, stats]) => ({
            date,
            ...stats
        })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

        const highestProfitDay = dailyPnL.length > 0 ? Math.max(...dailyPnL.map(d => d.adjusted), 0) : 0;
        const consistency = adjustedPnL > 0 ? (highestProfitDay / adjustedPnL) * 100 : 0;

        const isPayoutEligible = underOneMinPercentage < 10;

        // Step 3: HFT Pattern Detection - GROUP BY SYMBOL
        // CRITICAL FIX: Analyze each trading pair separately
        const hftViolations: any[] = [];

        // Group entries by trading pair
        const entriesBySymbol = new Map<string, any[]>();
        filledOrders.filter(o => o.order_type === "market").forEach(entry => {
            if (!entriesBySymbol.has(entry.symbol)) {
                entriesBySymbol.set(entry.symbol, []);
            }
            entriesBySymbol.get(entry.symbol)!.push(entry);
        });

        // Analyze each symbol independently
        for (const [symbol, entries] of entriesBySymbol.entries()) {
            const seen = new Set();

            for (let i = 0; i < entries.length; i++) {
                let windowTrades: any[] = [];

                for (let j = i; j < entries.length; j++) {
                    let diff = entries[j].time - entries[i].time;
                    if (diff <= 180000) windowTrades.push(entries[j]); // 3 minutes window
                    else break;
                }

                ["buy", "sell"].forEach((side) => {
                    const sameSide = windowTrades.filter(t => t.side === side);

                    if (sameSide.length > 3) {
                        const key = `${symbol}_${side}_${sameSide[0].time}_${sameSide[sameSide.length - 1].time}`;

                        if (!seen.has(key)) {
                            seen.add(key);
                            hftViolations.push({
                                symbol: symbol,
                                type: `${side.toUpperCase()} HFT Pattern`,
                                count: sameSide.length,
                                start: sameSide[0].timeStr,
                                end: sameSide[sameSide.length - 1].timeStr,
                                trades: sameSide.map(t => ({
                                    id: t.id,
                                    side: t.side,
                                    time: t.timeStr,
                                    price: t.price,
                                    quantity: t.quantity
                                }))
                            });
                        }
                    }
                });
            }
        }

        // Log summary
        console.log(`\n=== HFT Detection Results ===`);
        console.log(`Total completed trades: ${totalTrades}`);
        console.log(`Trades under 1 minute: ${underOneMinCount}`);
        console.log(`Under 1 minute percentage: ${underOneMinPercentage.toFixed(2)}%`);
        console.log(`Payout eligible: ${isPayoutEligible}`);
        console.log(`HFT violations found: ${hftViolations.length}`);

        if (hftViolations.length > 0) {
            console.log(`\n=== HFT Violations by Symbol ===`);
            const violationsBySymbol = new Map<string, number>();
            hftViolations.forEach(v => {
                violationsBySymbol.set(v.symbol, (violationsBySymbol.get(v.symbol) || 0) + 1);
            });
            violationsBySymbol.forEach((count, symbol) => {
                console.log(`  ${symbol}: ${count} violation(s)`);
            });
        }

        return {
            hftViolations,
            underOneMinPercentage,
            underOneMinCount,
            totalTrades,
            isPayoutEligible,
            completedTrades,
            underOneMinTrades,
            underOneMinProfit,
            totalPnL,
            adjustedPnL,
            dailyPnL,
            highestProfitDay,
            consistency
        };
    };

    // Helper function to format duration nicely
    const formatDuration = (seconds: number): string => {
        const absSeconds = Math.abs(seconds);
        if (absSeconds < 60) {
            return `${Math.round(seconds)}s`;
        }
        const minutes = Math.floor(absSeconds / 60);
        const remainingSeconds = Math.round(absSeconds % 60);
        return `${minutes}m ${remainingSeconds}s`;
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
                underOneMinTrades: result.underOneMinTrades,
                underOneMinProfit: result.underOneMinProfit,
                totalPnL: result.totalPnL,
                adjustedPnL: result.adjustedPnL,
                dailyPnL: result.dailyPnL,
                highestProfitDay: result.highestProfitDay,
                consistency: result.consistency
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

                <div style={{
                    fontSize: '0.8rem',
                    color: '#F59E0B',
                    background: 'rgba(245, 158, 11, 0.1)',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    marginBottom: '12px',
                    border: '1px solid rgba(245, 158, 11, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}>
                    <span>⚠️</span>
                    <span><b>Disclaimer:</b> Some data may or may not be accurate. Please always verify results from official sources.</span>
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
                                background: 'rgba(239, 68, 68, 0.1)',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                marginBottom: '12px',
                                marginTop: '12px'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                    <span style={{ fontWeight: 500, color: '#F87171' }}>Gross Total P&L:</span>
                                    <span style={{ fontWeight: 600, color: stats.totalPnL >= 0 ? '#4ADE80' : '#F87171' }}>
                                        {stats.totalPnL >= 0 ? '+' : ''}{stats.totalPnL?.toFixed(2)}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                    <span style={{ fontWeight: 500, color: '#Fca5a5' }}>Deducted Profit ({"<"}1m Wins):</span>
                                    <span style={{ fontWeight: 600, color: '#EF4444' }}>
                                        -{stats.underOneMinProfit?.toFixed(2) || '0.00'}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(239, 68, 68, 0.3)', paddingTop: '8px', marginTop: '4px' }}>
                                    <span style={{ fontWeight: 600, color: '#F87171' }}>Adjusted Eligible P&L:</span>
                                    <span style={{ fontWeight: 700, color: stats.adjustedPnL >= 0 ? '#4ADE80' : '#F87171', fontSize: '1.05rem' }}>
                                        {stats.adjustedPnL >= 0 ? '+' : ''}{stats.adjustedPnL?.toFixed(2)}
                                    </span>
                                </div>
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
                                                        <td style={{ padding: '8px' }}>{trade.quantity.toFixed(2)}</td>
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

                        {stats.dailyPnL && stats.dailyPnL.length > 0 && (
                            <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                    <span style={{ fontWeight: 500 }}>📅 Daily Adjusted P&L:</span>
                                    <span style={{
                                        fontWeight: 600,
                                        color: stats.consistency <= 15 ? '#22C55E' : '#EF4444'
                                    }}>
                                        Consistency: {stats.consistency?.toFixed(1)}% 
                                        <span style={{ fontSize: '0.8rem', marginLeft: '4px' }}>
                                            {stats.consistency <= 15 ? '(Pass)' : '(Fail: <15%)'}
                                        </span>
                                    </span>
                                </div>
                                <div style={{ maxHeight: '180px', overflowY: 'auto' }}>
                                    <table style={{ width: '100%', fontSize: '0.85rem', borderCollapse: 'collapse' }}>
                                        <thead style={{ background: 'rgba(255,255,255,0.05)', position: 'sticky', top: 0 }}>
                                            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left' }}>
                                                <th style={{ padding: '6px' }}>Date</th>
                                                <th style={{ padding: '6px', textAlign: 'right' }}>Gross</th>
                                                <th style={{ padding: '6px', textAlign: 'right' }}>Deducted</th>
                                                <th style={{ padding: '6px', textAlign: 'right' }}>Adjusted P&L</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {stats.dailyPnL.map((day: any, idx: number) => (
                                                <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                    <td style={{ padding: '6px' }}>{day.date}</td>
                                                    <td style={{ padding: '6px', textAlign: 'right', color: day.gross >= 0 ? '#4ADE80' : '#F87171' }}>
                                                        {day.gross >= 0 ? '+' : ''}{day.gross.toFixed(2)}
                                                    </td>
                                                    <td style={{ padding: '6px', textAlign: 'right', color: '#EF4444' }}>
                                                        {day.deducted > 0 ? `-${day.deducted.toFixed(2)}` : '0.00'}
                                                    </td>
                                                    <td style={{ padding: '6px', textAlign: 'right', fontWeight: 600, color: day.adjusted >= 0 ? '#4ADE80' : '#F87171' }}>
                                                        {day.adjusted >= 0 ? '+' : ''}{day.adjusted.toFixed(2)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* Payout Status */}
                        {!payoutEligible && (
                            <div style={{
                                marginTop: '12px',
                                padding: '16px',
                                background: 'rgba(239,68,68,0.1)',
                                border: '1px solid #EF4444',
                                borderRadius: '12px',
                                color: '#EF4444',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px' }}>
                                    ⛔ PAYOUT REJECTED
                                </div>
                                <div style={{ fontSize: '0.95rem', marginBottom: '12px' }}>
                                    {underOneMinPercentage.toFixed(2)}% of trades are under 1 minute (limit is 10%)
                                </div>
                                <div style={{
                                    background: 'rgba(239, 68, 68, 0.2)',
                                    padding: '10px',
                                    borderRadius: '8px',
                                    fontWeight: 600,
                                    color: '#fff'
                                }}>
                                    💡 You need to complete {Math.max(0, Math.floor(10 * stats.underOneMinCount - stats.totalTrades + 1))} more trades (over 1 min duration) to become eligible.
                                </div>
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
                                        <div><b>{v.type}</b> ({v.count} trades in 3 min)</div>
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
                        <StatValue $isPositive={calendarStats.monthlyTotal >= 0}>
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
                        <DayCell key={index} $isToday={isToday} onClick={() => handleDayClick(date)}>
                            <DayNumber $isToday={isToday}>{date.getDate()}</DayNumber>
                            {dayData && (
                                <PnLAmount $isProfit={dayData.pnl >= 0}>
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
