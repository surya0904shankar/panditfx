import React from 'react';
import { Github } from 'lucide-react';
import {
    FooterContainer,
    FooterContent,
    FooterText,
    FooterQuote,
} from './Footer.styles';

const Footer: React.FC = () => {
    return (
        <FooterContainer>
            <FooterContent>
                <a
                    href="https://github.com/Ayushpanditmoto/panditfx"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'rgba(255,255,255,0.5)',
                        textDecoration: 'none',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        border: '1px solid rgba(255,255,255,0.08)',
                        transition: 'all 0.2s ease',
                        marginBottom: '8px',
                    }}
                    className="github-link"
                >
                    <Github size={16} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>GitHub</span>
                </a>
                <FooterQuote>
                    If you followed your edge, it was the right trade—even if it ended in a loss.
                </FooterQuote>
                <FooterText>
                    Trading Journal &copy; {new Date().getFullYear()}
                </FooterText>
            </FooterContent>
        </FooterContainer>
    );
};

export default Footer;