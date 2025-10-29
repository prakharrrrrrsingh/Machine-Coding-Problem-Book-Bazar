import React, { useState, useEffect } from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  FormGroup, 
  FormControlLabel, 
  Checkbox,
  Typography,
  Divider,
  Box
} from '@mui/material';

const FilterDialog = ({ 
  open, 
  onClose, 
  onApply, 
  currentFilters, 
  genres, 
  authors, 
  publishers 
}) => {
  const [filters, setFilters] = useState({
    genre: [],
    author: [],
    publisher: []
  });

  useEffect(() => {
    setFilters(currentFilters);
  }, [currentFilters, open]);

  const handleToggleFilter = (type, value) => {
    setFilters(prev => {
      const current = [...prev[type]];
      const index = current.indexOf(value);
      
      if (index === -1) {
        current.push(value);
      } else {
        current.splice(index, 1);
      }
      
      return {
        ...prev,
        [type]: current
      };
    });
  };

  const handleApply = () => {
    onApply(filters);
  };

  const renderCheckboxGroup = (title, items, type) => (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
        {title}
      </Typography>
      <Divider sx={{ mb: 1 }} />
      <FormGroup>
        {items.map((item) => (
          <FormControlLabel
            key={item}
            control={
              <Checkbox 
                checked={filters[type].includes(item)} 
                onChange={() => handleToggleFilter(type, item)}
              />
            }
            label={item}
          />
        ))}
      </FormGroup>
    </Box>
  );

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Filter Books</DialogTitle>
      <DialogContent dividers>
        {renderCheckboxGroup('Genre', genres, 'genre')}
        {renderCheckboxGroup('Author', authors, 'author')}
        {renderCheckboxGroup('Publisher', publishers, 'publisher')}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={handleApply} color="primary" variant="contained">
          Apply Filters
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FilterDialog;