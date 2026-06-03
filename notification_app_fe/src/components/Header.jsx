import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton, TextField, InputAdornment, Badge, alpha } from '@mui/material';
import { Search, Notifications, Menu as MenuIcon, AccountCircle } from '@mui/icons-material';

const Header = ({ onMenuClick, unreadCount, onSearchChange }) => {
  return (
    <AppBar 
      position="fixed" 
      elevation={0}
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1, 
        bgcolor: alpha('#ffffff', 0.9), 
        backdropFilter: 'blur(8px)',
        color: 'text.primary', 
        borderBottom: '1px solid',
        borderColor: 'divider'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onMenuClick}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          
          <Notifications color="primary" sx={{ mr: 1.5, fontSize: 28 }} />
          <Typography 
            variant="h5" 
            noWrap 
            component="div" 
            sx={{ 
              fontWeight: 900, 
              display: { xs: 'none', sm: 'block' },
              letterSpacing: '-0.03em',
              color: 'primary.main'
            }}
          >
            CampusNotify
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 3 }, flexGrow: { xs: 1, sm: 0 }, justifyContent: 'flex-end' }}>
          <TextField
            size="small"
            placeholder="Search campus updates..."
            onChange={(e) => onSearchChange(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search fontSize="small" color="action" />
                  </InputAdornment>
                ),
                sx: { 
                  borderRadius: 3, 
                  bgcolor: 'grey.50',
                  fontSize: '0.85rem',
                  '& fieldset': { border: 'none' },
                  '&:hover': { bgcolor: 'grey.100' },
                  '&.Mui-focused': { bgcolor: 'white', boxShadow: '0 0 0 2px rgba(26, 115, 232, 0.2)' }
                }
              },
            }}
            sx={{ width: { xs: '100%', sm: 320 } }}
          />
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton color="inherit" sx={{ bgcolor: 'grey.50' }}>
              <Badge badgeContent={unreadCount} color="error" sx={{ '& .MuiBadge-badge': { fontWeight: 800 } }}>
                <Notifications fontSize="small" />
              </Badge>
            </IconButton>
            <IconButton color="inherit" sx={{ bgcolor: 'grey.50', display: { xs: 'none', sm: 'flex' } }}>
              <AccountCircle fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
