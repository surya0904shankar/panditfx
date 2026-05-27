import React, { useRef } from 'react';
import styled from 'styled-components';
import { X, Download, Upload, ShieldAlert } from 'lucide-react';
import { exportData, importData } from '../../lib/backup';

const theme = {
    colors: {
        background: '#000000',
        surface: 'rgba(18, 18, 18, 0.6)',
        primary: '#FFFFFF',
        secondary: '#A1A1AA',
        danger: '#EF4444',
        border: 'rgba(255, 255, 255, 0.08)',
    },
    radius: {
        md: '8px',
        lg: '16px',
        xl: '24px',
    },
    blur: 'backdrop-filter: blur(12px);',
};

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  padding: 20px;
`;

const Dialog = styled.div`
  background: rgba(18, 18, 18, 0.85);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.xl};
  padding: 32px;
  width: 100%;
  max-width: 440px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  ${theme.blur}
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: transparent;
  border: none;
  color: ${theme.colors.secondary};
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
  &:hover { color: white; }
`;

const Title = styled.h2`
  color: white;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 8px;
`;

const Description = styled.p`
  color: ${theme.colors.secondary};
  font-size: 0.9rem;
  margin-bottom: 24px;
  line-height: 1.5;
`;

const Button = styled.button`
  width: 100%;
  padding: 16px;
  border-radius: ${theme.radius.md};
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  transition: all 0.2s;
  margin-bottom: 12px;
  font-size: 0.95rem;

  &.primary {
    background: white;
    color: black;
    border: none;
    &:hover { background: #e5e5e5; transform: translateY(-1px); }
  }

  &.secondary {
    background: rgba(255, 255, 255, 0.05);
    color: white;
    border: 1px solid ${theme.colors.border};
    &:hover { background: rgba(255, 255, 255, 0.1); border-color: rgba(255,255,255,0.2); }
  }
`;

const WarningBox = styled.div`
  background: rgba(239, 68, 68, 0.05);
  border: 1px solid rgba(239, 68, 68, 0.1);
  border-radius: ${theme.radius.md};
  padding: 16px;
  margin-top: 12px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  color: ${theme.colors.danger};
  font-size: 0.8rem;
  line-height: 1.4;
`;

const SectionTitle = styled.h3`
  color: white;
  font-size: 0.9rem;
  font-weight: 700;
  margin: 24px 0 12px 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0.6;
`;

const ThemeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
  margin-bottom: 24px;
`;

const ThemeButton = styled.button<{ $bg: string; $active: boolean }>`
  aspect-ratio: 1;
  border-radius: 8px;
  background: ${props => props.$bg};
  border: 2px solid ${props => props.$active ? 'white' : 'transparent'};
  cursor: pointer;
  transition: transform 0.2s;
  &:hover { transform: scale(1.1); }
`;

interface SettingsDialogProps {
    onClose: () => void;
    onDataRestored: () => void;
    currentTheme: string;
    onThemeChange: (themeId: string) => void;
}

const SettingsDialog: React.FC<SettingsDialogProps> = ({ onClose, onDataRestored, currentTheme, onThemeChange }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const themes = [
        { id: 'aurora', name: 'Aurora Ultra', bg: 'linear-gradient(135deg, #4f46e5 0%, #c026d3 100%)' },
        { id: 'cyber', name: 'Cyber Neon', bg: 'linear-gradient(135deg, #06b6d4 0%, #ec4899 100%)' },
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

    return (
        <Overlay onClick={(e) => e.target === e.currentTarget && onClose()}>
            <Dialog>
                <CloseButton onClick={onClose}><X size={20} /></CloseButton>
                <Title>Settings</Title>
                <Description>Manage your trading journal data and appearance.</Description>

                <SectionTitle>Appearance</SectionTitle>
                <ThemeGrid>
                    {themes.map(t => (
                        <ThemeButton
                            key={t.id}
                            $bg={t.bg}
                            $active={currentTheme === t.id}
                            onClick={() => onThemeChange(t.id)}
                            title={t.name}
                        />
                    ))}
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
            </Dialog>
        </Overlay>
    );
};

export default SettingsDialog;
