import React from 'react';
import { Trade } from '@/types';
import { Calendar, Zap } from 'lucide-react';
import {
    Table,
    TableRow,
    DateCell,
    BubblesContainer,
    BubbleWrapper,
    Bubble,
    TradeCount
} from './View.styles';

interface DashboardViewProps {
    recentDates: string[];
    getTradesForDate: (date: string) => Trade[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ recentDates, getTradesForDate }) => {
    return (
        <Table>
            {recentDates.map((date) => {
                const dateObj = new Date(date);
                const day = dateObj.getDate();
                const month = dateObj.toLocaleString('default', { month: 'short' });
                const isToday = date === new Date().toISOString().split('T')[0];

                const dateTrades = getTradesForDate(date);
                const emptySlots = 8 - dateTrades.length;

                return (
                    <TableRow key={date}>
                        <DateCell>
                            {isToday ? <Zap size={18} /> : <Calendar size={18} />}
                            {day} {month}
                        </DateCell>

                        <BubblesContainer>
                            {dateTrades.map((trade) => (
                                <BubbleWrapper key={trade.id}>
                                    <Bubble status={trade.status}>
                                        {trade.status === 'win' ? 'W' : trade.status === 'loss' ? 'L' : '-'}
                                    </Bubble>
                                </BubbleWrapper>
                            ))}

                            {Array.from({ length: Math.max(0, emptySlots) }).map((_, index) => (
                                <BubbleWrapper key={`empty-${index}`}>
                                    <Bubble status="none" />
                                </BubbleWrapper>
                            ))}
                        </BubblesContainer>

                        <TradeCount>
                            {dateTrades.length}/8
                        </TradeCount>
                    </TableRow>
                );
            })}
        </Table>
    );
};

export default DashboardView;
