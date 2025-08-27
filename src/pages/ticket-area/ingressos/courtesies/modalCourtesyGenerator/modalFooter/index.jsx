import React from "react";
import PropTypes from 'prop-types';
import { SPACINGS } from "services/constants";
import styled from "styled-components";

ModalFooter.propTypes = {
    handleClick: PropTypes.func,
    buttonText: PropTypes.string.isRequired,
    isValid: PropTypes.bool,
    courtesiesLength: PropTypes.number,
};

export function ModalFooter({handleClick, buttonText, isValid, courtesiesLength}){
    return(
        <ModalFooterDiv courtesiesLength={courtesiesLength}>
            <SubmitButton 
                type="submit" 
                onClick={handleClick} 
                isValid={isValid} 
                disabled={!isValid}
            >
                {buttonText}
            </SubmitButton>
        </ModalFooterDiv>
    )
}

const ModalFooterDiv = styled.div`
    display: flex;
    padding: 1rem 1.5rem;
    justify-content: flex-end;
    align-items: flex-start;
    width: calc(100% + 2 * ${SPACINGS.space2});
    margin-left: calc(-1 * ${SPACINGS.space2}); 
    margin-right: calc(-1 * ${SPACINGS.space2}); 
    ${({ courtesiesLength }) => (courtesiesLength > 1 && "box-shadow: 0px 4px 16px 0px rgba(0, 0, 0, 0.08);")}
    position: sticky;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: white;
`;

const SubmitButton = styled.button`
    padding: 0.5rem 1rem;
    font-style: normal;
    font-weight: 700;
    color: white;
    border: 0;
    background-color: #1C70E9;
    align-self: flex-end;
    color: white;
    background-color: ${({ isValid }) => (isValid ? "#1C70E9" : "#D3D2D9")};
    border-radius: 8px;
    ${({ isValid }) =>
        isValid &&
        `  &:hover {
    background-color: #002d8c;
    }
    &:active {
    background-color: #00145f;
    }`}
`;