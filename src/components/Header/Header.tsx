import React from 'react';
import { Grid, List, Plus } from 'lucide-react';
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
                Pandit
               <FXText>FX</FXText>
                
            </Title>

            <ControlsContainer>
                <ViewToggle>
                    <ToggleButton
                        $active={viewMode === 'post'}
                        onClick={() => setViewMode('post')}
                    >
                        <List size={18} />
                        <span>Journal</span>
                    </ToggleButton>
                </ViewToggle>

                <AddJournalButton onClick={openDialog}>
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
