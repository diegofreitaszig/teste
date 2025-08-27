import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import PropTypes from "prop-types";
import { NewTableData, NewTableRow } from "components/newTable";

TableSkeleton.propTypes = {
  rows: PropTypes.number,
  columns: PropTypes.number,
};

export function TableSkeleton({ rows, columns }) {
  return (
    <>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <NewTableRow key={rowIndex}>
          {Array.from({ length: columns }, (_, colIndex) => (
            <NewTableData key={colIndex}>
              <Skeleton baseColor="#EAE9ED" />
            </NewTableData>
          ))}
        </NewTableRow>
      ))}
    </>
  );
}
