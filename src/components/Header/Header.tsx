import React from 'react';
import { Grid, List, Calendar, Plus } from 'lucide-react';
import {
    HeaderRow,
    Title,
    ControlsContainer,
    ViewToggle,
    ToggleButton,
    AddJournalButton
} from './Header.styles';

export type ViewMode = 'table' | 'post' | 'calendar';

interface HeaderProps {
    viewMode: ViewMode;
    setViewMode: (mode: ViewMode) => void;
    openDialog: () => void;
}

const Header: React.FC<HeaderProps> = ({ viewMode, setViewMode, openDialog }) => {
    return (
        <HeaderRow>
            <Title onClick={() => setViewMode('table')}>
                Trading Journal
            </Title>

            <ControlsContainer>
                <ViewToggle>
                    <ToggleButton
                        active={viewMode === 'table'}
                        onClick={() => setViewMode('table')}
                    >
                        <Grid size={18} />
                        <span>Dashboard</span>
                    </ToggleButton>
                    <ToggleButton
                        active={viewMode === 'post'}
                        onClick={() => setViewMode('post')}
                    >
                        <List size={18} />
                        <span>Journal</span>
                    </ToggleButton>
                    <ToggleButton
                        active={viewMode === 'calendar'}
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
            </ControlsContainer>
        </HeaderRow>
    );
};

export default Header;
