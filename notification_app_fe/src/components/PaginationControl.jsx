import React from 'react';
import { Box, Pagination, Typography } from '@mui/material';

const PaginationControl = ({ count, page, onChange, totalItems, itemsPerPage }) => {
  if (count <= 1) return null;

  const start = (page - 1) * itemsPerPage + 1;
  const end = Math.min(page * itemsPerPage, totalItems);

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: { xs: 'column', sm: 'row' }, 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      mt: 4, 
      gap: 2 
    }}>
      <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
        Showing {start}-{end} of {totalItems} notifications
      </Typography>
      <Pagination 
        count={count} 
        page={page} 
        onChange={onChange} 
        color="primary" 
        shape="rounded"
        size="large"
      />
    </Box>
  );
};

export default PaginationControl;
