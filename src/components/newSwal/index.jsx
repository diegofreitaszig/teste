import React, { useMemo } from "react";
import PropTypes from "prop-types";
import AlertIcon from "../../assets/icons/alert-icon.svg?react";
import CloseIcon from "../../assets/icons/close.svg?react";
import "./styles.css";
import ButtonContained from "components/buttonContained";
import useHandleOutsideClick from "hooks/useHandleOutsideClick";

NewSwal.propTypes = {
  variant: PropTypes.oneOf(["destructive"]),
  title: PropTypes.string.isRequired,
  content: PropTypes.node.isRequired,
  concludedAction: PropTypes.func,
  cancelAction: PropTypes.func,
};

export function NewSwal({
  variant,
  title,
  content,
  concludedAction,
  cancelAction,
  closeAction,
  confirmButton,
  cancelButton,
}) {
  const configuration = useMemo(
    () => ({
      destructive: {
        icon: <AlertIcon stroke="#F53C5A" />,
      },
    }),
    []
  );

  const ref = useHandleOutsideClick(() => {
    closeAction();
  });

  return (
    <div id="new-swal-overlay">
      <div id="new-swal-container" ref={ref}>
        <div
          id="new-swal-header"
          className="d-flex flex-row justify-content-between w-100 mb-2"
        >
          <div className="d-flex flex-row align-items-center new-swal-title-container">
            {configuration[variant].icon}
            <h1 id="new-swal-title">{title}</h1>
          </div>

          <div className="d-flex flex-row">
            <ButtonContained
              onClick={closeAction}
              className="icon-transparent"
              id="new-swal-close-button"
              content={<CloseIcon />}
            />
          </div>
        </div>
        <hr className="mb-2" />

        <div id="new-swal-content">{content}</div>

        <div id="new-swal-actions">
          <div className="d-flex flex-column-reverse flex-md-row justify-content-end new-swal-actions-buttons">
            <ButtonContained
              id="new-swal-cancel-button"
              content={cancelButton}
              className="ghost-button"
              onClick={cancelAction}
            />
            {concludedAction && (
              <ButtonContained
                id="new-swal-confirm-button"
                content={confirmButton}
                className={variant}
                onClick={concludedAction}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
