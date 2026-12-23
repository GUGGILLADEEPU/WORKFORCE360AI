import { useState } from 'react'
import {
  LayoutDashboard,
  Users,
  Building2,
  BriefcaseBusiness,
  BrainCircuit,
  GraduationCap,
  GitBranch,
  ClipboardList,
  Settings,
  Search,
  Bell,
  ChevronDown,
  ArrowUpRight,
  UserPlus,
  Target,
  Wallet,
  Activity,
  Menu,
  X,
  Sparkles,
  CalendarDays,
  CircleHelp,
} from 'lucide-react'

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

import LogoutButton from './components/LogoutButton'
import Employees from './pages/Employees'
import Departments from './pages/Departments'
import JobRoles from './pages/JobRoles'
import SkillsIntelligence from './pages/SkillsIntelligence'
import './App.css'

const navigation = [
  {
    title: 'WORKSPACE',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard },
      { label: 'Employees', icon: Users },
      { label: 'Departments', icon: Building2 },
      { label: 'Job Roles', icon: BriefcaseBusiness },
    ],
  },
  {
    title: 'INTELLIGENCE',
    items: [
      { label: 'Skills Intelligence', icon: BrainCircuit },
      { label: 'Training & Development', icon: GraduationCap },
      { label: 'Workforce Scenarios', icon: GitBranch },
      { label: 'AI Recommendations', icon: Sparkles },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { label: 'Reports & Analytics', icon: ClipboardList },
      { label: 'Settings', icon: Settings },
    ],
  },
]

const workforceData = [
  { month: 'Jul', employees: 82, required: 88 },
  { month: 'Aug', employees: 86, required: 90 },
  { month: 'Sep', employees: 89, required: 94 },
  { month: 'Oct', employees: 93, required: 98 },
  { month: 'Nov', employees: 96, required: 102 },
  { month: 'Dec', employees: 104, required: 108 },
]

const activities = [
  {
    title: 'Workforce scenario created',
    description: 'Java Development Team expansion',
    time: 'Today, 10:42 AM',
    icon: GitBranch,
    color: 'purple',
  },
  {
    title: 'New employee added',
    description: 'Employee record added to Engineering',
    time: 'Today, 09:15 AM',
    icon: UserPlus,
    color: 'blue',
  },
  {
    title: 'Training program updated',
    description: 'Java and Spring Boot Development',
    time: 'Yesterday, 04:30 PM',
    icon: GraduationCap,
    color: 'green',
  },
]

function Dashboard() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      {/* SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-symbol">
            <BrainCircuit size={25} />
          </div>

          <div className="brand-text">
            <h2>
              WORKFORCE<span>360</span>
            </h2>
            <p>AI INTELLIGENCE PLATFORM</p>
          </div>

          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="organisation-switcher">
          <div className="organisation-icon">
            <Building2 size={19} />
          </div>

          <div className="organisation-info">
            <span>ORGANISATION</span>
            <strong>Demo IT Solutions</strong>
          </div>

          <ChevronDown size={16} />
        </div>

        <nav className="sidebar-navigation">
          {navigation.map((section) => (
            <div className="nav-section" key={section.title}>
              <p className="nav-heading">{section.title}</p>

              {section.items.map((item) => {
                const Icon = item.icon

                return (
                  <button
                    key={item.label}
                    className={`nav-item ${
                      activePage === item.label ? 'active' : ''
                    }`}
                    onClick={() => {
                      setActivePage(item.label)
                      setSidebarOpen(false)
                    }}
                  >
                    <Icon size={18} strokeWidth={1.8} />

                    <span>{item.label}</span>

                    {item.label === 'AI Recommendations' && (
                      <span className="nav-count">3</span>
                    )}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={19} />
            </div>

            <div>
              <strong>Need assistance?</strong>
              <p>Explore platform guidance</p>
            </div>
          </div>

          <div className="sidebar-version">
            WORKFORCE360 AI · VERSION 1.0
          </div>
        </div>
      </aside>

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      {/* MAIN CONTENT */}
      <main className="main-area">
        {/* TOPBAR */}
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumb">
              <span>Workspace</span>
              <span className="breadcrumb-divider">/</span>
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </div>

            <button
              className="icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="profile">
              <div className="profile-avatar">AD</div>

              <div className="profile-details">
                <strong>Admin User</strong>
                <span>Organisation Admin</span>
              </div>
            </div>

            <LogoutButton />
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="page-content">
          {activePage === 'Employees' ? (
            <Employees />
          ) : activePage === 'Departments' ? (
            <Departments />
          ) : activePage === 'Job Roles' ? (
            <JobRoles />
          ) : activePage === 'Skills Intelligence' ? (
            <SkillsIntelligence />
          ) : (
            <>
              {/* WELCOME SECTION */}
              <div className="welcome-section">
                <div>
                  <div className="date-label">
                    <CalendarDays size={15} />
                    <span>WORKFORCE OVERVIEW</span>
                  </div>

                  <h1>
                    {activePage === 'Dashboard'
                      ? 'Workforce Dashboard'
                      : activePage}
                  </h1>

                  <p>
                    Monitor workforce performance and make smarter people
                    decisions.
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setActivePage('Workforce Scenarios')}
                >
                  <GitBranch size={17} />
                  Plan Workforce
                </button>
              </div>

              {/* AI INSIGHT BANNER */}
              <section className="ai-insight-banner">
                <div className="ai-insight-icon">
                  <Sparkles size={21} />
                </div>

                <div className="ai-insight-content">
                  <span>WORKFORCE360 INTELLIGENCE</span>
                  <strong>Your workforce intelligence centre</strong>

                  <p>
                    Bring workforce data, skills intelligence and business
                    planning together in one decision-support platform.
                  </p>
                </div>

                <div className="ai-insight-tag">
                  <span className="status-dot" />
                  Platform overview
                </div>
              </section>

              {/* KPI CARDS */}
              <section className="kpi-grid">
                <KpiCard
                  title="Total Employees"
                  value="104"
                  change="+8.3%"
                  description="vs. previous period"
                  icon={Users}
                  color="blue"
                  positive
                />

                <KpiCard
                  title="Active Departments"
                  value="06"
                  change="Across organisation"
                  description="Department structure"
                  icon={Building2}
                  color="purple"
                />

                <KpiCard
                  title="Skills Coverage"
                  value="78.4%"
                  change="+4.2%"
                  description="vs. previous assessment"
                  icon={Target}
                  color="green"
                  positive
                />

                <KpiCard
                  title="Workforce Budget"
                  value="₹42.5L"
                  change="Annual allocation"
                  description="Planning overview"
                  icon={Wallet}
                  color="orange"
                />
              </section>

              {/* ANALYTICS */}
              <section className="analytics-grid">
                <div className="panel workforce-panel">
                  <div className="panel-header">
                    <div>
                      <h3>Workforce Growth</h3>
                      <p>
                        Employee strength vs. workforce requirements
                      </p>
                    </div>

                    <button className="period-selector">
                      Last 6 months <ChevronDown size={14} />
                    </button>
                  </div>

                  <div className="chart-legend">
                    <span>
                      <i className="legend-dot actual" />
                      Current employees
                    </span>

                    <span>
                      <i className="legend-dot required" />
                      Required workforce
                    </span>
                  </div>

                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={workforceData}
                        margin={{
                          top: 12,
                          right: 8,
                          left: -18,
                          bottom: 0,
                        }}
                      >
                        <defs>
                          <linearGradient
                            id="employeeGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#3978ed"
                              stopOpacity={0.20}
                            />
                            <stop
                              offset="95%"
                              stopColor="#3978ed"
                              stopOpacity={0.01}
                            />
                          </linearGradient>
                        </defs>

                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#edf0f5"
                        />

                        <XAxis
                          dataKey="month"
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fill: '#9299a8',
                            fontSize: 12,
                          }}
                          dy={10}
                        />

                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fill: '#9299a8',
                            fontSize: 12,
                          }}
                        />

                        <Tooltip />

                        <Area
                          type="monotone"
                          dataKey="required"
                          stroke="#a5afc0"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          fill="transparent"
                        />

                        <Area
                          type="monotone"
                          dataKey="employees"
                          stroke="#3978ed"
                          strokeWidth={2.5}
                          fill="url(#employeeGradient)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* WORKFORCE SNAPSHOT */}
                <div className="panel workforce-summary">
                  <div className="panel-header">
                    <div>
                      <h3>Workforce Snapshot</h3>
                      <p>Current organisation composition</p>
                    </div>

                    <button
                      className="more-button"
                      aria-label="More options"
                    >
                      •••
                    </button>
                  </div>

                  <div className="snapshot-total">
                    <strong>104</strong>
                    <span>Total employees</span>
                  </div>

                  <div className="snapshot-list">
                    <SnapshotRow
                      label="Engineering"
                      value="42"
                      percent={40.4}
                      color="blue"
                    />

                    <SnapshotRow
                      label="Operations"
                      value="28"
                      percent={26.9}
                      color="purple"
                    />

                    <SnapshotRow
                      label="Business Development"
                      value="19"
                      percent={18.3}
                      color="green"
                    />

                    <SnapshotRow
                      label="Human Resources"
                      value="15"
                      percent={14.4}
                      color="orange"
                    />
                  </div>

                  <button
                    className="text-link"
                    onClick={() => setActivePage('Departments')}
                  >
                    View departments <ArrowUpRight size={15} />
                  </button>
                </div>
              </section>

              {/* BOTTOM SECTION */}
              <section className="bottom-grid">
                <div className="panel activity-panel">
                  <div className="panel-header">
                    <div>
                      <h3>Recent Activity</h3>
                      <p>Latest updates across your organisation</p>
                    </div>

                    <button
                      className="text-link"
                      onClick={() => setActivePage('Reports & Analytics')}
                    >
                      View all <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div className="activity-list">
                    {activities.map((activity, index) => {
                      const Icon = activity.icon

                      return (
                        <div className="activity-item" key={index}>
                          <div
                            className={`activity-icon ${activity.color}`}
                          >
                            <Icon size={18} />
                          </div>

                          <div className="activity-description">
                            <strong>{activity.title}</strong>
                            <span>{activity.description}</span>
                          </div>

                          <time>{activity.time}</time>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* DECISION INTELLIGENCE */}
                <div className="panel decision-panel">
                  <div className="panel-header">
                    <div>
                      <h3>Decision Intelligence</h3>
                      <p>Workforce planning at a glance</p>
                    </div>

                    <div className="decision-icon">
                      <BrainCircuit size={19} />
                    </div>
                  </div>

                  <div className="decision-metric">
                    <div>
                      <span>Open workforce scenarios</span>
                      <strong>03</strong>
                    </div>

                    <Activity size={20} />
                  </div>

                  <div className="decision-metric">
                    <div>
                      <span>Pending recommendations</span>
                      <strong>03</strong>
                    </div>

                    <Sparkles size={20} />
                  </div>

                  <button
                    className="decision-button"
                    onClick={() => setActivePage('AI Recommendations')}
                  >
                    Explore intelligence <ArrowUpRight size={16} />
                  </button>
                </div>
              </section>

              {/* FOOTER */}
              <footer className="footer">
                <span>
                  © 2026 WORKFORCE360 AI. All rights reserved.
                </span>
                <span>
                  Intelligent Workforce Planning & Decision Intelligence
                </span>
              </footer>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

// REUSABLE KPI CARD
function KpiCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  color,
  positive,
}) {
  return (
    <div className="kpi-card">
      <div className="kpi-top">
        <span>{title}</span>

        <div className={`kpi-icon ${color}`}>
          <Icon size={19} />
        </div>
      </div>

      <div className="kpi-value">{value}</div>

      <div className="kpi-bottom">
        <span className={positive ? 'positive-change' : 'neutral-change'}>
          {positive && <ArrowUpRight size={14} />}
          {change}
        </span>

        <span>{description}</span>
      </div>
    </div>
  )
}

// REUSABLE WORKFORCE SNAPSHOT ROW
function SnapshotRow({ label, value, percent, color }) {
  return (
    <div className="snapshot-row">
      <div className="snapshot-label">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>

      <div className="progress-track">
        <div
          className={`progress-fill ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export default Dashboard