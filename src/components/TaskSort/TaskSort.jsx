import { useFilter } from "../../context/FilterContext";

function TaskSort() {
  const { activeFilter, setFilter, filterCounts } = useFilter();

  return (
    <div className="task-sort">
      <h2>Фильтры</h2>
      <ul className="task">
        <li className={activeFilter === "all" ? "active" : ""}>
          <a href="#0" onClick={(e) => { e.preventDefault(); setFilter("all"); }}>
            Все мои заявки
          </a>
          <span>{filterCounts.all}</span>
        </li>
        <li className={activeFilter === "open" ? "active" : ""}>
          <a href="#0" onClick={(e) => { e.preventDefault(); setFilter("open"); }}>
            Открытые заявки
          </a>
          <span>{filterCounts.open}</span>
        </li>
        <li className={activeFilter === "inProgress" ? "active" : ""}>
          <a href="#0" onClick={(e) => { e.preventDefault(); setFilter("inProgress"); }}>
            Заявки в работе
          </a>
          <span>{filterCounts.inProgress}</span>
        </li>
        <li className={activeFilter === "onHold" ? "active" : ""}>
          <a href="#0" onClick={(e) => { e.preventDefault(); setFilter("onHold"); }}>
            Заявки на удержании
          </a>
          <span>{filterCounts.onHold}</span>
        </li>
        <li className={activeFilter === "overdue" ? "active" : ""}>
          <a href="#0" onClick={(e) => { e.preventDefault(); setFilter("overdue"); }}>
            Просроченые заявки
          </a>
          <span>{filterCounts.overdue}</span>
        </li>
      </ul>
      <h2>Статусы</h2>
      <ul className="task">
        <li>
          <a href="#0">Новые</a>
        </li>
        <li>
          <a href="#0">Открытые</a>
        </li>
        <li>
          <a href="#0">На удержании</a>
        </li>
        <li>
          <a href="#0">На согласовании</a>
        </li>
        <li>
          <a href="#0">Закрытые</a>
        </li>
      </ul>
    </div>
  );
}

export default TaskSort;
