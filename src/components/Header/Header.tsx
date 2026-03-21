import React from 'react';
import { Grid, List, Calendar, Plus } from 'lucide-react';
import {
    HeaderRow,
    Title,
    ControlsContainer,
    ViewToggle,
    ToggleButton,
    AddJournalButton,
    SettingsButton
} from './Header.styles';
import { Settings } from 'lucide-react';

export type ViewMode = 'table' | 'post' | 'calendar';

interface HeaderProps {
    viewMode: ViewMode;
    setViewMode: (mode: ViewMode) => void;
    openDialog: () => void;
    onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({ viewMode, setViewMode, openDialog, onOpenSettings }) => {
    return (
        <HeaderRow>
            <Title onClick={() => setViewMode('table')}>
                Trading Journal
            </Title>

            <ControlsContainer>
                <ViewToggle>
                    <ToggleButton
                        $active={viewMode === 'table'}
                        onClick={() => setViewMode('table')}
                    >
                        <Grid size={18} />
                        <span>Dashboard</span>
                    </ToggleButton>
                    <ToggleButton
                        $active={viewMode === 'post'}
                        onClick={() => setViewMode('post')}
                    >
                        <List size={18} />
                        <span>Journal</span>
                    </ToggleButton>
                    <ToggleButton
                        $active={viewMode === 'calendar'}
                        onClick={() => setViewMode('calendar')}
                    >
                        <Calendar size={18} />
                        <span>PnL Calendar</span>
                    </ToggleButton>
                </ViewToggle>

                <AddJournalButton onClick={openDialog}>
                    <Plus size={20} />
                    <span>Add Entry</span>
                </AddJournalButton>

                <SettingsButton onClick={onOpenSettings} title="Settings & Backup">
                    <Settings size={20} />
                </SettingsButton>
            </ControlsContainer>
        </HeaderRow>
    );
};

export default Header;
