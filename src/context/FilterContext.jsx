import { createContext, useContext, useState, useCallback, useMemo } from "react";
import { useTask } from "./TaskContext";
import taskData from "../data";

const FilterContext = createContext(null);

export const FilterProvider = ({ children }) => {
  const { taskHistory } = useTask();
  const [activeFilter, setActiveFilter] = useState("all");

  // Подсчет заявок по фильтрам
  const filterCounts = useMemo(() => {
    const currentUser = localStorage.getItem("user");
    const currentUsername = currentUser ? JSON.parse(currentUser).username : null;
    
    // Находим ID текущего пользователя среди специалистов
    const specialists = [
      { id: 1, name: "Акимов Андрей" },
      { id: 2, name: "Алимов Денис" },
      { id: 3, name: "Тютюнников Андрей" },
      { id: 4, name: "Ивлиев Тимур" },
      { id: 5, name: "Петров Сергей" },
      { id: 6, name: "Сидоров Алексей" },
    ];
    
    const currentUserSpecialist = specialists.find(s => 
      s.name.toLowerCase().includes(currentUsername?.toLowerCase())
    );
    const currentSpecialistId = currentUserSpecialist?.id;

    const counts = {
      all: 0,           // Все мои заявки
      open: 0,          // Открытые заявки
      inProgress: 0,    // В работе
      onHold: 0,        // На удержании
      overdue: 0,       // Просроченные
    };

    taskData.forEach((task) => {
      const changes = taskHistory[task.taskNumber];
      const statusId = changes?.statusId ?? null;
      const assigneeId = changes?.assigneeId ?? null;

      // Статусы: 1=Новая, 2=В работе, 3=Открытая, 4=Удержание, 5=Закрытая
      const isNew = statusId === 1 || (!statusId && task.statusClass === "green");
      const isOpen = statusId === 3 || (!statusId && task.statusClass === "orange");
      const isInProgress = statusId === 2 || (!statusId && task.statusClass === "blue");
      const isOnHold = statusId === 4 || (!statusId && task.statusClass === "grey");
      const isClosed = statusId === 5 || (!statusId && task.statusClass === "closed");

      // Проверка на "мои заявки" - назначен ли текущий пользователь
      const isMyTask = currentSpecialistId && assigneeId === currentSpecialistId;

      // Все мои заявки (назначенные на текущего пользователя)
      if (isMyTask) {
        counts.all++;
      }

      // Открытые заявки (статус "Открытая" или "Новая", не закрытые)
      if ((isOpen || isNew) && !isClosed) {
        counts.open++;
      }

      // В работе
      if (isInProgress) {
        counts.inProgress++;
      }

      // На удержании
      if (isOnHold) {
        counts.onHold++;
      }

      // Просроченные (задачи со статусом не "Закрытая" и датой старше 7 дней)
      if (!isClosed) {
        const taskDate = new Date(task.taskDate);
        const now = new Date();
        const diffDays = (now - taskDate) / (1000 * 60 * 60 * 24);
        if (diffDays > 7) {
          counts.overdue++;
        }
      }
    });

    return counts;
  }, [taskHistory]);

  const setFilter = useCallback((filter) => {
    setActiveFilter(filter);
  }, []);

  // Фильтрация задач
  const getFilteredTasks = useCallback((tasks) => {
    if (activeFilter === "all") {
      // Все мои заявки - возвращаем все задачи, но помечаем фильтр
      return tasks;
    }

    const currentUser = localStorage.getItem("user");
    const currentUsername = currentUser ? JSON.parse(currentUser).username : null;
    
    const specialists = [
      { id: 1, name: "Акимов Андрей" },
      { id: 2, name: "Алимов Денис" },
      { id: 3, name: "Тютюнников Андрей" },
      { id: 4, name: "Ивлиев Тимур" },
      { id: 5, name: "Петров Сергей" },
      { id: 6, name: "Сидоров Алексей" },
    ];
    
    const currentUserSpecialist = specialists.find(s => 
      s.name.toLowerCase().includes(currentUsername?.toLowerCase())
    );
    const currentSpecialistId = currentUserSpecialist?.id;

    return tasks.filter((task) => {
      const changes = taskHistory[task.taskNumber];
      const statusId = changes?.statusId ?? null;
      const assigneeId = changes?.assigneeId ?? null;

      const isNew = statusId === 1 || (!statusId && task.statusClass === "green");
      const isOpen = statusId === 3 || (!statusId && task.statusClass === "orange");
      const isInProgress = statusId === 2 || (!statusId && task.statusClass === "blue");
      const isOnHold = statusId === 4 || (!statusId && task.statusClass === "grey");
      const isClosed = statusId === 5 || (!statusId && task.statusClass === "closed");

      const isMyTask = currentSpecialistId && assigneeId === currentSpecialistId;

      switch (activeFilter) {
        case "all":
          return isMyTask;
        case "open":
          return (isOpen || isNew) && !isClosed;
        case "inProgress":
          return isInProgress;
        case "onHold":
          return isOnHold;
        case "overdue": {
          if (isClosed) return false;
          const taskDate = new Date(task.taskDate);
          const now = new Date();
          const diffDays = (now - taskDate) / (1000 * 60 * 60 * 24);
          return diffDays > 7;
        }
        default:
          return true;
      }
    });
  }, [activeFilter, taskHistory]);

  return (
    <FilterContext.Provider
      value={{
        activeFilter,
        setFilter,
        filterCounts,
        getFilteredTasks,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error("useFilter должен использоваться внутри FilterProvider");
  }
  return context;
};
