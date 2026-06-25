import React from 'react';
import { BarChart3, List, Plus } from 'lucide-react';
import {
    HeaderRow,
    Title,
    FXText,
    ControlsContainer,
    ViewToggle,
    ToggleButton,
    AddJournalButton,
    SettingsButton
} from './Header.styles';
import { Settings } from 'lucide-react';

export type ViewMode = 'table' | 'post';
export type JournalWorkspaceMode = 'journal' | 'backtest';

interface HeaderProps {
    viewMode: ViewMode;
    setViewMode: (mode: ViewMode) => void;
    journalWorkspaceMode: JournalWorkspaceMode;
    setJournalWorkspaceMode: (mode: JournalWorkspaceMode) => void;
    openDialog: () => void;
    onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({
    viewMode,
    setViewMode,
    journalWorkspaceMode,
    setJournalWorkspaceMode,
    openDialog,
    onOpenSettings,
}) => {
    const openWorkspace = (mode: JournalWorkspaceMode) => {
        setJournalWorkspaceMode(mode);
        setViewMode('post');
    };

    return (
        <HeaderRow>
            <Title onClick={() => setViewMode('table')}>
                Pandit
               <FXText>FX</FXText>
                
            </Title>

            <ControlsContainer>
                <ViewToggle>
                    <ToggleButton
                        $active={viewMode === 'post' && journalWorkspaceMode === 'journal'}
                        onClick={() => openWorkspace('journal')}
                    >
                        <List size={18} />
                        <span>Journal</span>
                    </ToggleButton>
                    <ToggleButton
                        $active={viewMode === 'post' && journalWorkspaceMode === 'backtest'}
                        onClick={() => openWorkspace('backtest')}
                    >
                        <BarChart3 size={18} />
                        <span>Backtest</span>
                    </ToggleButton>
                </ViewToggle>

                <AddJournalButton onClick={openDialog} title="Add journal entry">
                    <Plus size={20} />
                    
                </AddJournalButton>

                <SettingsButton onClick={onOpenSettings} title="Settings & Backup">
                    <Settings size={20} />
                </SettingsButton>
            </ControlsContainer>
        </HeaderRow>
    );
};

export default Header;
