import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTask } from "../../context/TaskContext";
import { specialists, departments, statuses } from "../../data/taskData";
import taskData from "../../data";
import "./TaskPage.css";

function TaskPage() {
  const { taskNumber } = useParams();
  const navigate = useNavigate();
  const { currentTask, updateTask, updateTaskAssignee, updateTaskDepartment, updateTaskStatus, getTaskHistory } = useTask();

  // Находим заявку по номеру
  const task = taskData.find((t) => String(t.taskNumber) === taskNumber);

  // Получаем историю из сохраненных данных
  const savedHistory = getTaskHistory(task?.taskNumber);

  useEffect(() => {
    if (task && (!currentTask || currentTask.taskNumber !== task.taskNumber)) {
      // Инициализируем задачу с данными из data.js и добавляем поля для назначения
      updateTask({
        ...task,
        assigneeId: null, // Назначенный исполнитель
        departmentId: 1, // Отдел по умолчанию (Системные администраторы)
        statusId: 1, // Статус по умолчанию
      });
    }
  }, [task, currentTask, updateTask]);

  if (!task) {
    return (
      <div className="task-page-not-found">
        <h1>Заявка не найдена</h1>
        <p>Заявка с номером {taskNumber} не существует</p>
        <button onClick={() => navigate("/")}>Вернуться на главную</button>
      </div>
    );
  }

  const handleAssigneeChange = (e) => {
    updateTaskAssignee(e.target.value);
  };

  const handleDepartmentChange = (e) => {
    updateTaskDepartment(Number(e.target.value));
  };

  const handleStatusChange = (e) => {
    updateTaskStatus(Number(e.target.value));
  };

  // Получаем текущие значения
  const currentSpecialist = specialists.find((s) => s.id === Number(currentTask?.assigneeId));
  const currentDepartment = departments.find((d) => d.id === currentTask?.departmentId);
  const currentStatus = statuses.find((s) => s.id === currentTask?.statusId);

  // Форматирование истории изменений
  const formatHistoryItem = (item) => {
    switch (item.type) {
      case "assignee": {
        const specialist = specialists.find((s) => s.id === item.value);
        return {
          icon: "fa-user-check",
          text: `Назначен исполнитель: ${specialist?.name || "Не назначен"}`,
        };
      }
      case "department": {
        const department = departments.find((d) => d.id === item.value);
        return {
          icon: "fa-building",
          text: `Отдел изменён на: ${department?.name || "Не указан"}`,
        };
      }
      case "status": {
        const status = statuses.find((s) => s.id === item.value);
        return {
          icon: "fa-circle-check",
          text: `Статус изменён на: ${status?.name || "Не указан"}`,
        };
      }
      default:
        return { icon: "fa-circle", text: "Изменение" };
    }
  };

  return (
    <div className="task-page">
      <div className="task-page-header">
        <Link to="/" className="back-button">
          <i className="fa-solid fa-arrow-left"></i>
          Назад к списку
        </Link>
        <div className="task-page-title">
          <h1>Заявка №{task.taskNumber}</h1>
          <span className={`task-page-status ${currentStatus?.class || task.statusClass}`}>
            {currentStatus?.name || task.taskStatus}
          </span>
        </div>
      </div>

      <div className="task-page-content">
        {/* Основная информация */}
        <div className="task-info-card">
          <h2>Информация о заявке</h2>
          <div className="task-info-grid">
            <div className="task-info-item">
              <label>Тема:</label>
              <p className="task-info-value">{task.taskTitle}</p>
            </div>
            <div className="task-info-item">
              <label>Описание:</label>
              <p className="task-info-value task-description-text">{task.taskDeskription}</p>
            </div>
            <div className="task-info-item">
              <label>Автор:</label>
              <p className="task-info-value">
                <i className="fa-regular fa-circle-user"></i>
                Скигина Татьяна
              </p>
            </div>
            <div className="task-info-item">
              <label>Дата создания:</label>
              <p className="task-info-value">{task.taskDate}</p>
            </div>
          </div>
        </div>

        {/* Назначение исполнителя и отдела */}
        <div className="task-assignment-card">
          <h2>Назначения</h2>

          <div className="task-assignment-item">
            <label htmlFor="assignee">Исполнитель:</label>
            <select id="assignee" value={currentSpecialist?.id || ""} onChange={handleAssigneeChange}>
              <option value="">Не назначен</option>
              {specialists.map((specialist) => (
                <option key={specialist.id} value={specialist.id}>
                  {specialist.name}
                </option>
              ))}
            </select>
            {currentSpecialist && (
              <div className="assignee-info">
                <i className="fa-regular fa-circle-user"></i>
                <span>{currentSpecialist.email}</span>
              </div>
            )}
          </div>

          <div className="task-assignment-item">
            <label htmlFor="department">Отдел:</label>
            <select id="department" value={currentDepartment?.id || ""} onChange={handleDepartmentChange}>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div className="task-assignment-item">
            <label htmlFor="status">Статус:</label>
            <select id="status" value={currentStatus?.id || ""} onChange={handleStatusChange}>
              {statuses.map((status) => (
                <option key={status.id} value={status.id}>
                  {status.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Боковая панель с историей */}
        <div className="task-sidebar">
          <div className="task-history-card">
            <h2>История изменений</h2>
            <div className="task-history-list">
              <div className="task-history-item">
                <div className="history-icon">
                  <i className="fa-solid fa-circle-plus"></i>
                </div>
                <div className="history-content">
                  <p>Заявка создана</p>
                  <span className="history-date">{task.taskDate}</span>
                </div>
              </div>
              {/* Отображение сохраненной истории */}
              {savedHistory.map((item, index) => {
                const formatted = formatHistoryItem(item);
                return (
                  <div key={index} className="task-history-item">
                    <div className="history-icon">
                      <i className={`fa-solid ${formatted.icon}`}></i>
                    </div>
                    <div className="history-content">
                      <p>{formatted.text}</p>
                      <span className="history-date">{item.timestamp}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
