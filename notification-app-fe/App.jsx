import { useMemo, useState } from 'react';
import './index.css';

const initialNotifications = [
  { id: 1, title: 'New message from HR', message: 'Your leave request was approved.', time: '5 min ago', unread: true },
  { id: 2, title: 'System update', message: 'The maintenance window starts tonight.', time: '18 min ago', unread: true },
  { id: 3, title: 'Project reminder', message: 'Review the final draft before noon.', time: '1 hr ago', unread: false },
  { id: 4, title: 'Team invite', message: 'You were added to the design review.', time: '2 hrs ago', unread: true },
];

function App() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = useMemo(() => notifications.filter((item) => item.unread).length, [notifications]);
  const topUnread = useMemo(() => notifications.filter((item) => item.unread).slice(0, 3), [notifications]);

  const markAsRead = (id) => {
    setNotifications((current) => current.map((item) => (item.id === id ? { ...item, unread: false } : item)));
  };

  return (
    <div className="app">
      <header className="site-header">
        <nav className="nav container">
          <a className="brand" href="#home">NotifyHub</a>
          <div className="nav-links">
            <a href="#home" className="active">Home</a>
            <a href="#notifications">Notifications</a>
          </div>
        </nav>
      </header>

      <main id="home" className="container main-shell">
        <section className="hero-card hero-intro">
          <p className="eyebrow">Stage 1</p>
          <h1>Unread notifications are shown clearly and instantly.</h1>
          <p className="hero-text">
            This page highlights the most important alerts first so they are easy to notice and act on.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#notifications">View unread notifications</a>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card highlight-card">
            <h3>{unreadCount}</h3>
            <p>Unread items</p>
          </div>
          <div className="stat-card">
            <h3>{topUnread.length}</h3>
            <p>Top unread shown</p>
          </div>
          <div className="stat-card">
            <h3>{notifications.length}</h3>
            <p>Total notifications</p>
          </div>
        </section>

        <section id="notifications" className="section">
          <div className="section-heading">
            <p className="eyebrow">Notifications</p>
            <h2>Top unread notifications</h2>
            <p className="section-intro">These are the most relevant unread updates for the user.</p>
          </div>

          <div className="notification-list">
            {topUnread.map((item) => (
              <article key={item.id} className="notification-card">
                <div className="notification-main">
                  <div className="dot" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.message}</p>
                    <span>{item.time}</span>
                  </div>
                </div>
                <button className="btn btn-secondary" onClick={() => markAsRead(item.id)}>
                  Mark as read
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <p>© {new Date().getFullYear()} NotifyHub. Built for Stage 1.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
