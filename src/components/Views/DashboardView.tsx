import React, { useEffect, useState } from 'react';
import { Copy, Star, Award, X, ArrowLeft, ChevronDown, Heart, MessageSquare, ShoppingCart, Download } from 'lucide-react';
import {
    ComparisonTableWrapper,
    ComparisonTable,
    ComparisonTableHeader,
    ComparisonHeaderTh,
    ComparisonTableRow,
    ComparisonTableTd,
    ComparisonMobileList,
    ComparisonMobileCard,
    ComparisonMobileTopRow,
    ComparisonMobileMeta,
    ComparisonMobileActions,
    FirmCell,
    FirmLogoContainer,
    RankingBadge,
    ActionLink,
    PromoBox,
    DiscountTag,
    CodeBtn
} from './View.styles';
import writeText from '../../lib/utils/clipboard';

const GoldTrophy = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.3438 12.7455C18.8277 12.7455 19.9902 12.2625 20.8026 11.3102C22.2954 9.55972 21.9761 6.87509 21.9607 6.76172L21.8859 6.16992H18.4446V7.53038H20.6793C20.6771 8.27183 20.5516 9.54839 19.8075 10.4168C19.257 11.0585 18.4292 11.385 17.3438 11.385V12.7455Z" fill="#F19824" />
        <path d="M6.55546 12.7455C5.07152 12.7455 3.90902 12.2625 3.09659 11.3102C1.60163 9.55972 1.92308 6.87509 1.93629 6.76172L2.01115 6.16992H5.45241V7.53038H3.21988C3.22209 8.27183 3.34758 9.54839 4.09176 10.4168C4.64218 11.0585 5.47002 11.385 6.55546 11.385V12.7455Z" fill="#F19824" />
        <circle cx="12" cy="9" r="6" fill="#fbbf24" />
    </svg>
);

const SilverTrophy = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="9" r="6" fill="#94a3b8" />
    </svg>
);

const BronzeTrophy = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="9" r="6" fill="#b45309" />
    </svg>
);

interface Firm {
    rank: number;
    rankType: 'gold' | 'silver' | 'bronze' | 'none';
    name: string;
    logo: string;
    rating: number;
    reviewCount: number;
    ceo: string;
    country: string;
    dateCreated: string;
    yearsInOperation: number;
    overview: string;
    instruments: string[];
    leverage: Array<{ asset: string; value: string }>;
    consistencyRules: string[];
    promo: { discount: string; code: string };
    link: string;
    rules: string[];
}

const DashboardView: React.FC = () => {
    const [selectedFirm, setSelectedFirm] = useState<Firm | null>(null);
    const [activeTab, setActiveTab] = useState<'overview' | 'rules' | 'leverage'>('overview');
    const [showExtensionBanner, setShowExtensionBanner] = useState(true);

    const dismissExtensionBanner = () => {
        setShowExtensionBanner(false);
    };

    useEffect(() => {
        if (!selectedFirm) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelectedFirm(null);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedFirm]);

    const handleCopy = async (text: string) => {
        try {
            await writeText(text);
            alert(`Copied code: ${text}`);
        } catch (err) {
            // eslint-disable-next-line no-alert
            alert(`Could not copy to clipboard. Please copy manually: ${text}`);
        }
    };

    const firms: Firm[] = [
        {
            rank: 1,
            rankType: 'gold',
            name: 'FundingPips',
            logo: 'https://media.propfirmmatch.com/system/b5filxasbwwrg110uhxvgv4v/675854fe6df8f98dc09b6caf_FundingPips-Logotype.svg',
            rating: 4.3,
            reviewCount: 1078,
            ceo: 'Khaled Ayesh',
            country: 'AE',
            dateCreated: 'Nov 2022',
            yearsInOperation: 3,
            overview: 'FundingPips is a modern prop platform with instant and challenge-style accounts, broad instrument support, and active payout cycles.',
            instruments: ['FX', 'Metals', 'Indices', 'Energy', 'Crypto'],
            leverage: [
                { asset: 'FX', value: '1:100' },
                { asset: 'Metals', value: '1:50' },
                { asset: 'Indices', value: '1:50' },
                { asset: 'Energy', value: '1:50' },
                { asset: 'Crypto', value: '1:2' },
            ],
            consistencyRules: [
                'One-day gains should stay within consistency thresholds for payout eligibility.',
                'Avoid oversized risk spikes relative to prior trading behavior.',
                'Maintain stable execution quality and rule-compliant trade management.',
            ],
            promo: { discount: '20%', code: '05C7A03E' },
            link: '/thefundingpips',
            rules: [
                'Complete the challenge in the allowed trading period.',
                'Respect maximum daily loss and overall drawdown limits.',
                'Use consistent risk and avoid prohibited high-frequency abuse.'
            ]
        },
        {
            rank: 2,
            rankType: 'silver',
            name: 'The5ers',
            logo: 'https://media.propfirmmatch.com/user_2s2hlBXYjq3Z0JvbQ39DazaaarZ/d0tfly4u6umzlf9ti03joqhz/jadjbsw5o3buct9yk1zmcfxu.svg',
            rating: 4.7,
            reviewCount: 842,
            ceo: 'Gil Ben Hur',
            country: 'IL',
            dateCreated: '2016',
            yearsInOperation: 10,
            overview: 'The5ers is focused on long-term funded trading with progressive scaling models and strict risk discipline.',
            instruments: ['FX', 'Metals', 'Indices'],
            leverage: [
                { asset: 'FX', value: '1:100' },
                { asset: 'Metals', value: '1:50' },
                { asset: 'Indices', value: '1:20' },
            ],
            consistencyRules: [
                'Risk should remain proportional to account stage and target profile.',
                'No strategy behavior considered execution-abusive by platform terms.',
                'Payout requests must meet minimum activity and consistency conditions.',
            ],
            promo: { discount: '10%', code: 'JX4ON2H' },
            link: '/the5ers',
            rules: [
                'Follow account size-specific lot and leverage limits.',
                'No account sharing or copy-trading from restricted sources.',
                'Hold positions responsibly over news events per policy.'
            ]
        },
        {
            rank: 3,
            rankType: 'bronze',
            name: 'XM',
            logo: 'https://media.propfirmmatch.com/user_2s52JelP7NsVT2WTM72aXmiLnJm/k69j70if1eyou2lsfikaphc9/ukleiv6mxkw996z63w878s0g.svg',
            rating: 4.3,
            reviewCount: 560,
            ceo: 'Trading Operations Team',
            country: 'CY',
            dateCreated: '2009',
            yearsInOperation: 17,
            overview: 'XM offers broad market access, established infrastructure, and account models suited to discretionary and systematic traders.',
            instruments: ['FX', 'Metals', 'Indices', 'Commodities', 'Crypto CFDs'],
            leverage: [
                { asset: 'FX', value: '1:1000' },
                { asset: 'Metals', value: '1:100' },
                { asset: 'Indices', value: '1:100' },
                { asset: 'Commodities', value: '1:50' },
                { asset: 'Crypto CFDs', value: '1:5' },
            ],
            consistencyRules: [
                'Margin exposure should remain under account risk controls.',
                'Strategy changes should be gradual and documented in your journal.',
                'Avoid event-driven overleveraging around major macro releases.',
            ],
            promo: { discount: '40%', code: '3HXD4' },
            link: '/XM',
            rules: [
                'Trade only instruments available under your account type.',
                'Keep margin usage under control to avoid forced liquidation.',
                'Verify spread and session conditions before high-impact entries.'
            ]
        },
        
        {
            rank: 4,
            rankType: 'none',
            name: 'Quotex',
            logo: 'https://images.seeklogo.com/logo-png/43/1/quotex-io-logo-png_seeklogo-431725.png', // Placeholder
            rating: 4.4,
            reviewCount: 420,
            ceo: 'Platform Team',
            country: 'SC',
            dateCreated: '2019',
            yearsInOperation: 7,
            overview: 'Quotex focuses on streamlined interface execution and fast-paced option-style participation.',
            instruments: ['FX Options', 'Crypto Options', 'Commodities', 'Indices'],
            leverage: [
                { asset: 'FX Options', value: 'N/A' },
                { asset: 'Crypto Options', value: 'N/A' },
                { asset: 'Commodities', value: 'N/A' },
                { asset: 'Indices', value: 'N/A' },
            ],
            consistencyRules: [
                'Preserve consistent position sizing across sessions.',
                'Avoid repeated over-concentration in one market direction.',
                'Use predefined session loss caps to control downside.',
            ],
            promo: { discount: '20%', code: 'VPzYwi77sa' },
            link: '/quotex',
            rules: [
                'Use only approved regions and account verification details.',
                'Review payout percentages before placing option positions.',
                'Avoid overexposure by limiting consecutive same-direction entries.'
            ]
        }
    ];

    return (
        <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
            {showExtensionBanner && (
                <div style={{
                    position: 'relative',
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(14, 165, 233, 0.1) 50%, rgba(2, 6, 23, 0.4) 100%)',
                    border: '1px solid rgba(59, 130, 246, 0.25)',
                    borderRadius: '20px',
                    padding: '24px 32px',
                    marginBottom: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '24px',
                    flexWrap: 'wrap',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                }}>
                    <button 
                        type="button"
                        onClick={dismissExtensionBanner}
                        style={{
                            position: 'absolute',
                            top: '12px',
                            right: '12px',
                            background: 'transparent',
                            border: 'none',
                            color: 'rgba(255, 255, 255, 0.4)',
                            cursor: 'pointer',
                            padding: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '50%',
                            transition: 'all 0.2s ease',
                        }}
                        aria-label="Dismiss banner"
                    >
                        <X size={16} />
                    </button>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: '1 1 400px' }}>
                        <div style={{
                            width: '54px',
                            height: '54px',
                            borderRadius: '16px',
                            background: 'linear-gradient(135deg, #3b82f6 0%, #0ea5e9 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
                            flexShrink: 0
                        }}>
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C16.9706 2 21 6.02944 21 11C21 11.3411 20.981 11.6778 20.944 12.009L12 12L12.0022 12.0044L7.5 4.20577C8.82524 2.81232 10.3121 2 12 2ZM20.944 12.009C20.4076 16.8523 16.5161 20.6973 11.666 20.991C10.7408 21.047 9.82772 20.9318 8.96472 20.6698L13.4641 12.8756L20.944 12.009ZM7.5 4.20577L12 12L7.5 19.7942C4.80211 18.2366 3 15.3284 3 11C3 7.89278 4.71765 5.18685 7.5 4.20577ZM12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8Z" fill="white"/>
                            </svg>
                        </div>
                        <div>
                            <h3 style={{ color: 'white', margin: '0 0 6px', fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                Futures Lot & Risk Calculator Extension
                                <span style={{
                                    fontSize: '0.72rem',
                                    fontWeight: 600,
                                    background: 'rgba(251, 191, 36, 0.12)',
                                    color: '#fbbf24',
                                    padding: '2px 8px',
                                    borderRadius: '999px',
                                    border: '1px solid rgba(251, 191, 36, 0.25)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.04em'
                                }}>
                                    Coming Soon
                                </span>
                            </h3>
                            <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '0.9rem', lineHeight: '1.4' }}>
                                Calculate lot sizes and manage risk for futures prop firms directly from your browser.
                            </p>
                        </div>
                    </div>

                    <div 
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            background: 'rgba(255, 255, 255, 0.06)',
                            color: 'rgba(255, 255, 255, 0.5)',
                            padding: '12px 24px',
                            borderRadius: '12px',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            cursor: 'default',
                            boxShadow: 'none',
                        }}
                    >
                        <span>Coming Soon</span>
                        <Download size={16} strokeWidth={2.5} />
                    </div>
                </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <Award size={24} color="#3b82f6" />
                <h2 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Top Trading Platforms</h2>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '32px', fontSize: '0.95rem' }}>Verified partners with exclusive discount codes.</p>

            <ComparisonTableWrapper>
                <ComparisonTable style={{ minWidth: 'unset' }}>
                    <ComparisonTableHeader>
                        <tr>
                            <ComparisonHeaderTh>Platform</ComparisonHeaderTh>
                            <ComparisonHeaderTh>Discount</ComparisonHeaderTh>
                            <ComparisonHeaderTh>Rating</ComparisonHeaderTh>
                            <ComparisonHeaderTh style={{ textAlign: 'center' }}>Action</ComparisonHeaderTh>
                        </tr>
                    </ComparisonTableHeader>
                    <tbody>
                        {firms.map((firm) => (
                            <ComparisonTableRow key={firm.rank} $rankType={firm.rankType}>
                                <ComparisonTableTd data-label="Prop Firm">
                                    <FirmCell>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '20px', display: 'flex', justifyContent: 'center' }}>
                                                {firm.rankType === 'gold' && <GoldTrophy />}
                                                {firm.rankType === 'silver' && <SilverTrophy />}
                                                {firm.rankType === 'bronze' && <BronzeTrophy />}
                                                {firm.rankType === 'none' && <span style={{ color: 'rgba(255,255,255,0.2)', fontWeight: 800, fontSize: '0.8rem' }}>{firm.rank}</span>}
                                            </div>
                                            <FirmLogoContainer style={{ width: '36px', height: '36px' }}>
                                                <img src={firm.logo} alt={firm.name} />
                                            </FirmLogoContainer>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSelectedFirm(firm);
                                                    setActiveTab('overview');
                                                }}
                                                style={{
                                                    fontWeight: 700,
                                                    color: 'white',
                                                    fontSize: '0.95rem',
                                                    background: 'transparent',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    padding: 0,
                                                    textAlign: 'left',
                                                }}
                                                title={`View ${firm.name} rules`}
                                            >
                                                {firm.name}
                                            </button>
                                        </div>
                                    </FirmCell>
                                </ComparisonTableTd>
                                <ComparisonTableTd data-label="Discount">
                                    <PromoBox style={{ height: '32px', width: 'fit-content' }}>
                                        <DiscountTag style={{ fontSize: '0.7rem' }}>{firm.promo.discount} OFF</DiscountTag>
                                        <CodeBtn onClick={() => handleCopy(firm.promo.code)} title="Click to copy">
                                            {firm.promo.code}
                                            <Copy size={12} color="rgba(255,255,255,0.4)" />
                                        </CodeBtn>
                                    </PromoBox>
                                </ComparisonTableTd>
                                <ComparisonTableTd data-label="Rating">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <div style={{ display: 'flex', gap: '1px' }}>
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={10} fill={i < Math.floor(firm.rating) ? "#fbbf24" : "transparent"} color={i < Math.floor(firm.rating) ? "#fbbf24" : "rgba(255,255,255,0.1)"} />
                                            ))}
                                        </div>
                                        <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.85rem' }}>{firm.rating}</span>
                                    </div>
                                </ComparisonTableTd>
                                <ComparisonTableTd data-label="Action" style={{ textAlign: 'center' }}>
                                    <ActionLink href={firm.link} target="_blank" rel="noopener noreferrer" style={{ padding: '8px 24px', fontSize: '0.8rem' }}>
                                        Visit Site
                                    </ActionLink>
                                </ComparisonTableTd>
                            </ComparisonTableRow>
                        ))}
                    </tbody>
                </ComparisonTable>
            </ComparisonTableWrapper>

            <ComparisonMobileList>
                {firms.map((firm) => (
                    <ComparisonMobileCard key={firm.rank} $rankType={firm.rankType}>
                        <ComparisonMobileTopRow>
                            <FirmCell>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '20px', display: 'flex', justifyContent: 'center' }}>
                                        {firm.rankType === 'gold' && <GoldTrophy />}
                                        {firm.rankType === 'silver' && <SilverTrophy />}
                                        {firm.rankType === 'bronze' && <BronzeTrophy />}
                                        {firm.rankType === 'none' && <span style={{ color: 'rgba(255,255,255,0.22)', fontWeight: 800, fontSize: '0.75rem' }}>{firm.rank}</span>}
                                    </div>
                                    <FirmLogoContainer style={{ width: '34px', height: '34px' }}>
                                        <img src={firm.logo} alt={firm.name} />
                                    </FirmLogoContainer>
                                    <div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedFirm(firm);
                                                setActiveTab('overview');
                                            }}
                                            style={{
                                                fontWeight: 800,
                                                color: 'white',
                                                fontSize: '0.95rem',
                                                lineHeight: 1.1,
                                                background: 'transparent',
                                                border: 'none',
                                                cursor: 'pointer',
                                                padding: 0,
                                                textAlign: 'left',
                                            }}
                                            title={`View ${firm.name} rules`}
                                        >
                                            {firm.name}
                                        </button>
                                        <div style={{ marginTop: '4px', fontSize: '0.74rem', color: 'rgba(255,255,255,0.45)' }}>Top ranked prop firm</div>
                                    </div>
                                </div>
                            </FirmCell>
                            <ActionLink href={firm.link} target="_blank" rel="noopener noreferrer" style={{ padding: '7px 14px', fontSize: '0.74rem', whiteSpace: 'nowrap' }}>
                                Visit
                            </ActionLink>
                        </ComparisonMobileTopRow>

                        <ComparisonMobileMeta>
                            <PromoBox style={{ height: '30px', width: 'fit-content' }}>
                                <DiscountTag style={{ fontSize: '0.66rem' }}>{firm.promo.discount} OFF</DiscountTag>
                                <CodeBtn onClick={() => handleCopy(firm.promo.code)} title="Click to copy">
                                    {firm.promo.code}
                                    <Copy size={12} color="rgba(255,255,255,0.4)" />
                                </CodeBtn>
                            </PromoBox>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ display: 'flex', gap: '1px' }}>
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={10} fill={i < Math.floor(firm.rating) ? '#fbbf24' : 'transparent'} color={i < Math.floor(firm.rating) ? '#fbbf24' : 'rgba(255,255,255,0.1)'} />
                                    ))}
                                </div>
                                <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.82rem' }}>{firm.rating}</span>
                            </div>
                        </ComparisonMobileMeta>

                        <ComparisonMobileActions>
                            <ActionLink href={firm.link} target="_blank" rel="noopener noreferrer" style={{ padding: '9px 14px', fontSize: '0.78rem' }}>
                                Open Site
                            </ActionLink>
                        </ComparisonMobileActions>
                    </ComparisonMobileCard>
                ))}
            </ComparisonMobileList>

            {selectedFirm && (
                <div
                    onClick={() => setSelectedFirm(null)}
                    role="presentation"
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 1200,
                        background: 'rgba(6, 10, 20, 0.85)',
                        backdropFilter: 'blur(8px)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'center',
                        padding: '24px 14px',
                        overflowY: 'auto',
                    }}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${selectedFirm.name} rules`}
                        style={{
                            width: '100%',
                            maxWidth: '1100px',
                            borderRadius: '26px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            background: 'radial-gradient(circle at top left, rgba(57, 80, 160, 0.22), rgba(16, 18, 28, 0.95) 40%), #0b0f1c',
                            boxShadow: '0 30px 80px rgba(0,0,0,0.55)',
                            padding: '18px',
                        }}
                    >
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '14px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                <button
                                    type="button"
                                    onClick={() => setSelectedFirm(null)}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '999px',
                                        border: '1px solid rgba(255,255,255,0.22)',
                                        background: 'rgba(255,255,255,0.05)',
                                        color: 'white',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                    aria-label="Back"
                                >
                                    <ArrowLeft size={16} />
                                </button>
                                <button
                                    type="button"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        borderRadius: '999px',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        background: 'rgba(6,10,20,0.45)',
                                        color: 'white',
                                        padding: '8px 12px',
                                        fontSize: '0.9rem',
                                        cursor: 'default',
                                    }}
                                >
                                    <FirmLogoContainer style={{ width: '26px', height: '26px', borderRadius: '999px', padding: '3px' }}>
                                        <img src={selectedFirm.logo} alt={selectedFirm.name} />
                                    </FirmLogoContainer>
                                    {selectedFirm.name}
                                    <ChevronDown size={14} color="rgba(255,255,255,0.6)" />
                                </button>
                                <button
                                    type="button"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        borderRadius: '999px',
                                        border: '1px solid rgba(255,255,255,0.16)',
                                        background: 'rgba(255,255,255,0.04)',
                                        color: 'rgba(255,255,255,0.9)',
                                        padding: '8px 12px',
                                        fontSize: '0.8rem',
                                    }}
                                >
                                    <Heart size={14} /> Set as Favorite
                                </button>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                <button
                                    type="button"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        borderRadius: '999px',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        background: 'rgba(255,255,255,0.05)',
                                        color: 'white',
                                        padding: '9px 14px',
                                        fontSize: '0.84rem',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <MessageSquare size={14} /> Leave a Review
                                </button>
                                <ActionLink href={selectedFirm.link} target="_blank" rel="noopener noreferrer" style={{ padding: '10px 18px', fontSize: '0.84rem' }}>
                                    <ShoppingCart size={14} /> Buy
                                </ActionLink>
                            </div>
                        </div>

                        <div style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: '18px', padding: '16px', background: 'rgba(11, 16, 28, 0.72)' }}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px' }}>
                                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', flex: '1 1 420px' }}>
                                    <FirmLogoContainer style={{ width: '92px', height: '92px', borderRadius: '14px', padding: '10px' }}>
                                        <img src={selectedFirm.logo} alt={selectedFirm.name} />
                                    </FirmLogoContainer>
                                    <div style={{ minWidth: 0 }}>
                                        <h3 style={{ margin: 0, color: 'white', fontSize: '1.7rem', fontWeight: 800 }}>{selectedFirm.name}</h3>
                                        <div style={{ marginTop: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                            <span style={{ padding: '4px 10px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.82)', fontSize: '0.76rem' }}>CEO: {selectedFirm.ceo}</span>
                                            <span style={{ padding: '4px 10px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.82)', fontSize: '0.76rem' }}>Country: {selectedFirm.country}</span>
                                            <span style={{ padding: '4px 10px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.82)', fontSize: '0.76rem' }}>Date Created: {selectedFirm.dateCreated}</span>
                                            <span style={{ padding: '4px 10px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.82)', fontSize: '0.76rem' }}>Years: {selectedFirm.yearsInOperation}</span>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ minWidth: '190px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                    <p style={{ margin: 0, color: 'white', fontSize: '2.2rem', fontWeight: 700 }}>{selectedFirm.rating.toFixed(1)}</p>
                                    <div style={{ display: 'flex', gap: '2px', marginTop: '2px' }}>
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={13} fill={i < Math.floor(selectedFirm.rating) ? '#fbbf24' : 'transparent'} color={i < Math.floor(selectedFirm.rating) ? '#fbbf24' : 'rgba(255,255,255,0.16)'} />
                                        ))}
                                    </div>
                                    <p style={{ margin: '6px 0 0', fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>{selectedFirm.reviewCount} total reviews</p>
                                </div>
                            </div>

                            <div style={{ marginTop: '14px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '12px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.03)' }}>
                                <p style={{ margin: 0, color: 'rgba(255,255,255,0.9)', fontSize: '0.86rem' }}>{selectedFirm.promo.discount} off all accounts - first order only</p>
                                <button
                                    type="button"
                                    onClick={() => handleCopy(selectedFirm.promo.code)}
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        borderRadius: '999px',
                                        border: '1px dashed rgba(255,255,255,0.4)',
                                        background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.15), rgba(59, 130, 246, 0.16))',
                                        color: 'white',
                                        padding: '8px 12px',
                                        fontSize: '0.8rem',
                                        fontWeight: 700,
                                        cursor: 'pointer',
                                    }}
                                >
                                    Code {selectedFirm.promo.code}
                                    <Copy size={14} />
                                </button>
                            </div>
                        </div>

                        <div style={{ marginTop: '12px', display: 'flex', gap: '10px', overflowX: 'auto' }}>
                            <button
                                type="button"
                                onClick={() => setActiveTab('overview')}
                                style={{
                                    border: 'none',
                                    borderRadius: '999px',
                                    padding: '10px 14px',
                                    whiteSpace: 'nowrap',
                                    cursor: 'pointer',
                                    background: activeTab === 'overview' ? 'white' : 'rgba(255,255,255,0.08)',
                                    color: activeTab === 'overview' ? '#101422' : 'rgba(255,255,255,0.92)',
                                    fontWeight: 700,
                                }}
                            >
                                Overview
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab('rules')}
                                style={{
                                    border: 'none',
                                    borderRadius: '999px',
                                    padding: '10px 14px',
                                    whiteSpace: 'nowrap',
                                    cursor: 'pointer',
                                    background: activeTab === 'rules' ? 'white' : 'rgba(255,255,255,0.08)',
                                    color: activeTab === 'rules' ? '#101422' : 'rgba(255,255,255,0.92)',
                                    fontWeight: 700,
                                }}
                            >
                                Firm Rules
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab('leverage')}
                                style={{
                                    border: 'none',
                                    borderRadius: '999px',
                                    padding: '10px 14px',
                                    whiteSpace: 'nowrap',
                                    cursor: 'pointer',
                                    background: activeTab === 'leverage' ? 'white' : 'rgba(255,255,255,0.08)',
                                    color: activeTab === 'leverage' ? '#101422' : 'rgba(255,255,255,0.92)',
                                    fontWeight: 700,
                                }}
                            >
                                Leverage
                            </button>
                        </div>

                        <div style={{ marginTop: '14px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(6,10,20,0.5)', padding: '14px' }}>
                            {activeTab === 'overview' && (
                                <div>
                                    <h4 style={{ margin: 0, color: 'white', fontSize: '1rem', fontWeight: 800 }}>Firm Overview</h4>
                                    <p style={{ margin: '10px 0 14px', color: 'rgba(255,255,255,0.82)', lineHeight: 1.6 }}>{selectedFirm.overview}</p>
                                    <p style={{ margin: 0, color: 'rgba(255,255,255,0.72)', fontWeight: 700, fontSize: '0.85rem' }}>Instruments</p>
                                    <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {selectedFirm.instruments.map((item) => (
                                            <span key={item} style={{ borderRadius: '999px', padding: '6px 10px', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.9)', fontSize: '0.8rem' }}>
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'rules' && (
                                <div>
                                    <h4 style={{ margin: 0, color: 'white', fontSize: '1rem', fontWeight: 800 }}>Rules</h4>
                                    <ul style={{ margin: '10px 0 0', paddingLeft: '20px', color: 'rgba(255,255,255,0.92)', lineHeight: 1.7 }}>
                                        {selectedFirm.rules.map((rule) => (
                                            <li key={rule} style={{ marginBottom: '8px' }}>{rule}</li>
                                        ))}
                                    </ul>
                                    <h4 style={{ margin: '14px 0 0', color: 'white', fontSize: '0.95rem', fontWeight: 800 }}>Consistency Rules</h4>
                                    <ul style={{ margin: '10px 0 0', paddingLeft: '20px', color: 'rgba(255,255,255,0.9)', lineHeight: 1.7 }}>
                                        {selectedFirm.consistencyRules.map((rule) => (
                                            <li key={rule} style={{ marginBottom: '8px' }}>{rule}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {activeTab === 'leverage' && (
                                <div style={{ overflowX: 'auto' }}>
                                    <h4 style={{ margin: '0 0 10px', color: 'white', fontSize: '1rem', fontWeight: 800 }}>Leverage by Asset</h4>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '340px' }}>
                                        <thead>
                                            <tr>
                                                <th style={{ textAlign: 'left', color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem', fontWeight: 700, padding: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Asset</th>
                                                <th style={{ textAlign: 'left', color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem', fontWeight: 700, padding: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Leverage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {selectedFirm.leverage.map((row) => (
                                                <tr key={row.asset}>
                                                    <td style={{ color: 'rgba(255,255,255,0.92)', fontSize: '0.85rem', padding: '10px 8px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{row.asset}</td>
                                                    <td style={{ color: 'white', fontSize: '0.85rem', fontWeight: 700, padding: '10px 8px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{row.value}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
                            <button
                                type="button"
                                onClick={() => setSelectedFirm(null)}
                                style={{
                                    borderRadius: '999px',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    background: 'rgba(255,255,255,0.08)',
                                    color: 'white',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                    padding: '10px 14px',
                                }}
                                aria-label="Close rules dialog"
                            >
                                <X size={16} />
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DashboardView;
