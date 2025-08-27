import React from "react";
import Skeleton from "react-loading-skeleton";

import "./styles.css";

const DrawerLoadingSkeleton = () => (
  <div className="drawer-loading-skeleton">
    <Skeleton height={56} />
    <Skeleton height={56} />
    <Skeleton height={56} />
    <Skeleton height={56} />
    <Skeleton height={56} />
  </div>
);

export default DrawerLoadingSkeleton;
