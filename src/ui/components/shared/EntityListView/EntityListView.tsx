import React from 'react';
import { Divider, IconButton, List, ListItem, ListItemText } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

interface Props<T> {
  items: T[];
  getKey: (item: T) => number | string;
  getPrimary: (item: T) => string;
  getSecondary: (item: T) => string;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
}

function EntityListView<T>({
  items,
  getKey,
  getPrimary,
  getSecondary,
  onEdit,
  onDelete,
}: Props<T>) {
  return (
    <List>
      {items.map((item) => (
        <React.Fragment key={getKey(item)}>
          <ListItem
            secondaryAction={
              (onEdit || onDelete) ? (
                <>
                  {onEdit && (
                    <IconButton edge="end" size="small" onClick={() => onEdit(item)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                  )}
                  {onDelete && (
                    <IconButton edge="end" size="small" color="error" onClick={() => onDelete(item)} sx={{ ml: 1 }}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  )}
                </>
              ) : undefined
            }
          >
            <ListItemText primary={getPrimary(item)} secondary={getSecondary(item)} />
          </ListItem>
          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
}

export default EntityListView;