import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

interface Props {
  showOrgColumn: boolean;
  showEventColumn: boolean;
  rows: number;
}

const TableSkeleton = ({ showOrgColumn, showEventColumn, rows }: Props) => {
  return (
    <>
      {Array.from(Array(rows), (_, i) => {
        return (
          <tr key={i} id="trow-transfers">
            <td>
              <Skeleton baseColor="#EAE9ED" />
            </td>
            <td>
              <Skeleton baseColor="#EAE9ED" />
            </td>
            <td>
              <Skeleton baseColor="#EAE9ED" />
            </td>
            <td>
              <Skeleton baseColor="#EAE9ED" />
            </td>
            <td>
              <Skeleton baseColor="#EAE9ED" />
            </td>
            <td>
              <Skeleton baseColor="#EAE9ED" />
            </td>
            <td>
              <Skeleton baseColor="#EAE9ED" />
            </td>
            {showOrgColumn && (
              <td>
                <Skeleton baseColor="#EAE9ED" />
              </td>
            )}
            {showEventColumn && (
              <>
                <td>
                  <Skeleton baseColor="#EAE9ED" />
                </td>
              </>
            )}
          </tr>
        );
      })}
    </>
  );
};

export default TableSkeleton;
