import { createContext, useContext, useState, useCallback } from "react";

const SearchContext = createContext(null);

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [filteredTasks, setFilteredTasks] = useState([]);

  const openSearch = useCallback(() => {
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
    setFilteredTasks([]);
  }, []);

  const updateSearchQuery = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const updateFilteredTasks = useCallback((tasks) => {
    setFilteredTasks(tasks);
  }, []);

  const selectTask = useCallback((taskNumber) => {
    // Закрытие поиска после выбора заявки
    setIsSearchOpen(false);
    setSearchQuery("");
    setFilteredTasks([]);
    // Возвращаем номер выбранной заявки для прокрутки
    return taskNumber;
  }, []);

  return (
    <SearchContext.Provider
      value={{
        searchQuery,
        isSearchOpen,
        filteredTasks,
        openSearch,
        closeSearch,
        updateSearchQuery,
        updateFilteredTasks,
        selectTask,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch должен использоваться внутри SearchProvider");
  }
  return context;
};
