import React from "react";
import cn from "classnames";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import Tootip from "components/v2/Tooltip";
import InfoSvg from "assets/icons/info.svg?react";

import "./styles.css";

interface DetailCardProps {
  title: string;
  content?: string;
  subTitle?: React.ReactNode;
  className?: React.CSSProperties;
  isLoading?: boolean;
  tooltip?: string;
  tooltipClassName?: string;
}

const DetailCard = ({
  title,
  content,
  subTitle,
  tooltip,
  className,
  isLoading,
  tooltipClassName,
}: DetailCardProps) => (
  <div className={cn("detail-card-wrapper", className)}>
    <div className="detail-card-title">
      {title}
      {tooltip && (
        <Tootip
          contentClassName={cn("detail-card-tooltip", tooltipClassName)}
          content={tooltip}
          position="right"
          icon={<InfoSvg />}
        />
      )}
    </div>
    {isLoading ? (
      <>
        <Skeleton
          borderRadius={8}
          baseColor="#EAE9ED"
          className="first-skeleton"
        />
        <Skeleton borderRadius={8} baseColor="#EAE9ED" count={2} />
      </>
    ) : (
      <>
        {content && <span className="detail-card-content">{content}</span>}
        {subTitle && <div className="detail-card-subtitle">{subTitle}</div>}
      </>
    )}
  </div>
);

export default DetailCard;
