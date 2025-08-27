import React from "react";
import cn from "classnames";
import ModernDrawer from "react-modern-drawer";

import DrawerHeader from "components/v2/DrawerHeader";
import DrawerLoadingSkeleton from "components/v2/DrawerLoadingSkeleton";

import "./styles.css";

interface Props {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  isLoading?: boolean;
  header?: string;
}

const Drawer: React.FC<Props> = ({
  open,
  onClose,
  children,
  className,
  isLoading = false,
  header,
}) => (
  <ModernDrawer
    open={open}
    onClose={onClose}
    className={cn("zig-drawer", className)}
    direction="right"
    overlayOpacity={0}
    lockBackgroundScroll
  >
    {header && <DrawerHeader title={header} onClose={onClose} />}
    {isLoading ? <DrawerLoadingSkeleton /> : children}
  </ModernDrawer>
);

export default Drawer;
