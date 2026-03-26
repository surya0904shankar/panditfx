import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Save, Target, TrendingUp, History, Download, FileText } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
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

    const [activeTab, setActiveTab] = useState<'analysis' | 'history' | 'daily'>('analysis');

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
        /* console.log(requiredProfit, "requiredProfit")
        console.log(highestProfitDay, "highestProfitDay")
        console.log(totalProfit, "totalProfit")
        console.log(consistency, "consistency")
        console.log(monthlyDaysCount, "monthlyDaysCount")
        console.log(totalMonthlyPnL, "totalMonthlyPnL") */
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
    const formatDisplayTime = (timestamp: number) => {
        const d = new Date(timestamp);
        return d.toLocaleString('en-US', {
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }).replace(/\//g, '/').replace(',', ',');
    };

    const adjustTradingTime = (time: number) => {
        // Subtract 2 hours (2 * 60 * 60 * 1000 ms) for 2:00 AM UTC reset
        return new Date(time - 2 * 60 * 60 * 1000).toLocaleString();
    };

    const checkHFTRules = (orders: any[]) => {
        // Step 1: Get ALL filled orders with CORRECT execution timestamps
        // Use updated_at for execution time (especially important for stop loss fills)
        const filledOrders = orders
            .filter(o => o.status === "filled")
            .map(o => {
                // Ensure the date string is parsed as UTC if it doesn't specify a timezone
                const updatedAt = (o.updated_at && !o.updated_at.includes('Z') && !o.updated_at.includes('+')) 
                    ? o.updated_at.replace(' ', 'T') + 'Z' 
                    : o.updated_at;
                const createdAt = (o.created_at && !o.created_at.includes('Z') && !o.created_at.includes('+')) 
                    ? o.created_at.replace(' ', 'T') + 'Z' 
                    : o.created_at;

                return {
                    time: new Date(updatedAt).getTime(),
                    timeStr: formatDisplayTime(new Date(updatedAt).getTime()),
                    createdTime: new Date(createdAt).getTime(),
                    createdTimeStr: formatDisplayTime(new Date(createdAt).getTime()),
                    side: o.side.toLowerCase(),
                    id: o.order_id,
                    symbol: o.trading_pair,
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
                    entryTimeObj: entry.time,
                    entryCreatedTime: entry.createdTimeStr,
                    exitTime: exit.timeStr,
                    exitTimeObj: exit.time,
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
                    exitType: exit.order_type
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
                        entryTimeObj: entry.time,
                        entryCreatedTime: entry.createdTimeStr,
                        exitTime: bestMatch.timeStr,
                        exitTimeObj: bestMatch.time,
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
                        exitType: bestMatch.order_type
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

        // Step 4: Sort by latest first
        completedTrades.sort((a, b) => b.exitTimeObj - a.exitTimeObj);

        // Step 5: Calculate Daily Stats (using 2 AM UTC offset)
        const dailyStatsMap = new Map<string, any>();
        completedTrades.forEach(trade => {
            // Adjust the exit time by -2 hours UTC
            const tDate = new Date(trade.exitTimeObj - 2 * 60 * 60 * 1000);
            
            // CRITICAL: Use UTC getters to avoid local timezone shifting
            const y = tDate.getUTCFullYear();
            const m = tDate.getUTCMonth();
            const d = tDate.getUTCDate();
            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            const dateStr = `${monthNames[m]} ${String(d).padStart(2, '0')}, ${y}`;

            if (!dailyStatsMap.has(dateStr)) {
                dailyStatsMap.set(dateStr, {
                    date: dateStr,
                    netPnL: 0,
                    totalProfit: 0,
                    totalLoss: 0,
                    tradeCount: 0,
                    sortTime: new Date(y, m, d).getTime()
                });
            }

            const dayData = dailyStatsMap.get(dateStr);
            dayData.netPnL += trade.pnl;
            if (trade.pnl > 0) dayData.totalProfit += trade.pnl;
            else dayData.totalLoss += trade.pnl;
            dayData.tradeCount += 1;
        });

        const dailyStats = Array.from(dailyStatsMap.values())
            .sort((a, b) => b.sortTime - a.sortTime);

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
            dailyStats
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
            // Optional: Show loading state if JSON is huge?
            
            // Use setTimeout to allow UI to breathe before heavy calculation
            setTimeout(() => {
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
                    completedTrades: result.completedTrades,
                    dailyStats: result.dailyStats
                });
            }, 50);

        } catch (error) {
            setHftError('Invalid JSON ❌');
            setHftResult([]);
            setUnderOneMinPercentage(0);
            setPayoutEligible(true);
            setStats({});
        }
    };

    const downloadPDF = () => {
        try {
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.getWidth();
            
            // Title & Branding
            doc.setFontSize(24);
            doc.setTextColor(37, 99, 235); // Blue
            doc.text("Trading Performance Report", 14, 25);
            
            doc.setFontSize(10);
            doc.setTextColor(100);
            const reportDate = new Date().toLocaleString();
            doc.text(`Generated: ${reportDate}`, 14, 33);
            
            doc.setLineWidth(0.5);
            doc.setDrawColor(200, 200, 200);
            doc.line(14, 38, pageWidth - 14, 38);

            // Section 1: HFT Analysis Summary
            doc.setFontSize(18);
            doc.setTextColor(20, 20, 20);
            doc.text("HFT Analysis Summary", 14, 55);

            const summaryData = [
                ["Status", payoutEligible ? "ELIGIBLE" : "INELIGIBLE"],
                ["Total Trades", stats.totalTrades?.toString() || "0"],
                ["Under 1 Minute", `${stats.underOneMinCount} (${stats.underOneMinPercentage?.toFixed(2)}%)`],
                ["Total PnL", `$${stats.totalPnL?.toFixed(2) || "0.00"}`],
                ["Adjusted PnL", `$${stats.adjustedPnL?.toFixed(2) || "0.00"}`],
                ["Consistency Score", `${calendarStats.consistency?.toFixed(2)}%`]
            ];

            autoTable(doc, {
                startY: 62,
                head: [['Metric', 'Value']],
                body: summaryData,
                theme: 'striped',
                headStyles: { fillColor: [37, 99, 235], fontSize: 12 },
                styles: { fontSize: 11, cellPadding: 5 },
                columnStyles: {
                    1: { fontStyle: 'bold', textColor: [37, 99, 235] }
                }
            });

            // Section 2: Daily Stats
            const lastY = (doc as any).lastAutoTable.finalY || 100;
            doc.setFontSize(18);
            doc.text("Daily Performance", 14, lastY + 20);
            
            const dailyRows = (stats.dailyStats || []).map((day: any) => [
                day.date,
                `+$${day.totalProfit.toFixed(2)}`,
                `-$${Math.abs(day.totalLoss).toFixed(2)}`,
                `${day.netPnL >= 0 ? '+' : ''}$${day.netPnL.toFixed(2)}`
            ]);

            autoTable(doc, {
                startY: lastY + 27,
                head: [['Date', 'Profit', 'Loss', 'Net PnL']],
                body: dailyRows,
                theme: 'grid',
                headStyles: { fillColor: [55, 65, 81], fontSize: 11 },
                styles: { fontSize: 10, cellPadding: 4 },
                columnStyles: {
                    3: { fontStyle: 'bold' }
                }
            });

            // Section 3: Trade History
            doc.addPage();
            doc.setFontSize(18);
            doc.text("Full Trade History", 14, 20);

            const historyRows = (stats.completedTrades || []).map((t: any) => [
                t.symbol,
                t.side.toUpperCase(),
                t.timeStr, // User requested website format matching
                t.durationFormatted,
                (t.quantity * 0.01).toFixed(3),
                `${t.pnl >= 0 ? '+' : ''}${t.pnl.toFixed(2)}`
            ]);

            autoTable(doc, {
                startY: 28,
                head: [['Pair', 'Side', 'Time', 'Duration', 'Lots', 'PnL']],
                body: historyRows,
                theme: 'striped',
                headStyles: { fillColor: [37, 99, 235], fontSize: 9 },
                styles: { fontSize: 8, cellPadding: 3 },
                alternateRowStyles: { fillColor: [245, 247, 250] }
            });

            const fileName = `Trading_Report_${new Date().toISOString().split('T')[0]}.pdf`;
            doc.save(fileName);
        } catch (err) {
            console.error("PDF generation failed:", err);
            alert("Failed to generate PDF. Please check console for details.");
        }
    };

    // Auto-save logic with Debounce to prevent lag with large JSON
    useEffect(() => {
        const savedJson = localStorage.getItem('hftCheckerJson');
        if (savedJson && !jsonInput) {
            setJsonInput(savedJson);
        }
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (jsonInput) {
                localStorage.setItem('hftCheckerJson', jsonInput);
            }
        }, 1000); // Save after 1 second of inactivity

        return () => clearTimeout(timer);
    }, [jsonInput]);

    // Effect to trigger check AFTER initial load
    useEffect(() => {
        if (jsonInput && stats.totalTrades === undefined) {
             handleCheckHFT();
        }
    }, [jsonInput, stats.totalTrades]);

    const todayStr = formatDateStr(new Date());
    const calendarStats = useMemo(() => calculateStats(), [pnlData, currentDate]);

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
                
                
                {jsonInput && !hftError && stats.totalTrades > 0 && (
                    <div style={{
                        marginTop: '16px',
                        display: 'flex',
                        gap: '4px',
                        background: 'rgba(0,0,0,0.2)',
                        padding: '4px',
                        borderRadius: '8px',
                        width: 'fit-content',
                        border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <button 
                            onClick={() => setActiveTab('analysis')}
                            style={{
                                padding: '8px 20px',
                                borderRadius: '6px',
                                border: 'none',
                                background: activeTab === 'analysis' ? '#2563EB' : 'transparent',
                                color: activeTab === 'analysis' ? '#fff' : '#A1A1AA',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                transition: 'all 0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <TrendingUp size={16} />
                            HFT Analysis
                        </button>
                        <button 
                            onClick={() => setActiveTab('history')}
                            style={{
                                padding: '8px 20px',
                                borderRadius: '6px',
                                border: 'none',
                                background: activeTab === 'history' ? '#2563EB' : 'transparent',
                                color: activeTab === 'history' ? '#fff' : '#A1A1AA',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                transition: 'all 0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <History size={16} />
                            Trade History
                        </button>
                        <button 
                            onClick={() => setActiveTab('daily')}
                            style={{
                                padding: '8px 20px',
                                borderRadius: '6px',
                                border: 'none',
                                background: activeTab === 'daily' ? '#2563EB' : 'transparent',
                                color: activeTab === 'daily' ? '#fff' : '#A1A1AA',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                transition: 'all 0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <Target size={16} />
                            Daily Stats
                        </button>

                        <div style={{ flex: 1 }} />

                        <button 
                            onClick={downloadPDF}
                            style={{
                                padding: '8px 20px',
                                borderRadius: '6px',
                                border: '1px solid #2563EB',
                                background: 'rgba(37, 99, 235, 0.1)',
                                color: '#60A5FA',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                transition: 'all 0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(37, 99, 235, 0.2)'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(37, 99, 235, 0.1)'}
                        >
                            <Download size={16} />
                            Download PDF
                        </button>
                    </div>
                )}

                {hftError && <div style={{ color: '#EF4444', marginTop: '8px' }}>{hftError}</div>}

                {jsonInput && !hftError && stats.totalTrades > 0 && (
                    <>
                        {/* Tab Content: Analysis */}
                        {activeTab === 'analysis' && (
                            <div style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
                                {/* HFT Results first */}
                                {hftResult.length > 0 ? (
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
                                ) : (
                                    <div style={{
                                        color: '#22C55E',
                                        marginTop: '12px',
                                        padding: '12px',
                                        background: 'rgba(34,197,94,0.1)',
                                        borderRadius: '8px',
                                        textAlign: 'center',
                                        border: '1px solid rgba(34,197,94,0.2)'
                                    }}>
                                        ✅ No HFT Pattern Violations
                                    </div>
                                )}

                                {/* Under 1 Minute Trade Stats */}
                                <div style={{
                                    marginTop: '16px',
                                    padding: '16px',
                                    background: 'rgba(0,0,0,0.3)',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255,255,255,0.1)'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                        <span style={{ fontWeight: 500, color: '#A1A1AA' }}>⏱️ Trades Under 1 Minute:</span>
                                        <span style={{
                                            fontWeight: 700,
                                            fontSize: '1.2rem',
                                            color: underOneMinPercentage < 10 ? '#22C55E' : '#EF4444'
                                        }}>
                                            {underOneMinPercentage.toFixed(2)}%
                                        </span>
                                    </div>

                                    <div style={{
                                        background: 'rgba(0, 0, 0, 0.4)',
                                        padding: '16px',
                                        borderRadius: '12px',
                                        border: '1px solid rgba(255, 255, 255, 0.05)',
                                        marginBottom: '12px',
                                        marginTop: '12px'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                            <span style={{ color: '#A1A1AA' }}>Gross Total P&L:</span>
                                            <span style={{ fontWeight: 600, color: stats.totalPnL >= 0 ? '#4ADE80' : '#F87171' }}>
                                                {stats.totalPnL >= 0 ? '+' : ''}{stats.totalPnL?.toFixed(2)}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                            <span style={{ color: '#A1A1AA' }}>Deducted Profit ({"<"}1m Wins):</span>
                                            <span style={{ fontWeight: 600, color: '#EF4444' }}>
                                                -{stats.underOneMinProfit?.toFixed(2) || '0.00'}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '12px', marginTop: '8px' }}>
                                            <span style={{ fontWeight: 600, color: '#fff' }}>Adjusted Eligible P&L:</span>
                                            <span style={{ fontWeight: 800, color: stats.adjustedPnL >= 0 ? '#4ADE80' : '#F87171', fontSize: '1.2rem' }}>
                                                {stats.adjustedPnL >= 0 ? '+' : ''}{stats.adjustedPnL?.toFixed(2)}
                                            </span>
                                        </div>
                                    </div>

                                    <div style={{
                                        width: '100%',
                                        height: '10px',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '5px',
                                        overflow: 'hidden',
                                        marginBottom: '8px'
                                    }}>
                                        <div style={{
                                            width: `${Math.min(underOneMinPercentage, 100)}%`,
                                            height: '100%',
                                            background: underOneMinPercentage < 10 ? '#22C55E' : '#EF4444',
                                            transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                                        }} />
                                    </div>

                                    <div style={{
                                        fontSize: '0.9rem',
                                        color: '#71717A',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        marginBottom: '16px'
                                    }}>
                                        <span>Limit: {'<'}10%</span>
                                        <span>
                                            {stats.underOneMinCount} of {stats.totalTrades} trades
                                        </span>
                                    </div>

                                    {stats.underOneMinCount > 0 && (
                                        <details style={{ marginTop: '12px' }}>
                                            <summary style={{ 
                                                fontSize: '0.85rem', 
                                                cursor: 'pointer', 
                                                color: '#60A5FA',
                                                fontWeight: 600,
                                                listStyle: 'none',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px'
                                            }}>
                                                <TrendingUp size={14} />
                                                Click here to see which trades are under 1 min
                                            </summary>
                                            <div style={{ 
                                                marginTop: '12px', 
                                                fontSize: '0.8rem', 
                                                background: 'rgba(0,0,0,0.3)', 
                                                borderRadius: '8px', 
                                                overflow: 'hidden',
                                                border: '1px solid rgba(255,255,255,0.05)'
                                            }}>
                                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                                    <thead style={{ background: 'rgba(255,255,255,0.05)' }}>
                                                        <tr>
                                                            <th style={{ padding: '8px', textAlign: 'left', color: '#A1A1AA' }}>Pair</th>
                                                            <th style={{ padding: '8px', textAlign: 'left', color: '#A1A1AA' }}>Duration</th>
                                                            <th style={{ padding: '8px', textAlign: 'left', color: '#A1A1AA' }}>Lots</th>
                                                            <th style={{ padding: '8px', textAlign: 'right', color: '#A1A1AA' }}>PnL</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {stats.underOneMinTrades?.map((t: any, idx: number) => (
                                                            <tr key={idx} style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                                                <td style={{ padding: '8px', color: '#fff' }}>{t.symbol}</td>
                                                                <td style={{ padding: '8px', color: '#F87171' }}>{Math.round(t.durationSeconds)}s</td>
                                                                <td style={{ padding: '8px', color: '#fff' }}>{(t.quantity * 0.01).toFixed(3)}</td>
                                                                <td style={{ padding: '8px', textAlign: 'right', color: t.pnl >= 0 ? '#4ADE80' : '#F87171', fontWeight: 600 }}>
                                                                    {t.pnl >= 0 ? '+' : ''}{t.pnl.toFixed(2)}
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </details>
                                    )}
                                </div>

                                {/* Payout Status */}
                                {jsonInput && stats.totalTrades > 0 && (
                                    <div style={{
                                        marginTop: '16px',
                                        padding: '20px',
                                        background: !payoutEligible ? 'rgba(239, 68, 68, 0.08)' : 'rgba(34, 197, 94, 0.08)',
                                        border: `1px solid ${!payoutEligible ? '#EF4444' : '#22C55E'}`,
                                        borderRadius: '16px',
                                        textAlign: 'center'
                                    }}>
                                        <div style={{ 
                                            fontWeight: 800, 
                                            fontSize: '1.25rem', 
                                            marginBottom: '8px',
                                            color: !payoutEligible ? '#EF4444' : '#22C55E' 
                                        }}>
                                            {!payoutEligible ? '⛔ PAYOUT REJECTED' : '✅ PAYOUT ELIGIBLE'}
                                        </div>
                                        <div style={{ fontSize: '1rem', color: '#A1A1AA', marginBottom: '16px' }}>
                                            {!payoutEligible 
                                                ? `${underOneMinPercentage.toFixed(2)}% of trades are under 1 minute (limit is 10%)`
                                                : `Your trades duration consistency is within the required limits.`}
                                        </div>
                                        {!payoutEligible && (
                                            <div style={{
                                                background: 'rgba(239, 68, 68, 0.15)',
                                                padding: '12px',
                                                borderRadius: '10px',
                                                fontWeight: 600,
                                                color: '#fff',
                                                fontSize: '0.95rem'
                                            }}>
                                                💡 Need {Math.max(0, Math.floor(10 * stats.underOneMinCount - stats.totalTrades + 1))} more trades ({">"}1m) to become eligible.
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Tab Content: History */}
                        {activeTab === 'history' && (
                            <div style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
                                <div style={{
                                    marginTop: '16px',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    background: 'rgba(0,0,0,0.2)'
                                }}>
                                    <div style={{
                                        background: 'rgba(37, 99, 235, 0.1)',
                                        padding: '16px',
                                        fontWeight: 700,
                                        fontSize: '1rem',
                                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        color: '#60A5FA'
                                    }}>
                                        <History size={18} />
                                        Full Trading History ({stats.completedTrades?.length || 0} Trades)
                                    </div>
                                    <div style={{
                                        maxHeight: '500px',
                                        overflowY: 'auto'
                                    }}>
                                        <table style={{
                                            width: '100%',
                                            borderCollapse: 'collapse',
                                            fontSize: '0.9rem'
                                        }}>
                                            <thead style={{
                                                background: 'rgba(0,0,0,0.5)',
                                                position: 'sticky',
                                                top: 0,
                                                zIndex: 1
                                            }}>
                                                <tr>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>Pair</th>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>Side</th>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>Open Time</th>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>Close Time</th>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>Duration</th>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>Lots</th>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>P&L</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {stats.completedTrades?.map((trade: any, index: number) => (
                                                    <tr key={index} style={{
                                                        borderTop: '1px solid rgba(255,255,255,0.05)',
                                                        background: index % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                                                        transition: 'background 0.2s'
                                                    }}>
                                                        <td style={{ padding: '12px 10px', fontWeight: 600, color: '#fff' }}>{trade.symbol}</td>
                                                        <td style={{ padding: '12px 10px' }}>
                                                            <span style={{
                                                                color: trade.side === 'BUY' ? '#4ADE80' : '#F87171',
                                                                fontWeight: 700,
                                                                fontSize: '0.75rem',
                                                                background: trade.side === 'BUY' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(248, 113, 113, 0.1)',
                                                                padding: '4px 8px',
                                                                borderRadius: '6px',
                                                                textTransform: 'uppercase'
                                                            }}>
                                                                {trade.side}
                                                            </span>
                                                        </td>
                                                        <td style={{ padding: '12px 10px', color: '#A1A1AA', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                                                            {trade.entryTime}
                                                        </td>
                                                        <td style={{ padding: '12px 10px', color: '#A1A1AA', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                                                            {trade.exitTime}
                                                        </td>
                                                        <td style={{ padding: '12px 10px', color: '#fff' }}>
                                                            {trade.durationFormatted}
                                                        </td>
                                                        <td style={{ padding: '12px 10px', color: '#fff', fontWeight: 500 }}>
                                                            {(trade.quantity * 0.01).toFixed(3)}
                                                        </td>
                                                        <td style={{
                                                            padding: '12px 10px',
                                                            color: trade.pnl >= 0 ? '#4ADE80' : '#F87171',
                                                            fontWeight: 800,
                                                            fontSize: '1rem'
                                                        }}>
                                                            {trade.pnl >= 0 ? '+' : ''}{trade.pnl.toFixed(2)}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Tab Content: Daily Stats */}
                        {activeTab === 'daily' && (
                            <div style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
                                <div style={{
                                    marginTop: '16px',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    background: 'rgba(0,0,0,0.2)'
                                }}>
                                    <div style={{
                                        background: 'rgba(37, 99, 235, 0.1)',
                                        padding: '16px',
                                        fontWeight: 700,
                                        fontSize: '1rem',
                                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        color: '#60A5FA'
                                    }}>
                                        <Target size={18} />
                                        Daily Stats (Net Profit / Loss / Net P&L)
                                    </div>
                                    <div style={{
                                        maxHeight: '500px',
                                        overflowY: 'auto'
                                    }}>
                                        <table style={{
                                            width: '100%',
                                            borderCollapse: 'collapse',
                                            fontSize: '0.9rem'
                                        }}>
                                            <thead style={{
                                                background: 'rgba(0,0,0,0.5)',
                                                position: 'sticky',
                                                top: 0,
                                                zIndex: 1
                                            }}>
                                                <tr>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>Date (Trading Day)</th>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>Net Profit</th>
                                                    <th style={{ padding: '12px 10px', textAlign: 'left', color: '#A1A1AA', fontWeight: 600 }}>Net Loss</th>
                                                    <th style={{ padding: '12px 10px', textAlign: 'right', color: '#A1A1AA', fontWeight: 600 }}>Total Net P&L</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {stats.dailyStats?.map((day: any, index: number) => (
                                                    <tr key={index} style={{
                                                        borderTop: '1px solid rgba(255,255,255,0.05)',
                                                        background: index % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                                                        transition: 'background 0.2s'
                                                    }}>
                                                        <td style={{ padding: '12px 10px', fontWeight: 600, color: '#fff' }}>{day.date}</td>
                                                        <td style={{ padding: '12px 10px', color: '#4ADE80', fontWeight: 500 }}>
                                                            {day.totalProfit > 0 ? '+' : ''}{day.totalProfit.toFixed(2)}
                                                        </td>
                                                        <td style={{ padding: '12px 10px', color: '#F87171', fontWeight: 500 }}>
                                                            {day.totalLoss.toFixed(2)}
                                                        </td>
                                                        <td style={{ 
                                                            padding: '12px 10px', 
                                                            textAlign: 'right', 
                                                            fontWeight: 700,
                                                            color: day.netPnL >= 0 ? '#4ADE80' : '#F87171'
                                                        }}>
                                                            {day.netPnL >= 0 ? '+' : ''}{day.netPnL.toFixed(2)}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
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
                            {calendarStats.consistency <= 15 ? '(Pass)' : '(Target: {"<"}15%)'}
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
