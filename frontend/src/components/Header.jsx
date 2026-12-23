// Header: app title + count of pending tasks
export default function Header({ pendingCount }) {
  return (
    <header className="header">
      <h1>Student Task Tracker</h1>
      <span className="badge">{pendingCount} pending</span>
    </header>
  );
}