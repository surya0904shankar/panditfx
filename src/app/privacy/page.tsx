"use client";

import styled from "styled-components";
import Image from "next/image";

const Container = styled.main`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  font-family: system-ui, -apple-system, sans-serif;
`;

const HeroSection = styled.div`
  position: relative;
  overflow: hidden;
  padding: 80px 24px;
  text-align: center;
`;

const HeroContent = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const ProductBadges = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 32px;
  flex-wrap: wrap;
`;

const Badge = styled.div<{ $isExtension?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: ${props => props.$isExtension 
    ? "linear-gradient(135deg, #3b82f6, #2563eb)" 
    : "linear-gradient(135deg, #8b5cf6, #7c3aed)"};
  border-radius: 100px;
  padding: 8px 20px;
  color: white;
  font-size: 14px;
  font-weight: 500;
`;

const BadgeIcon = styled.div`
  width: 20px;
  height: 20px;
  position: relative;
`;

const Title = styled.h1`
  font-size: clamp(48px, 8vw, 80px);
  font-weight: bold;
  background: linear-gradient(135deg, #0f172a 0%, #475569 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 24px;
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: #475569;
  max-width: 600px;
  margin: 0 auto 24px;
  line-height: 1.6;
`;

const MetaInfo = styled.div`
  display: flex;
  justify-content: center;
  gap: 24px;
  font-size: 14px;
  color: #64748b;
  flex-wrap: wrap;
`;

const ProductsGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px 64px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
`;

const ProductCard = styled.div`
  background: white;
  border-radius: 24px;
  padding: 32px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
  text-align: center;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.15);
  }
`;

const ProductIcon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  position: relative;
  border-radius: 20px;
  overflow: hidden;
`;

const ProductTitle = styled.h3`
  font-size: 24px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12px;
`;

const ProductDesc = styled.p`
  color: #64748b;
  line-height: 1.6;
  font-size: 14px;
`;

const FeatureList = styled.ul`
  margin-top: 20px;
  text-align: left;
  list-style: none;
  padding: 0;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  color: #475569;
  font-size: 14px;

  &:before {
    content: "✓";
    color: #10b981;
    font-weight: bold;
  }
`;

const FeaturesGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px 64px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
`;

const FeatureCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 32px 24px;
  text-align: center;
  border: 1px solid #e2e8f0;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 25px -12px rgba(0, 0, 0, 0.1);
  }
`;

const FeatureIcon = styled.div`
  font-size: 40px;
  margin-bottom: 16px;
`;

const FeatureTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 8px;
`;

const FeatureDesc = styled.p`
  font-size: 14px;
  color: #64748b;
  line-height: 1.5;
`;

const ContentWrapper = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 24px 64px;
`;

const ContentCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 24px;
  border: 1px solid #e2e8f0;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 10px 40px -12px rgba(0, 0, 0, 0.1);
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const IconBox = styled.div<{ $gradient: string }>`
  background: ${props => props.$gradient};
  border-radius: 12px;
  padding: 10px;
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const CardTitle = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: #0f172a;
`;

const CardText = styled.div`
  color: #475569;
  line-height: 1.7;
`;

const GreenText = styled.span`
  font-weight: 600;
  color: #10b981;
`;

const RedText = styled.span`
  font-weight: 600;
  color: #ef4444;
`;

const GridList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
`;

const ListItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #475569;
`;

const Checkmark = styled.span`
  color: #10b981;
  font-weight: bold;
`;

const DisclaimerCard = styled.div`
  background: linear-gradient(135deg, #fef3c7, #fffbeb);
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 24px;
  text-align: center;
  border: 1px solid #fde68a;
`;

const DisclaimerIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const DisclaimerTitle = styled.h3`
  font-size: 20px;
  font-weight: bold;
  color: #92400e;
  margin-bottom: 12px;
`;

const DisclaimerText = styled.p`
  color: #78350f;
  line-height: 1.6;
  max-width: 500px;
  margin: 0 auto;
`;

const ContactWrapper = styled.div`
  text-align: center;
`;

const ContactCard = styled.div`
  display: inline-block;
  background: white;
  border-radius: 16px;
  padding: 40px;
  border: 1px solid #e2e8f0;
  text-align: center;
`;

const ContactIconBox = styled.div`
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-radius: 12px;
  padding: 12px;
  display: inline-flex;
  margin-bottom: 16px;
  color: white;
  font-size: 24px;
`;

const ContactTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 8px;
`;

const ContactText = styled.p`
  color: #64748b;
  margin-bottom: 20px;
`;

const EmailLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 500;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

const Footer = styled.div`
  text-align: center;
  padding: 32px;
  border-top: 1px solid #e2e8f0;
  margin-top: 32px;
`;

const FooterText = styled.p`
  color: #94a3b8;
  font-size: 14px;
`;

const SectionDivider = styled.div`
  text-align: center;
  margin: 40px 0;
  position: relative;
  
  &:before {
    content: "";
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
  }
`;

const DividerText = styled.span`
  background: #f1f5f9;
  padding: 0 20px;
  color: #94a3b8;
  font-size: 14px;
  position: relative;
  display: inline-block;
`;

export default function PrivacyPolicyPage() {
  return (
    <Container>
      <HeroSection>
        <HeroContent>
          <ProductBadges>
            <Badge $isExtension={true}>
              <BadgeIcon>
                <Image src="/icon.png" alt="Chrome Extension" width={20} height={20} />
              </BadgeIcon>
              Chrome Extension
            </Badge>
            <Badge $isExtension={false}>
              <BadgeIcon>
                <Image src="/home-hero.svg" alt="Website" width={20} height={20} />
              </BadgeIcon>
              Website
            </Badge>
          </ProductBadges>
          
          <Title>Privacy Policy</Title>
          
          <Subtitle>
            We believe privacy should be simple. Both our Chrome Extension and Website 
            are designed to protect your data and respect your privacy.
          </Subtitle>
          
          <MetaInfo>
            <span>📅 Last Updated: June 2026</span>
            <span>•</span>
            <span>✨ Version 1.0.0</span>
            <span>•</span>
            <span>🏢 Applied to: Extension & Website</span>
          </MetaInfo>
        </HeroContent>
      </HeroSection>

      <ProductsGrid>
        <ProductCard>
          <ProductIcon>
            <Image src="/icon.png" alt="Chrome Extension" fill style={{ objectFit: "contain" }} />
          </ProductIcon>
          <ProductTitle>Chrome Extension</ProductTitle>
          <ProductDesc>
            Our browser extension that helps you calculate futures position sizes with precision.
          </ProductDesc>
          <FeatureList>
            <FeatureItem>No personal data collection</FeatureItem>
            <FeatureItem>Local storage only</FeatureItem>
            <FeatureItem>No remote code execution</FeatureItem>
            <FeatureItem>Fully audited by Chrome Web Store</FeatureItem>
          </FeatureList>
        </ProductCard>

        <ProductCard>
          <ProductIcon>
            <Image src="/home-hero.svg" alt="Website" fill style={{ objectFit: "contain" }} />
          </ProductIcon>
          <ProductTitle>Website</ProductTitle>
          <ProductDesc>
            Our informational website that provides details about the extension and resources.
          </ProductDesc>
          <FeatureList>
            <FeatureItem>No tracking cookies</FeatureItem>
            <FeatureItem>No analytics</FeatureItem>
            <FeatureItem>No forms or data collection</FeatureItem>
            <FeatureItem>Static informational content</FeatureItem>
          </FeatureList>
        </ProductCard>
      </ProductsGrid>

      <FeaturesGrid>
        <FeatureCard>
          <FeatureIcon>🔒</FeatureIcon>
          <FeatureTitle>Zero Personal Data</FeatureTitle>
          <FeatureDesc>No names, emails, passwords, or PII collected across any product</FeatureDesc>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>💾</FeatureIcon>
          <FeatureTitle>Local Storage Only</FeatureTitle>
          <FeatureDesc>Extension preferences stay in your browser. Website uses no storage</FeatureDesc>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>🖥️</FeatureIcon>
          <FeatureTitle>No Remote Code</FeatureTitle>
          <FeatureDesc>Extension is fully packaged. Website is static HTML/CSS</FeatureDesc>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>🌍</FeatureIcon>
          <FeatureTitle>No Data Sharing</FeatureTitle>
          <FeatureDesc>Zero data sold, rented, or shared with any third parties</FeatureDesc>
        </FeatureCard>
      </FeaturesGrid>

      <ContentWrapper>
        <ContentCard>
          <CardHeader>
            <IconBox $gradient="linear-gradient(135deg, #3b82f6, #2563eb)">
              <span>📊</span>
            </IconBox>
            <CardTitle>Information We Collect</CardTitle>
          </CardHeader>
          <CardText>
            <p style={{ marginBottom: "16px" }}>
              <GreenText>✓ Zero personal data collection.</GreenText>{" "}
              Neither our Chrome Extension nor our Website collect, store, transmit, or process any personally identifiable information.
            </p>
            <p style={{ marginBottom: "16px" }}>
              <strong>Chrome Extension:</strong> Calculator settings such as selected futures symbols, risk amount, 
              stop-loss values, and user preferences may be stored locally using Chrome Storage APIs. 
              This data never leaves your browser.
            </p>
            <p>
              <strong>Website:</strong> Our website is completely static and does not use cookies, 
              local storage, or any form of data persistence. We do not track visitors or collect any analytics.
            </p>
          </CardText>
        </ContentCard>

        <ContentCard>
          <CardHeader>
            <IconBox $gradient="linear-gradient(135deg, #10b981, #059669)">
              <span>✓</span>
            </IconBox>
            <CardTitle>How Information Is Used</CardTitle>
          </CardHeader>
          <GridList>
            <ListItem><Checkmark>✓</Checkmark> Save calculator preferences (Extension)</ListItem>
            <ListItem><Checkmark>✓</Checkmark> Remember selected symbols (Extension)</ListItem>
            <ListItem><Checkmark>✓</Checkmark> Improve user experience</ListItem>
            <ListItem><Checkmark>✓</Checkmark> Provide accurate calculations</ListItem>
            <ListItem><Checkmark>✓</Checkmark> Maintain extension functionality</ListItem>
            <ListItem><Checkmark>✓</Checkmark> No tracking or analytics (Both)</ListItem>
          </GridList>
        </ContentCard>

        <ContentCard>
          <CardHeader>
            <IconBox $gradient="linear-gradient(135deg, #ef4444, #dc2626)">
              <span>🛡️</span>
            </IconBox>
            <CardTitle>Data Sharing & Selling</CardTitle>
          </CardHeader>
          <CardText>
            <RedText>✗ We do not sell, transfer, rent, share, or disclose any user data to third parties.</RedText>{" "}
            Our business model is simple — provide a useful tool without compromising user privacy.
            This applies to both our Chrome Extension and Website.
          </CardText>
        </ContentCard>

        <div style={{ display: "grid", gap: "24px", marginBottom: "24px" }}>
          <ContentCard>
            <CardHeader>
              <IconBox $gradient="linear-gradient(135deg, #f59e0b, #d97706)">
                <span>🖥️</span>
              </IconBox>
              <CardTitle>Remote Code & External Resources</CardTitle>
            </CardHeader>
            <CardText>
              <p style={{ marginBottom: "12px" }}>
                <strong>Chrome Extension:</strong> No remote code execution. All JavaScript, CSS, HTML, 
                and resources are bundled within the extension package distributed through the Chrome Web Store.
              </p>
              <p>
                <strong>Website:</strong> Our website is fully static and does not load any external 
                scripts, fonts, or resources that could track or collect data.
              </p>
            </CardText>
          </ContentCard>

          <ContentCard>
            <CardHeader>
              <IconBox $gradient="linear-gradient(135deg, #6366f1, #4f46e5)">
                <span>🔗</span>
              </IconBox>
              <CardTitle>Third-Party Services</CardTitle>
            </CardHeader>
            <CardText>
              <p style={{ marginBottom: "12px" }}>
                <strong>Chrome Extension:</strong> No user accounts required. No data sent to external 
                servers. Functions completely offline after installation.
              </p>
              <p>
                <strong>Website:</strong> Hosted on standard web hosting without any third-party 
                analytics, advertising networks, or tracking pixels.
              </p>
            </CardText>
          </ContentCard>
        </div>

        <SectionDivider>
          <DividerText>Same Privacy Standards Across All Products</DividerText>
        </SectionDivider>

        <DisclaimerCard>
          <DisclaimerIcon>⚠️</DisclaimerIcon>
          <DisclaimerTitle>Trading Risk Disclaimer</DisclaimerTitle>
          <DisclaimerText>
            Trading futures involves substantial risk and may not be suitable for all investors. 
            This extension and website are provided for educational and informational purposes only. 
            Users should independently verify all calculations before placing trades.
          </DisclaimerText>
        </DisclaimerCard>

        <ContactWrapper>
          <ContactCard>
            <ContactIconBox>
              <span>📧</span>
            </ContactIconBox>
            <ContactTitle>Have Questions?</ContactTitle>
            <ContactText>
              We're here to help with any privacy concerns for either our extension or website
            </ContactText>
            <EmailLink href="mailto:ayushpandit.fx@gmail.com">
              <span>📧</span>
              ayushpandit.fx@gmail.com
            </EmailLink>
          </ContactCard>
        </ContactWrapper>
      </ContentWrapper>

      <Footer>
        <FooterText>
          © 2026 Futures Position Size Calculator. All rights reserved.
          <br />
          <span style={{ fontSize: "12px" }}>Privacy Policy applies to both Chrome Extension and Website</span>
        </FooterText>
      </Footer>
    </Container>
  );
}