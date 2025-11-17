import React from 'react';

const SidebarContext = React.createContext({
  openSidebar: () => {},
  closeSidebar: () => {},
  registerOnSelect: (fn) => {},
  unregisterOnSelect: () => {},
});

export default SidebarContext;
