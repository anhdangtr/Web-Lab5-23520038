// src/exercises/Part3/Tabs.js
import React, { createContext, useContext, useState } from 'react';

const TabsContext = createContext();

export function Tabs({ children, defaultIndex = 0 }) {
  const [activeTabIndex, setActiveTabIndex] = useState(defaultIndex);
  return (
    <TabsContext.Provider value={{ activeTabIndex, setActiveTabIndex }}>
      <div className="tabs-container">{children}</div>
    </TabsContext.Provider>
  );
}

Tabs.List = ({ children }) => <div className="tabs-list">{children}</div>;

function TabComponent({ index, children }) {
  const { activeTabIndex, setActiveTabIndex } = useContext(TabsContext);
  return (
    <button 
      onClick={() => setActiveTabIndex(index)}
      style={{ fontWeight: activeTabIndex === index ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  );
}

function PanelComponent({ index, children }) {
  const { activeTabIndex } = useContext(TabsContext);
  return activeTabIndex === index ? <div className="panel">{children}</div> : null;
}

Tabs.Tab = TabComponent;
Tabs.Panel = PanelComponent;