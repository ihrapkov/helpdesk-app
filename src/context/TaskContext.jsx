import { createContext, useContext, useState, useEffect, useCallback } from "react";

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [currentTask, setCurrentTask] = useState(null);
  const [taskHistory, setTaskHistory] = useState([]);

  // Загрузка сохраненных данных при инициализации
  useEffect(() => {
    const savedTasks = localStorage.getItem("taskChanges");
    if (savedTasks) {
      try {
        const parsed = JSON.parse(savedTasks);
        setTaskHistory(parsed);
      } catch (e) {
        console.error("Ошибка загрузки сохраненных данных:", e);
      }
    }
  }, []);

  // Сохранение изменений в localStorage
  const saveTaskChanges = useCallback((taskNumber, changes) => {
    const savedTasks = localStorage.getItem("taskChanges");
    let tasks = savedTasks ? JSON.parse(savedTasks) : {};
    
    const now = new Date();
    const timestamp = now.toLocaleString("ru-RU");
    
    // Формируем историю изменений
    const newHistory = [];
    if (changes.assigneeId !== undefined) {
      newHistory.push({
        type: "assignee",
        value: changes.assigneeId,
        timestamp,
      });
    }
    if (changes.departmentId !== undefined) {
      newHistory.push({
        type: "department",
        value: changes.departmentId,
        timestamp,
      });
    }
    if (changes.statusId !== undefined) {
      newHistory.push({
        type: "status",
        value: changes.statusId,
        timestamp,
      });
    }

    tasks[taskNumber] = {
      ...tasks[taskNumber],
      ...changes,
      history: [...(tasks[taskNumber]?.history || []), ...newHistory],
    };

    localStorage.setItem("taskChanges", JSON.stringify(tasks));
    setTaskHistory(tasks);
  }, []);

  const updateTask = (task) => {
    // Проверяем, есть ли сохраненные изменения для этой задачи
    const savedChanges = taskHistory[task.taskNumber];
    if (savedChanges) {
      setCurrentTask({
        ...task,
        assigneeId: savedChanges.assigneeId ?? null,
        departmentId: savedChanges.departmentId ?? 1,
        statusId: savedChanges.statusId ?? 1,
        history: savedChanges.history || [],
      });
    } else {
      setCurrentTask({
        ...task,
        assigneeId: null,
        departmentId: 1,
        statusId: 1,
        history: [],
      });
    }
  };

  const updateTaskAssignee = (specialistId) => {
    if (currentTask) {
      const newValue = specialistId ? Number(specialistId) : null;
      setCurrentTask({ ...currentTask, assigneeId: newValue });
      saveTaskChanges(currentTask.taskNumber, { assigneeId: newValue });
    }
  };

  const updateTaskDepartment = (departmentId) => {
    if (currentTask) {
      setCurrentTask({ ...currentTask, departmentId });
      saveTaskChanges(currentTask.taskNumber, { departmentId });
    }
  };

  const updateTaskStatus = (statusId) => {
    if (currentTask) {
      setCurrentTask({ ...currentTask, statusId });
      saveTaskChanges(currentTask.taskNumber, { statusId });
    }
  };

  // Получение истории изменений для задачи
  const getTaskHistory = useCallback((taskNumber) => {
    return taskHistory[taskNumber]?.history || [];
  }, [taskHistory]);

  // Получение изменений для задачи
  const getTaskChanges = useCallback((taskNumber) => {
    return taskHistory[taskNumber] || null;
  }, [taskHistory]);

  return (
    <TaskContext.Provider
      value={{
        currentTask,
        taskHistory,
        updateTask,
        updateTaskAssignee,
        updateTaskDepartment,
        updateTaskStatus,
        getTaskHistory,
        getTaskChanges,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTask должен использоваться внутри TaskProvider");
  }
  return context;
};
