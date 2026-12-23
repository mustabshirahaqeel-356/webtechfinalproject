// Filters: search by title + filter by status
const OPTIONS = ["All", "Pending", "Done"];

export default function Filters({ search, onSearch, status, onStatus }) {
  return (
    <div className="filters">
      <input
        placeholder="Search by title..."
        aria-label="Search by title"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      {OPTIONS.map((option) => (
        <button
          key={option}
          className={status === option ? "chip on" : "chip"}
          onClick={() => onStatus(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}