import React from 'react';
import { Box, FormControl, InputLabel, Select, MenuItem, ToggleButtonGroup, ToggleButton, Typography, Paper } from '@mui/material';

const FilterBar = ({ filterType, onFilterChange, topN, onTopNChange, showTopN = false }) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: { xs: 'column', md: 'row' },
      gap: 3, 
      mb: 4, 
      alignItems: { xs: 'stretch', md: 'center' }, 
      justifyContent: 'space-between' 
    }}>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexGrow: 1 }}>
        <FormControl size="small" sx={{ minWidth: 220 }}>
          <InputLabel>Category Filter</InputLabel>
          <Select
            value={filterType}
            label="Category Filter"
            onChange={(e) => onFilterChange(e.target.value)}
            sx={{ borderRadius: 2 }}
          >
            <MenuItem value="All">All Categories</MenuItem>
            <MenuItem value="Placements Only">Placements Only</MenuItem>
            <MenuItem value="Results Only">Results Only</MenuItem>
            <MenuItem value="Events Only">Events Only</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {showTopN && (
        <Paper variant="outlined" sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2, 
          px: 2, 
          py: 0.5, 
          borderRadius: 2,
          bgcolor: 'rgba(156, 39, 176, 0.02)',
          borderColor: 'rgba(156, 39, 176, 0.1)'
        }}>
          <Typography variant="body2" sx={{ fontWeight: 700, color: 'secondary.main' }}>
            Show Top:
          </Typography>
          <ToggleButtonGroup
            size="small"
            value={topN}
            exclusive
            onChange={(e, nextValue) => nextValue && onTopNChange(nextValue)}
            aria-label="top n selection"
            color="secondary"
          >
            <ToggleButton value={10} sx={{ fontWeight: 700, px: 2 }}>10</ToggleButton>
            <ToggleButton value={15} sx={{ fontWeight: 700, px: 2 }}>15</ToggleButton>
            <ToggleButton value={20} sx={{ fontWeight: 700, px: 2 }}>20</ToggleButton>
          </ToggleButtonGroup>
        </Paper>
      )}
    </Box>
  );
};

export default FilterBar;
