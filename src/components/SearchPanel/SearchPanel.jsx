import { useRef, useEffect } from "react";
import { useSearch } from "../../context/SearchContext";
import "./SearchPanel.css";

function SearchPanel() {
  const { isSearchOpen, closeSearch, updateSearchQuery, searchQuery, filteredTasks, selectTask } = useSearch();
  const inputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleChange = (e) => {
    updateSearchQuery(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      closeSearch();
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeSearch();
    }
  };

  const handleTaskClick = (taskNumber) => {
    selectTask(taskNumber);
    // Прокрутка к заявке будет обработана в TaskList
    setTimeout(() => {
      const element = document.getElementById(`task-${taskNumber}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.classList.add("task-highlight");
        setTimeout(() => {
          element.classList.remove("task-highlight");
        }, 2000);
      }
    }, 100);
  };

  if (!isSearchOpen) return null;

  return (
    <>
      <div className="search-overlay search-overlay-active" onClick={handleOverlayClick}></div>
      <div className={`search-panel ${isSearchOpen ? "search-panel-open" : ""}`}>
        <div className="search-panel-content">
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Поиск по номеру, теме, автору..."
            value={searchQuery}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />
          <button className="search-close-btn" onClick={closeSearch}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        
        {searchQuery.trim() && (
          <div className="search-results">
            {filteredTasks.length === 0 ? (
              <div className="search-no-results">
                <i className="fa-regular fa-folder-open"></i>
                <span>Заявки не найдены</span>
              </div>
            ) : (
              <>
                <div className="search-results-title">
                  Найдено: {filteredTasks.length}
                </div>
                <ul className="search-results-list">
                  {filteredTasks.map((task) => (
                    <li
                      key={task.taskNumber}
                      className="search-result-item"
                      onClick={() => handleTaskClick(task.taskNumber)}
                    >
                      <div className="search-result-header">
                        <span className="search-result-number">№{task.taskNumber}</span>
                        <span className={`search-result-status ${task.statusClass}`}>
                          {task.taskStatus}
                        </span>
                      </div>
                      <div className="search-result-title">{task.taskTitle}</div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
        
        {!searchQuery.trim() && (
          <div className="search-hints">
            <span>Поиск по:</span>
            <span className="hint">номеру заявки</span>
            <span className="hint">теме</span>
            <span className="hint">автору</span>
          </div>
        )}
      </div>
    </>
  );
}

export default SearchPanel;
