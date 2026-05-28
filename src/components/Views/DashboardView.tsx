import React from 'react';
import { Copy, ExternalLink, Star, Award } from 'lucide-react';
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
    promo: { discount: string; code: string };
    link: string;
}

const DashboardView: React.FC = () => {
    const handleCopy = async (text: string) => {
        try {
            if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                await navigator.clipboard.writeText(text);
            } else {
                // fallback for older browsers: use a temporary textarea
                const el = document.createElement('textarea');
                el.value = text;
                // avoid scrolling to bottom
                el.setAttribute('readonly', '');
                el.style.position = 'absolute';
                el.style.left = '-9999px';
                document.body.appendChild(el);
                el.select();
                document.execCommand('copy');
                document.body.removeChild(el);
            }
            alert(`Copied code: ${text}`);
        } catch (err) {
            // graceful fallback: prompt the user with the code so they can copy manually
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
            promo: { discount: '20%', code: '05C7A03E' },
            link: '/thefundingpips'
        },
        {
            rank: 2,
            rankType: 'silver',
            name: 'The5ers',
            logo: 'https://media.propfirmmatch.com/user_2s2hlBXYjq3Z0JvbQ39DazaaarZ/d0tfly4u6umzlf9ti03joqhz/jadjbsw5o3buct9yk1zmcfxu.svg',
            rating: 4.7,
            promo: { discount: '10%', code: 'JX4ON2H' },
            link: '/the5ers'
        },
        {
            rank: 3,
            rankType: 'bronze',
            name: 'XM',
            logo: 'https://media.propfirmmatch.com/user_2s52JelP7NsVT2WTM72aXmiLnJm/k69j70if1eyou2lsfikaphc9/ukleiv6mxkw996z63w878s0g.svg',
            rating: 4.3,
            promo: { discount: '40%', code: '3HXD4' },
            link: '/XM'
        },
        
        {
            rank: 4,
            rankType: 'none',
            name: 'Quotex',
            logo: 'https://images.seeklogo.com/logo-png/43/1/quotex-io-logo-png_seeklogo-431725.png', // Placeholder
            rating: 4.4,
            promo: { discount: '20%', code: 'VPzYwi77sa' },
            link: '/quotex'
        }
    ];

    return (
        <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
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
                                            <div style={{ fontWeight: 700, color: 'white', fontSize: '0.95rem' }}>{firm.name}</div>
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
                                        <div style={{ fontWeight: 800, color: 'white', fontSize: '0.95rem', lineHeight: 1.1 }}>{firm.name}</div>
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
        </div>
    );
};

export default DashboardView;
