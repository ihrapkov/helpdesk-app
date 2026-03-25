import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../../context/SearchContext";
import { useTask } from "../../context/TaskContext";
import { useFilter } from "../../context/FilterContext";
import { specialists, departments, statuses } from "../../data/taskData";
import "./TaskList.css";
import taskData from "../../data";

function TaskList() {
  const { searchQuery, updateFilteredTasks } = useSearch();
  const { getTaskChanges } = useTask();
  const { activeFilter, getFilteredTasks } = useFilter();

  // Фильтрация заявок по поисковому запросу
  const filteredTasks = useMemo(() => {
    let tasks = taskData.filter((task) => {
      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase();
      const taskNumber = String(task.taskNumber).toLowerCase();
      const taskTitle = task.taskTitle.toLowerCase();
      const taskAuthor = "скигина татьяна";

      return (
        taskNumber.includes(query) ||
        taskTitle.includes(query) ||
        taskAuthor.includes(query)
      );
    });

    // Применяем фильтр из сайдбара
    tasks = getFilteredTasks(tasks);

    return tasks;
  }, [searchQuery, getFilteredTasks]);

  // Обновляем отфильтрованные задачи в контексте для отображения в SearchPanel
  useEffect(() => {
    if (searchQuery.trim()) {
      updateFilteredTasks(filteredTasks);
    } else {
      updateFilteredTasks([]);
    }
  }, [searchQuery, updateFilteredTasks]);

  if (filteredTasks.length === 0) {
    return (
      <div className="no-tasks">
        {searchQuery ? "Заявки не найдены" : "Нет задач"}
      </div>
    );
  }

  return filteredTasks.map((item) => {
    // Получаем сохраненные изменения для заявки
    const taskChanges = getTaskChanges(item.taskNumber);
    
    // Определяем текущие значения с учетом изменений
    const currentSpecialist = taskChanges?.assigneeId 
      ? specialists.find((s) => s.id === taskChanges.assigneeId)
      : null;
    const currentDepartment = taskChanges?.departmentId 
      ? departments.find((d) => d.id === taskChanges.departmentId)
      : departments.find((d) => d.id === 1); // По умолчанию
    const currentStatus = taskChanges?.statusId 
      ? statuses.find((s) => s.id === taskChanges.statusId)
      : null;

    return (
      <div className="task-wrapper" id={`task-${item.taskNumber}`} key={item.taskNumber}>
        <div className="task-header">
          <div className="task-id">
            <span>{item.taskNumber}</span>
            <span className={`task-status ${currentStatus?.class || item.statusClass}`}>
              {currentStatus?.name || item.taskStatus}
            </span>
          </div>
          <Link to={`/task/${item.taskNumber}`} className="task-title-link">
            {item.taskTitle}
          </Link>
        </div>
        <div className="task-description">
          <div className="task-autor">
            <i className="fa-regular fa-circle-user"></i>Скигина Татьяна
          </div>
          <div className="task-specialist">
            <i className="fa-regular fa-circle-user"></i>
            {currentSpecialist ? (
              <span>{currentSpecialist.name}</span>
            ) : (
              <span style={{ color: "#999" }}>Не назначен</span>
            )}
          </div>
          <div className="task-priority">Normal</div>
          <div className="task-category">{currentDepartment?.name || "Системные администраторы"}</div>
          <div className="task-date">{item.taskDate}</div>
        </div>
      </div>
    );
  });
}

export default TaskList;
