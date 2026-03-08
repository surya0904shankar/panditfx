import React from 'react';
import { Trade } from '@/types';
import { Trash2, ZoomIn, FileText } from 'lucide-react';

interface TooltipProps {
    trade: Trade;
    imageUrls: Record<string, string>;
    deleteTrade: (id: string) => void;
    handleImageClick: (url: string) => void;
    position: { x: number, y: number };
    visible: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

const Tooltip: React.FC<TooltipProps> = ({
    trade,
    imageUrls,
    deleteTrade,
    handleImageClick,
    position,
    visible,
    onMouseEnter,
    onMouseLeave
}) => {
    if (!visible || !trade) return null;

    return (
        <div
            className="fixed z-50 pointer-events-none transition-opacity duration-200"
            style={{
                left: position.x,
                top: position.y,
                opacity: visible ? 1 : 0,
                transform: 'translate(-50%, 10px)'
            }}
        >
            <div
                className="pointer-events-auto w-[380px] bg-slate-900 border border-slate-700/50 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95"
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
            >
                <button
                    onClick={() => deleteTrade(trade.id)}
                    className="absolute top-3 right-3 p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors z-10"
                >
                    <Trash2 size={16} />
                </button>

                <div className={`
          px-4 py-3 border-b border-white/5 flex items-center gap-2 text-sm font-semibold
          ${trade.status === 'win' ? 'bg-emerald-500/10 text-emerald-400' :
                        trade.status === 'loss' ? 'bg-rose-500/10 text-rose-400' :
                            'bg-slate-500/10 text-slate-300'}
        `}>
                    <div className={`w-2 h-2 rounded-full ${trade.status === 'win' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' :
                            trade.status === 'loss' ? 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]' :
                                'bg-slate-400'
                        }`} />
                    {trade.status === 'win' ? 'Profitable Trade' :
                        trade.status === 'loss' ? 'Learning Experience' : 'Market Analysis'}
                    <span className="ml-[4px] opacity-70 font-normal">
                        • {trade.timestamp}
                    </span>
                </div>

                {trade.imageId && imageUrls[trade.imageId] && (
                    <div
                        onClick={() => handleImageClick(imageUrls[trade.imageId!])}
                        className="w-full h-[200px] relative group cursor-pointer overflow-hidden border-b border-white/5"
                    >
                        <img
                            src={imageUrls[trade.imageId]}
                            alt="Trade chart"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            onError={(e) => {
                                console.error('Error loading image in tooltip:', trade.imageId);
                                e.currentTarget.style.display = 'none';
                            }}
                        />
                        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                            <div className="flex items-center gap-1.5 text-white font-medium bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg border border-white/20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <ZoomIn size={16} />
                                <span className="text-sm">Click to expand</span>
                            </div>
                        </div>
                    </div>
                )}

                {trade.notes && (
                    <div className={`p-4 text-sm leading-relaxed text-slate-300 ${!trade.imageId ? 'bg-slate-800/30' : ''}`}>
                        <div className="flex items-start gap-2">
                            <div className={`mt-0.5 p-1 rounded-md ${trade.status === 'win' ? 'bg-emerald-500/10 text-emerald-400' :
                                    trade.status === 'loss' ? 'bg-rose-500/10 text-rose-400' :
                                        'bg-slate-500/10 text-slate-400'
                                }`}>
                                <FileText size={14} />
                            </div>
                            <span className="flex-1 whitespace-pre-wrap">{trade.notes}</span>
                        </div>
                    </div>
                )}

                {!trade.notes && !trade.imageId && (
                    <div className="text-center text-slate-400 italic text-sm p-10 bg-slate-800/30">
                        No additional notes or images for this trade
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tooltip;
