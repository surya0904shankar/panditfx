import React, { useRef } from 'react';
import styled from 'styled-components';
import { X, Download, Upload, ShieldAlert, Check } from 'lucide-react';
import { exportData, importData } from '../../lib/backup';
import { useEffect, useState } from 'react';


const Overlay = styled.div`
  position: fixed;
  inset: 0;

  z-index: 99999;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 20px;

  background: rgba(0, 0, 0, 0.72);

  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);

  isolation: isolate;

  animation: fadeIn 0.25s ease;

  @media (max-width: 768px) {
    align-items: center;
    padding: 12px;
  }
`;

const Dialog = styled.div`
  position: relative;
  z-index: 2;

  width: 100%;
  max-width: 460px;

  padding: 34px;

  border-radius: 30px;

  background:
    linear-gradient(
      135deg,
      rgba(24, 24, 27, 0.82),
      rgba(10, 10, 12, 0.94)
    );

  backdrop-filter: blur(30px) saturate(180%);
  -webkit-backdrop-filter: blur(30px) saturate(180%);

  border: 1px solid rgba(255, 255, 255, 0.08);

  box-shadow:
    0 10px 40px rgba(0, 0, 0, 0.45),
    0 0 0 1px rgba(255, 255, 255, 0.03) inset;

  overflow: hidden;

  animation: fadeIn 0.28s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;

    border-radius: inherit;

    background:
      radial-gradient(
        circle at top left,
        rgba(255,255,255,0.08),
        transparent 40%
      );

    pointer-events: none;
  }

  @media (max-width: 768px) {
    max-width: 100%;
    padding: 24px;
    border-radius: 26px;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 18px;
  right: 18px;

  width: 38px;
  height: 38px;

  border: none;
  border-radius: 12px;

  background: rgba(255, 255, 255, 0.04);

  color: rgba(255,255,255,0.6);

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    background: rgba(255,255,255,0.08);
    color: white;
    transform: rotate(90deg);
  }
`;

const Title = styled.h2`
  color: white;

  font-size: 1.7rem;
  font-weight: 800;

  margin: 0 0 8px 0;

  letter-spacing: -0.03em;
`;

const Description = styled.p`
  color: rgba(255,255,255,0.55);

  font-size: 0.92rem;
  line-height: 1.6;

  margin-bottom: 28px;
`;

const Button = styled.button`
  width: 100%;

  padding: 16px;

  border-radius: 16px;

  font-size: 0.95rem;
  font-weight: 700;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  cursor: pointer;

  transition: all 0.22s ease;

  margin-bottom: 14px;

  &.primary {
    border: none;

    color: black;

    background:
      linear-gradient(
        135deg,
        #ffffff,
        #d4d4d8
      );

    box-shadow:
      0 10px 30px rgba(255,255,255,0.08);

    &:hover {
      transform: translateY(-2px);
      box-shadow:
        0 14px 34px rgba(255,255,255,0.12);
    }
  }

  &.secondary {
    background: rgba(255,255,255,0.04);

    border: 1px solid rgba(255,255,255,0.08);

    color: white;

    backdrop-filter: blur(12px);

    &:hover {
      background: rgba(255,255,255,0.08);
      border-color: rgba(255,255,255,0.16);
      transform: translateY(-2px);
    }
  }
`;

const WarningBox = styled.div`
  margin-top: 18px;

  padding: 16px;

  border-radius: 18px;

  display: flex;
  align-items: flex-start;
  gap: 12px;

  background:
    linear-gradient(
      135deg,
      rgba(239, 68, 68, 0.08),
      rgba(239, 68, 68, 0.03)
    );

  border: 1px solid rgba(239, 68, 68, 0.12);

  color: rgba(255,255,255,0.72);

  font-size: 0.82rem;
  line-height: 1.6;
`;

const SectionTitle = styled.h3`
  color: rgba(255,255,255,0.4);

  font-size: 0.72rem;
  font-weight: 800;

  letter-spacing: 0.18em;
  text-transform: uppercase;

  margin: 28px 0 14px;
`;

const ThemeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);

  gap: 12px;

  margin-bottom: 26px;
`;

const ThemeButton = styled.button<{ $bg: string; $active: boolean; $accent?: string }>`
  aspect-ratio: 1;

  border-radius: 14px;

  background: ${props => props.$bg};

  border: 2px solid ${props => props.$active ? (props.$accent ?? 'rgba(255,255,255,0.95)') : 'rgba(255,255,255,0.05)'};

  cursor: pointer;

  transition: all 0.22s ease;

  box-shadow: ${props => props.$active ? `0 0 0 6px ${props.$accent ? props.$accent + '33' : 'rgba(255,255,255,0.08)'}` : 'none'};

  color: ${props => (props.$active ? (props.$accent ?? 'white') : 'transparent')};

  &:hover {
    transform: translateY(-3px) scale(1.03);
  }

  svg {
    display: block;
    margin: 0;
  }
`;

interface SettingsDialogProps {
    onClose: () => void;
    onDataRestored: () => void;
    currentTheme: string;
    onThemeChange: (themeId: string) => void;
}

const SettingsDialog: React.FC<SettingsDialogProps> = ({ onClose, onDataRestored, currentTheme, onThemeChange }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Templates removed from settings — templates are auto-saved from dialog notes

    const themes = [
      { id: 'aurora', name: 'Aurora Ultra', bg: 'linear-gradient(135deg, #4f46e5 0%, #c026d3 100%)' },
      { id: 'cyber', name: 'Cyber Neon', bg: 'linear-gradient(135deg, #06d48f 0%, #48ec61 100%)' },
      { id: 'gold', name: 'Elite Gold', bg: 'linear-gradient(135deg, #d4a373 0%, #a57c00 100%)' },
      { id: 'ocean', name: 'Deep Ocean', bg: 'linear-gradient(135deg, #00b4d8 0%, #023e8a 100%)' },
      { id: 'obsidian', name: 'Obsidian', bg: '#000000' }
    ];

    const handleBackup = async () => {
        try {
            await exportData();
        } catch (err) {
            alert('Backup failed. Please try again.');
        }
    };

    const handleRestoreClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (confirm('Restoring will overwrite all current data. Are you sure?')) {
            try {
                await importData(file);
                onDataRestored();
                onClose();
                alert('Data successfully restored!');
            } catch (err) {
                alert('Restore failed. Please check the file format.');
            }
        }
        // Reset input
        e.target.value = '';
    };

    // helper: determine whether accent can be used directly for the icon,
    // fall back to white for very-dark accents (near black)
    const accentIconColor = (hex?: string) => {
      if (!hex) return '#ffffff';
      const raw = hex.replace('#', '');
      const r = parseInt(raw.length === 3 ? raw[0] + raw[0] : raw.substring(0, 2), 16);
      const g = parseInt(raw.length === 3 ? raw[1] + raw[1] : raw.substring(2, 4), 16);
      const b = parseInt(raw.length === 3 ? raw[2] + raw[2] : raw.substring(4, 6), 16);
      const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      // if accent is almost black, use white for visibility; otherwise use accent
      return lum < 0.07 ? '#ffffff' : `#${raw}`;
    };

    return (
        <Overlay onClick={(e) => e.target === e.currentTarget && onClose()}>
            <Dialog>
                <CloseButton onClick={onClose}><X size={20} /></CloseButton>
                <Title>Settings</Title>
                <Description>Manage your trading journal data and appearance.</Description>

                <SectionTitle>Appearance</SectionTitle>
                <ThemeGrid>
                    {themes.map(t => {
                      // parse hex colors from bg (gradient) and pick the last stop as accent
                      const matches = (t.bg || '').match(/#([0-9a-fA-F]{3,6})/g) || [];
                      const accentRaw = matches.length ? matches[matches.length - 1].replace('#', '') : undefined;
                      const accent = accentRaw ? `#${accentRaw}` : undefined;

                      // compute luminance to decide whether to add a light outline for visibility
                      const lum = accentRaw
                        ? (() => {
                            const raw = accentRaw;
                            const r = parseInt(raw.length === 3 ? raw[0] + raw[0] : raw.substring(0, 2), 16);
                            const g = parseInt(raw.length === 3 ? raw[1] + raw[1] : raw.substring(2, 4), 16);
                            const b = parseInt(raw.length === 3 ? raw[2] + raw[2] : raw.substring(4, 6), 16);
                            return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
                          })()
                        : 0;

                      const needsOutline = lum < 0.25; // very dark accent needs a white outline

                      return (
                        <ThemeButton
                          key={t.id}
                          $bg={t.bg}
                          $active={currentTheme === t.id}
                          $accent={accent}
                          onClick={() => onThemeChange(t.id)}
                          title={t.name}
                        >
                          {currentTheme === t.id && (
                            <Check
                              size={18}
                              color={accent ?? '#ffffff'}
                              style={needsOutline ? { filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.9))' } : undefined}
                            />
                          )}
                        </ThemeButton>
                      );
                    })}
                </ThemeGrid>

                <SectionTitle>Data Management</SectionTitle>

                <Button className="primary" onClick={handleBackup}>
                    <Download size={18} />
                    Backup Everything (ZIP)
                </Button>

                <Button className="secondary" onClick={handleRestoreClick}>
                    <Upload size={18} />
                    Restore from ZIP
                </Button>
                <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    accept=".zip"
                    onChange={handleFileChange}
                />

                <WarningBox>
                    <ShieldAlert size={16} style={{ flexShrink: 0 }} />
                    <div>
                        Restoring from a backup will replace all current trades, stats, and photos. Make sure you have a backup of your current data before proceeding.
                    </div>
                </WarningBox>
                {/* Templates removed from settings — they are auto-saved from journal dialog notes */}
            </Dialog>
        </Overlay>
    );
};

export default SettingsDialog;
