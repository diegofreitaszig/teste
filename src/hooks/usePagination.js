import { useState, useCallback } from "react";

const usePagination = (initialConfig = {}) => {
  const [paginationConfig, setPaginationConfig] = useState({
    currentPage: 1,
    firstPage: 1,
    lastPage: 1,
    perPage: 10,
    total: 0,
    ...initialConfig,
  });

  const setPage = useCallback((page) => {
    setPaginationConfig((prevConfig) => ({
      ...prevConfig,
      currentPage: Math.min(
        Math.max(page, prevConfig.firstPage),
        prevConfig.lastPage
      ),
    }));
  }, []);

  const setItemsPerPage = useCallback(
    (perPage) => {
      const parsedPerPage = parseInt(perPage, 10);
      const newLastPage = Math.ceil(paginationConfig.total / parsedPerPage);
      const newCurrentPage = Math.min(
        paginationConfig.currentPage,
        newLastPage
      );

      setPaginationConfig((prevConfig) => ({
        ...prevConfig,
        perPage: parsedPerPage,
        currentPage: newCurrentPage,
        lastPage: newLastPage,
      }));
    },
    [paginationConfig.total, paginationConfig.currentPage]
  );

  const setTotal = useCallback((total) => {
    setPaginationConfig((prevConfig) => {
      const lastPage = Math.ceil(total / prevConfig.perPage);
      return {
        ...prevConfig,
        total,
        lastPage: lastPage > 0 ? lastPage : 1,
      };
    });
  }, []);

  const nextPage = useCallback(() => {
    setPage(paginationConfig.currentPage + 1);
  }, [paginationConfig.currentPage, setPage]);

  const prevPage = useCallback(() => {
    setPage(paginationConfig.currentPage - 1);
  }, [paginationConfig.currentPage, setPage]);

  const getPaginationIndex = useCallback(() => {
    const startIndex =
      (paginationConfig.currentPage - 1) * paginationConfig.perPage;
    const endIndex = Math.min(
      startIndex + paginationConfig.perPage,
      paginationConfig.total
    );

    return { startIndex, endIndex };
  }, [
    paginationConfig.currentPage,
    paginationConfig.perPage,
    paginationConfig.total,
  ]);

  return {
    paginationConfig,
    setPage,
    setItemsPerPage,
    setTotal,
    nextPage,
    prevPage,
    getPaginationIndex,
  };
};

export default usePagination;
