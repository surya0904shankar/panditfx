import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Save, Target, TrendingUp, Settings, Filter } from 'lucide-react';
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

// Advanced HFT Configuration Interface
interface HFTConfig {
    // Time Windows (in seconds)
    hftTimeWindow: number;           // Default: 180 (3 minutes)
    roundTripTimeWindow: number;      // Default: 60 (1 minute)
    
    // Thresholds
    minTradesForHFTPattern: number;   // Default: 3
    maxRoundTripPercentage: number;    // Default: 10
    
    // Filters
    ignoreOrderTypes: string[];        // e.g., ['limit', 'stop_loss']
    includeOnlySymbols: string[];      // Empty array = all symbols
    excludeSymbols: string[];           // Symbols to exclude
    
    // Time Filters
    tradingStartHour: number;           // 0-23
    tradingEndHour: number;             // 0-23
    excludeWeekends: boolean;
    
    // Advanced Options
    detectScalping: boolean;            // Detect rapid entries/exits
    detectLayering: boolean;             // Detect order book layering
    sensitivityLevel: 'low' | 'medium' | 'high';
}

const CalendarPnLView: React.FC<CalendarPnLViewProps> = ({ pnlData, setPnlData }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [pnlInput, setPnlInput] = useState('');
    const [showSettings, setShowSettings] = useState(false);

    // HFT States
    const [jsonInput, setJsonInput] = useState('');
    const [hftResult, setHftResult] = useState<any[]>([]);
    const [hftError, setHftError] = useState('');
    const [underOneMinPercentage, setUnderOneMinPercentage] = useState<number>(0);
    const [payoutEligible, setPayoutEligible] = useState<boolean>(true);
    const [filteredTrades, setFilteredTrades] = useState<any[]>([]);
    const [stats, setStats] = useState<any>({});

    // Advanced HFT Configuration
    const [config, setConfig] = useState<HFTConfig>({
        hftTimeWindow: 180,
        roundTripTimeWindow: 60,
        minTradesForHFTPattern: 3,
        maxRoundTripPercentage: 10,
        ignoreOrderTypes: ['limit', 'stop_loss'],
        includeOnlySymbols: [],
        excludeSymbols: [],
        tradingStartHour: 0,
        tradingEndHour: 24,
        excludeWeekends: false,
        detectScalping: true,
        detectLayering: false,
        sensitivityLevel: 'medium'
    });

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

    // Advanced Filter Application
    const applyFilters = (orders: any[]) => {
        return orders.filter(order => {
            // Filter by order type
            if (config.ignoreOrderTypes.includes(order.order_type)) {
                return false;
            }

            // Filter by symbols
            if (config.includeOnlySymbols.length > 0 && 
                !config.includeOnlySymbols.includes(order.trading_pair)) {
                return false;
            }
            
            if (config.excludeSymbols.includes(order.trading_pair)) {
                return false;
            }

            // Time filtering
            const orderTime = new Date(order.created_at);
            const orderHour = orderTime.getHours();
            
            if (orderHour < config.tradingStartHour || orderHour >= config.tradingEndHour) {
                return false;
            }

            // Weekend filtering
            if (config.excludeWeekends) {
                const dayOfWeek = orderTime.getDay();
                if (dayOfWeek === 0 || dayOfWeek === 6) {
                    return false;
                }
            }

            return true;
        });
    };

    // Advanced HFT Detection with Multiple Strategies
    const detectHFTPatterns = (trades: any[]) => {
        const violations: any[] = [];
        const sensitivityMultipliers = {
            low: 1.5,
            medium: 1,
            high: 0.5
        };

        const multiplier = sensitivityMultipliers[config.sensitivityLevel];
        const adjustedTimeWindow = config.hftTimeWindow * 1000 * multiplier;
        const adjustedMinTrades = Math.floor(config.minTradesForHFTPattern / multiplier);

        // Strategy 1: Time-based clustering (original)
        for (let i = 0; i < trades.length; i++) {
            let windowTrades: any[] = [];

            for (let j = i; j < trades.length; j++) {
                let diff = trades[j].time - trades[i].time;
                if (diff <= adjustedTimeWindow) windowTrades.push(trades[j]);
                else break;
            }

            ["buy", "sell"].forEach((side) => {
                const sameSide = windowTrades.filter(t => t.side === side);
                if (sameSide.length >= adjustedMinTrades) {
                    violations.push({
                        type: `${side.toUpperCase()} HFT Pattern`,
                        strategy: 'time-clustering',
                        count: sameSide.length,
                        start: sameSide[0].timeStr,
                        end: sameSide[sameSide.length - 1].timeStr,
                        trades: sameSide
                    });
                }
            });
        }

        // Strategy 2: Scalping detection (if enabled)
        if (config.detectScalping) {
            for (let i = 0; i < trades.length - 1; i++) {
                for (let j = i + 1; j < trades.length; j++) {
                    if (trades[j].side !== trades[i].side) {
                        const timeDiff = trades[j].time - trades[i].time;
                        const scalpWindow = config.roundTripTimeWindow * 1000 * multiplier;
                        
                        if (timeDiff <= scalpWindow) {
                            violations.push({
                                type: 'SCALPING DETECTED',
                                strategy: 'scalping',
                                count: 2,
                                start: trades[i].timeStr,
                                end: trades[j].timeStr,
                                trades: [trades[i], trades[j]]
                            });
                            break;
                        }
                    }
                }
            }
        }

        // Strategy 3: Volume-based pattern detection
        const volumeByMinute: { [key: string]: number } = {};
        trades.forEach(trade => {
            const minute = new Date(trade.time).toISOString().slice(0, 16);
            volumeByMinute[minute] = (volumeByMinute[minute] || 0) + 1;
        });

        const highVolumeMinutes = Object.entries(volumeByMinute)
            .filter(([_, count]) => count > adjustedMinTrades * 2);

        if (highVolumeMinutes.length > 0) {
            violations.push({
                type: 'HIGH FREQUENCY VOLUME',
                strategy: 'volume-based',
                details: highVolumeMinutes.map(([minute, count]) => 
                    `${minute}: ${count} trades`
                )
            });
        }

        return violations;
    };

    // Calculate Trade Duration Statistics
    const calculateTradeDurations = (trades: any[]) => {
        const durations: number[] = [];
        const roundTrips: any[] = [];

        for (let i = 0; i < trades.length; i++) {
            for (let j = i + 1; j < trades.length; j++) {
                if (trades[j].side !== trades[i].side) {
                    const duration = (trades[j].time - trades[i].time) / 1000; // in seconds
                    
                    if (duration <= config.roundTripTimeWindow) {
                        durations.push(duration);
                        roundTrips.push({
                            entry: trades[i],
                            exit: trades[j],
                            duration
                        });
                    }
                    break; // Match with next opposite trade
                }
            }
        }

        return { durations, roundTrips };
    };

    // Main HFT Check Function
    const handleCheckHFT = () => {
        try {
            setHftError('');
            const parsed = JSON.parse(jsonInput);
            
            // Apply filters
            const filtered = applyFilters(parsed);
            setFilteredTrades(filtered);

            // Extract market orders for analysis
            const trades = filtered
                .filter(o => o.order_type === "market" && o.status === "filled")
                .map(o => ({
                    time: new Date(o.created_at).getTime(),
                    timeStr: new Date(o.created_at).toLocaleString(),
                    side: o.side.toLowerCase(),
                    id: o.order_id,
                    symbol: o.trading_pair,
                    price: o.price,
                    quantity: o.quantity
                }))
                .sort((a, b) => a.time - b.time);

            // Detect HFT patterns
            const violations = detectHFTPatterns(trades);
            
            // Calculate trade durations
            const { durations, roundTrips } = calculateTradeDurations(trades);
            
            // Calculate statistics
            const totalTrades = trades.length;
            const underOneMinCount = durations.length * 2; // Each round trip = 2 trades
            const underOneMinPercentage = totalTrades > 0 
                ? (underOneMinCount / totalTrades) * 100 
                : 0;

            // Determine payout eligibility
            const isPayoutEligible = underOneMinPercentage < config.maxRoundTripPercentage;

            // Calculate additional stats
            const avgDuration = durations.length > 0 
                ? durations.reduce((a, b) => a + b, 0) / durations.length 
                : 0;

            const maxDuration = durations.length > 0 ? Math.max(...durations) : 0;
            const minDuration = durations.length > 0 ? Math.min(...durations) : 0;

            setStats({
                totalTrades,
                filteredTrades: filtered.length,
                originalTrades: parsed.length,
                underOneMinCount,
                underOneMinPercentage,
                avgDuration: avgDuration.toFixed(1),
                maxDuration,
                minDuration,
                roundTrips: roundTrips.length
            });

            setHftResult(violations);
            setUnderOneMinPercentage(underOneMinPercentage);
            setPayoutEligible(isPayoutEligible);
            
        } catch (error) {
            setHftError('Invalid JSON ❌ ' + (error as Error).message);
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

            {/* Advanced HFT Checker with Settings */}
            <div style={{
                margin: '16px 0',
                padding: '16px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px'
            }}>
                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '16px'
                }}>
                    <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>🔍 Advanced HFT & Trade Duration Analyzer</span>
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
                    
                    <button
                        onClick={() => setShowSettings(!showSettings)}
                        style={{
                            padding: '6px 12px',
                            background: showSettings ? '#2563EB' : 'rgba(255,255,255,0.1)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}
                    >
                        <Settings size={16} />
                        {showSettings ? 'Hide Settings' : 'Advanced Settings'}
                    </button>
                </div>

                {/* Advanced Settings Panel */}
                {showSettings && (
                    <div style={{
                        marginBottom: '16px',
                        padding: '16px',
                        background: 'rgba(0,0,0,0.3)',
                        borderRadius: '8px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '16px'
                    }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '4px' }}>
                                HFT Time Window (seconds)
                            </label>
                            <input
                                type="number"
                                value={config.hftTimeWindow}
                                onChange={(e) => setConfig({...config, hftTimeWindow: parseInt(e.target.value)})}
                                style={{ width: '100%', padding: '6px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}
                            />
                        </div>
                        
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '4px' }}>
                                Round Trip Window (seconds)
                            </label>
                            <input
                                type="number"
                                value={config.roundTripTimeWindow}
                                onChange={(e) => setConfig({...config, roundTripTimeWindow: parseInt(e.target.value)})}
                                style={{ width: '100%', padding: '6px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '4px' }}>
                                Min Trades for HFT
                            </label>
                            <input
                                type="number"
                                value={config.minTradesForHFTPattern}
                                onChange={(e) => setConfig({...config, minTradesForHFTPattern: parseInt(e.target.value)})}
                                style={{ width: '100%', padding: '6px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '4px' }}>
                                Max Round Trip %
                            </label>
                            <input
                                type="number"
                                value={config.maxRoundTripPercentage}
                                onChange={(e) => setConfig({...config, maxRoundTripPercentage: parseInt(e.target.value)})}
                                style={{ width: '100%', padding: '6px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '4px' }}>
                                Sensitivity
                            </label>
                            <select
                                value={config.sensitivityLevel}
                                onChange={(e) => setConfig({...config, sensitivityLevel: e.target.value as 'low' | 'medium' | 'high'})}
                                style={{ width: '100%', padding: '6px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '4px' }}>
                                Trading Hours
                            </label>
                            <div style={{ display: 'flex', gap: '4px' }}>
                                <input
                                    type="number"
                                    min="0"
                                    max="23"
                                    value={config.tradingStartHour}
                                    onChange={(e) => setConfig({...config, tradingStartHour: parseInt(e.target.value)})}
                                    style={{ width: '45%', padding: '6px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}
                                    placeholder="Start"
                                />
                                <span style={{ color: '#888' }}>-</span>
                                <input
                                    type="number"
                                    min="1"
                                    max="24"
                                    value={config.tradingEndHour}
                                    onChange={(e) => setConfig({...config, tradingEndHour: parseInt(e.target.value)})}
                                    style={{ width: '45%', padding: '6px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}
                                    placeholder="End"
                                />
                            </div>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '4px' }}>
                                Ignore Order Types (comma separated)
                            </label>
                            <input
                                type="text"
                                value={config.ignoreOrderTypes.join(', ')}
                                onChange={(e) => setConfig({
                                    ...config, 
                                    ignoreOrderTypes: e.target.value.split(',').map(s => s.trim()).filter(s => s)
                                })}
                                style={{ width: '100%', padding: '6px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}
                                placeholder="limit, stop_loss"
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <input
                                    type="checkbox"
                                    checked={config.detectScalping}
                                    onChange={(e) => setConfig({...config, detectScalping: e.target.checked})}
                                />
                                Detect Scalping
                            </label>
                            
                            <label style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <input
                                    type="checkbox"
                                    checked={config.excludeWeekends}
                                    onChange={(e) => setConfig({...config, excludeWeekends: e.target.checked})}
                                />
                                Exclude Weekends
                            </label>
                        </div>
                    </div>
                )}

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

                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button onClick={handleCheckHFT} style={{
                        padding: '8px 16px',
                        background: '#2563EB',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '500'
                    }}>
                        Analyze Trades
                    </button>

                    {jsonInput && stats.originalTrades > 0 && (
                        <button style={{
                            padding: '8px 16px',
                            background: 'rgba(255,255,255,0.1)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: '500'
                        }}>
                            <Filter size={16} style={{ marginRight: '4px' }} />
                            Filtered: {stats.filteredTrades}/{stats.originalTrades}
                        </button>
                    )}
                </div>

                {hftError && <div style={{ color: '#EF4444', marginTop: '8px' }}>{hftError}</div>}

                {jsonInput && !hftError && stats.totalTrades > 0 && (
                    <>
                        {/* Summary Stats */}
                        <div style={{
                            marginTop: '16px',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                            gap: '12px'
                        }}>
                            <div style={{
                                padding: '12px',
                                background: 'rgba(0,0,0,0.3)',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <div style={{ fontSize: '0.85rem', color: '#888' }}>Total Trades</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{stats.totalTrades}</div>
                            </div>

                            <div style={{
                                padding: '12px',
                                background: 'rgba(0,0,0,0.3)',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <div style={{ fontSize: '0.85rem', color: '#888' }}>Round Trips</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{stats.roundTrips}</div>
                            </div>

                            <div style={{
                                padding: '12px',
                                background: 'rgba(0,0,0,0.3)',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <div style={{ fontSize: '0.85rem', color: '#888' }}>Avg Duration</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{stats.avgDuration}s</div>
                            </div>
                        </div>

                        {/* Under 1 Minute Trade Stats */}
                        <div style={{
                            marginTop: '16px',
                            padding: '12px',
                            background: 'rgba(0,0,0,0.3)',
                            borderRadius: '8px',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <span style={{ fontWeight: 500 }}>⏱️ Trades Under {config.roundTripTimeWindow}s:</span>
                                <span style={{
                                    fontWeight: 600,
                                    color: underOneMinPercentage < config.maxRoundTripPercentage ? '#22C55E' : '#EF4444'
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
                                    background: underOneMinPercentage < config.maxRoundTripPercentage ? '#22C55E' : '#EF4444',
                                    transition: 'width 0.3s ease'
                                }} />
                            </div>

                            <div style={{
                                fontSize: '0.9rem',
                                color: '#A1A1AA',
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}>
                                <span>Target: {'<'} {config.maxRoundTripPercentage}%</span>
                                <span>
                                    ({stats.underOneMinCount} of {stats.totalTrades} trades)
                                </span>
                            </div>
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
                                ⛔ PAYOUT REJECTED: {underOneMinPercentage.toFixed(2)}% of trades under {config.roundTripTimeWindow}s exceeds {config.maxRoundTripPercentage}% limit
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
                                            <div><b>{v.type}</b></div>
                                            <div style={{ fontSize: '0.8rem', color: '#888' }}>{v.strategy}</div>
                                        </div>
                                        
                                        {v.count && (
                                            <div style={{ fontSize: '0.9rem', marginTop: '4px' }}>
                                                {v.count} trades detected
                                            </div>
                                        )}
                                        
                                        {v.start && v.end && (
                                            <div style={{ fontSize: '0.85rem', color: '#A1A1AA', marginTop: '4px' }}>
                                                {v.start} → {v.end}
                                            </div>
                                        )}
                                        
                                        {v.details && (
                                            <div style={{ marginTop: '8px', fontSize: '0.85rem' }}>
                                                {v.details.map((d: string, idx: number) => (
                                                    <div key={idx} style={{ color: '#A1A1AA' }}>{d}</div>
                                                ))}
                                            </div>
                                        )}
                                        
                                        {v.trades && (
                                            <details style={{ marginTop: '8px' }}>
                                                <summary style={{ fontSize: '0.85rem', cursor: 'pointer', color: '#888' }}>
                                                    View {v.trades.length} trade details
                                                </summary>
                                                <div style={{ marginTop: '8px', fontSize: '0.8rem' }}>
                                                    {v.trades.map((t: any, idx: number) => (
                                                        <div key={idx} style={{ 
                                                            padding: '4px 0',
                                                            borderBottom: idx < v.trades.length - 1 ? '1px solid #333' : 'none'
                                                        }}>
                                                            ID: {t.id} | {t.side.toUpperCase()} | {t.symbol} | ${t.price?.toFixed(2)} | {t.timeStr}
                                                        </div>
                                                    ))}
                                                </div>
                                            </details>
                                        )}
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
                                ✅ No HFT Pattern Violations Detected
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
