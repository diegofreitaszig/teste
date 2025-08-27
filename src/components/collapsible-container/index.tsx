import React, { useEffect, useRef, useState } from "react";
import { Container, Content, Header } from "./styles";
import ChevronDown from "../../assets/icons/chevron-down.svg?react";
import ChevronUp from "../../assets/icons/chevron-up.svg?react";

interface CollapsibleContainerProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const CollapsibleContainer: React.FC<CollapsibleContainerProps> = ({
  title,
  icon,
  children,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef(null);
  useEffect(() => {
    if (contentRef.current) {
      // Access the height of the element
      const height = contentRef.current.offsetHeight;
      setContentHeight(height);
    }
  }, []);
  return (
    <Container isCollapsed={isCollapsed} contentHeight={contentHeight}>
      <Header>
        <div>
          {icon}
          <h1>{title}</h1>
        </div>
        <div
          className="collapsbile-icon-container"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {!isCollapsed ? (
            <ChevronUp stroke="#0050C3" strokeWidth={2} />
          ) : (
            <ChevronDown stroke="#0050C3" strokeWidth={2} />
          )}
        </div>
      </Header>
      <Content ref={contentRef} isCollapsed={isCollapsed}>
        {children}
      </Content>
    </Container>
  );
};
