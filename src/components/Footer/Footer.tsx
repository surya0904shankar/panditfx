import React from 'react';
import { Twitter, Github, Linkedin, Instagram, Youtube } from 'lucide-react';
import {
    FooterContainer,
    FooterContent,
    FooterText,
    FooterQuote,
    SocialLinks,
    SocialIconLink,
} from './Footer.styles';


const Footer: React.FC = () => {
    return (
        <FooterContainer>
            <FooterContent>
                <SocialLinks>
                    <SocialIconLink href="/twitter" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                        <Twitter size={16} />
                    </SocialIconLink>
                    <SocialIconLink href="/telegram" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                            <path d="M22 4L2 12L10 14L14 22L22 4Z" fill="currentColor" />
                        </svg>
                    </SocialIconLink>
                
                       
                    <SocialIconLink href="/instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <Instagram size={16} />
                    </SocialIconLink>
                    <SocialIconLink href="/youtube" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                        <Youtube size={16} />
                    </SocialIconLink>
                    
                </SocialLinks>

                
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

