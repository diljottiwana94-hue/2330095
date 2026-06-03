import React, { useState, useEffect } from 'react';
import { Box, Toolbar, Container, useMediaQuery, useTheme } from '@mui/material';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import { Log } from '../../../logging-middleware/logger';

const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const drawerWidth = 240;

  useEffect(() => {
    Log(null, 'INFO', 'notification_app_fe', `Navigation: User moved to ${location.pathname}`);
  }, [location.pathname]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    Log(null, 'INFO', 'notification_app_fe', `User Action: Search query updated to "${query}"`);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header 
        onMenuClick={handleDrawerToggle} 
        unreadCount={unreadCount}
        onSearchChange={handleSearch}
      />
      
      <Sidebar 
        mobileOpen={mobileOpen} 
        onMobileClose={() => setMobileOpen(false)} 
        drawerWidth={drawerWidth}
      />

      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: { xs: 2, sm: 3 }, 
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Toolbar />
        <Container maxWidth="lg" sx={{ mt: 2, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          {React.Children.map(children, child => {
            if (React.isValidElement(child) && typeof child.type !== 'string') {
              return React.cloneElement(child, { searchQuery, setUnreadCount });
            }
            return child;
          })}
        </Container>
      </Box>
    </Box>
  );
};

export default Layout;
