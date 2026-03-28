import { useState } from 'react'

function WalletSidebar({ activeTab, onTabChange }) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'credentials', label: 'My Credentials', icon: '📜' },
    { id: 'share', label: 'Share Credential', icon: '🔗' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ]

  const handleTabClick = (tabId) => {
    onTabChange(tabId)
  }

  return (
    <aside className={`wallet-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <button
        className="sidebar-toggle"
        onClick={() => setIsCollapsed(!isCollapsed)}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      <nav className="sidebar-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => handleTabClick(tab.id)}
            title={tab.label}
          >
            <span className="tab-icon">{tab.icon}</span>
            {!isCollapsed && <span className="tab-label">{tab.label}</span>}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default WalletSidebar
