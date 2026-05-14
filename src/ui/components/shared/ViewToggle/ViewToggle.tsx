import React from 'react';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';

export type ViewMode = 'card' | 'list';

interface Props {
    view: ViewMode;
    onChange: (view: ViewMode) => void;
}

const ViewToggle: React.FC<Props> = ({ view, onChange }) => {
    return (
        <ToggleButtonGroup
            value={view}
            exclusive
            onChange={(_, newView) => {
                if (newView !== null) onChange(newView);
            }}
            size="small"
        >
            <ToggleButton value="card">Card</ToggleButton>
            <ToggleButton value="list">List</ToggleButton>
        </ToggleButtonGroup>
    );
};

export default ViewToggle;