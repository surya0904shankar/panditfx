import React from 'react';
import { FooterContainer, FooterText, FooterQuote } from './App.styles';

const Footer = () => {
    return (
        <FooterContainer>
            <FooterText>&copy; {new Date().getFullYear()} Trading Journal. All rights reserved.</FooterText>
            <FooterQuote>"Plan your trade, trade your plan."</FooterQuote>
        </FooterContainer>
    );
};

export default Footer;
