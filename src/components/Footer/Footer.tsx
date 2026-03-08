import React from 'react';
import { FooterContainer, FooterContent, FooterText, FooterQuote } from './Footer.styles';

const Footer: React.FC = () => {
    return (
        <FooterContainer>
            <FooterContent>
                <FooterText>
                    Trading Journal &copy; {new Date().getFullYear()}
                </FooterText>
                <FooterQuote>
                    The goal of a successful trader is to make the best trades. Money is secondary.
                </FooterQuote>
            </FooterContent>
        </FooterContainer>
    );
};

export default Footer;
