import cn from "classnames";
import React from "react";
import { useTranslation } from "react-i18next";

import More from "assets/icons/moreVertical.svg?react";
import Edit from "assets/icons/edit.svg?react";
import LinkSvg from "assets/icons/link-icon.svg?react";
import External from "assets/icons/external.svg?react";
import Handle from "assets/icons/handle.svg?react";
import Delete from "assets/icons/delete.svg?react";

import Tooltip from "components/v2/Tooltip";

import useHandleOutsideClick from "hooks/useHandleOutsideClick";

import "./styles.css";

interface ActionButtonProps {
  dropdownOpen: boolean;
  linkEvent: string;
  setDropdownOpen: (code: string) => void;
  openPromoterDrawer: (id: string) => void;
  handleDeleteDiscountCode: (item: any) => void;
  revert?: boolean;
  item: any;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  dropdownOpen,
  linkEvent,
  setDropdownOpen,
  openPromoterDrawer,
  item,
  handleDeleteDiscountCode,
}) => {
  const ref = useHandleOutsideClick(() => {
    if (dropdownOpen) setDropdownOpen(null);
  });

  const handleActionButtonClick = (event) => {
    event.stopPropagation();
    setDropdownOpen(item.code);
  };

  return (
    <div className="pc-table-action" ref={ref}>
      <button
        className={cn("pc-table-action-button", {
          "pc-table-action-active": dropdownOpen,
        })}
        onClick={handleActionButtonClick}
      >
        <More />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setDropdownOpen(null);
        }}
        className={cn("overlay", { "overlay-display": dropdownOpen })}
      ></button>

      {dropdownOpen && (
        <Actions
          closeDropdown={() => setDropdownOpen(null)}
          item={item}
          linkEvent={linkEvent}
          openPromoterDrawer={openPromoterDrawer}
          handleDeleteDiscountCode={handleDeleteDiscountCode}
        />
      )}
    </div>
  );
};

const Actions = ({
  item,
  linkEvent,
  closeDropdown,
  openPromoterDrawer,
  handleDeleteDiscountCode,
}) => {
  const { t } = useTranslation("tickets");

  return (
    <div className="pc-table-action-dropdown">
      <button
        data-testid="promoCode-closeDropdown-button"
        className="mobile-close"
        onClick={(e) => {
          e.stopPropagation();
          closeDropdown();
        }}
      >
        <Handle />
      </button>
      <button
        onClick={closeDropdown}
        data-testid="promoCode-openEditLine-button"
      >
        <Edit className="stroke-svg" />
        {t("promotionalCode.actionDropdown.edit")}
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          closeDropdown();
          openPromoterDrawer(item.id);
        }}
        data-testid="promoCode-openPromoterDrawer-button"
      >
        <LinkSvg className="fill-svg" />
        {t("promotionalCode.actionDropdown.link")}
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          closeDropdown();
          window.open(`${linkEvent}?cupom=${item.code}`);
        }}
        data-testid="promoCode-openExternal-button"
      >
        <External className="stroke-svg" />
        {t("promotionalCode.actionDropdown.apply")}
      </button>

      <Tooltip
        icon={
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeDropdown();
              if (!Number(item.used)) {
                handleDeleteDiscountCode(item);
              }
            }}
            disabled={!!item.hasLinkedPurchases}
            data-testid="promoCode-deleteLine-button"
            className={cn({ "button-disabled": item.hasLinkedPurchases })}
          >
            <Delete className="stroke-svg" />
            <span>{t("promotionalCode.actionDropdown.delete")}</span>
          </button>
        }
        hideTooltip={!item.hasLinkedPurchases}
        content={t("promotionalCode.actionDropdown.deleteHelperText")}
        contentClassName="delete-code-tooltip-content"
      />
    </div>
  );
};

export default ActionButton;
