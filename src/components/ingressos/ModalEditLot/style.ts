import styled, { css } from "styled-components";
import { IoIosCloseCircleOutline, IoMdArrowBack } from "react-icons/io";
import Select from "react-select";
import Modal from "react-modal";

import { COLORS, SPACINGS } from "services/constants";
import { breakPoints } from "services/breakPoints";


export const SubmitButtonContainer = styled.div`
  padding-bottom: ${SPACINGS.space4};
`;

export const ValueInputContainer = styled.div`
  border: 1px solid ${COLORS.gray};
  height: 34px;
`;

export const RowContainer = styled.div`
  display: flex;
  flex-direction: row;
`;
export const SwitchContainer = styled.div`
  display: flex;
  align-items: center;
  height: 38px;
  width: 100%;
`;
export const InputContainer = styled.div`
  padding: 0 ${SPACINGS.space0} 0 ${SPACINGS.space0};
  @media ${breakPoints.tablet} {
    padding: 0 ${SPACINGS.space4} 0 ${SPACINGS.space4};
  }
`;
export const HeaderContainer = styled.div`
  padding: ${SPACINGS.space4};
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 65px;
  border-bottom: 2px ${COLORS.gray} solid;
`;

export const InfoLoteContainer = styled.div`
  display: grid;
  column-gap: 15px;
  padding-top: ${SPACINGS.space3};
  height: 300px;
  row-gap: 5px;
  grid-template-columns: auto auto;
  grid-template-rows: auto auto auto auto auto auto auto auto auto;
  grid-template-areas:
    "loteInfoText loteInfoText"
    "nomeInput nomeInput"
    "dateInput dateInput"
    "editText editText"
    "qtyInput priceInput"
    "minBuy  maxBuy"
    "selectPonto selectPonto"
    "switchCPF maxCPF"
    "description description"
    "submitButton submitButton"
    "erroText erroText";

  @media ${breakPoints.tablet} {
    row-gap: 15px;
    grid-template-columns: auto auto auto auto;
    grid-template-rows: auto auto auto auto auto auto auto;
    grid-template-areas:
      "loteInfoText  loteInfoText loteInfoText loteInfoText"
      "nomeInput nomeInput dateInput dateInput"
      "editText editText editText editText"
      "qtyInput priceInput minBuy  maxBuy"
      "selectPonto selectPonto switchCPF maxCPF"
      "description description description description"
      "erroText erroText submitButton submitButton";
  }
`;

export const ModalContainer = styled.div`
  padding: 0 ${SPACINGS.space2} 0 ${SPACINGS.space2};
  display: flex;
  justify-content: flex-start;
  flex-direction: column;
  width: 100%;
  overflow: visible;
`;

export const PontoSelectContainer = styled(Select)`
  border-radius: 5px;
  width: 100%;
`;

// /////////////////////////////////// TEXTs //////////////////////////////

export const ArrowTextContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const SubmitButtonText = styled.span`
  color: ${COLORS.white};
  font-size: 18px;
  height: 38px;
  white-space: nowrap;
`;
export const DescriptionInputText = styled.span`
  font-size: 12px;
  color: ${COLORS.darkGray};
  padding-right: ${SPACINGS.space0};
  white-space: nowrap;
`;
export const HeaderText = styled.span`
  padding-left: ${SPACINGS.space2};
  color: ${COLORS.darkGray};
  text-align: center;
  font-size: 12px;
  white-space: nowrap;
`;
export const ErroText = styled.span`
  padding-left: 10px;
  color: red;
  height: 38px;
`;
export const LimitText = styled.span`
  padding-left: ${SPACINGS.space2};
  font-size: 14px;
  color: ${COLORS.darkGray};
`;
// /////////////////////////////////// INPUTs /////////////////////////////

export const CustomInput = styled.input`
  border: 1px solid ${COLORS.gray};
  border-radius: 5px;
  width: 100%;
  height: 38px;
`;
export const EditarIngressoInput = styled.input`
  border: 1px solid ${COLORS.gray};
  border-radius: 5px;
  width: 120px;
  height: 34px;
  background: none;
  /* &:-webkit-autofill,
	&:-webkit-autofill:hover,
	&:-webkit-autofill:focus,
	&:-webkit-autofill:active {
		-webkit-transition: 'color 9999s ease-out, background-color 9999s ease-out';
		-webkit-transition-delay: 9999s;
	} */
  @media ${breakPoints.mobile} {
    width: 100%;
  }
`;
// /////////////////////////////////// BUTTONs ////////////////////////////

export const CloseButton = styled.button`
  background-color: transparent;
  border: none;
`;

interface SubmitButtonProps {
  disabled?: boolean

}

export const SubmitButton = styled.button<SubmitButtonProps> `
  border: none;
  background-color: ${COLORS.middleBlue};
  border-radius: 10px;
  height: 38px;
  width: 100%;
  &:hover {
    background-color: ${COLORS.darkBlue};
  }

  ${({ disabled }) => disabled && css`
    cursor: not-allowed;
  `}
`;
// /////////////////////////////////// ICONs //////////////////////////////

export const BackArrowIcon = styled(IoMdArrowBack)`
  color: ${COLORS.gray};
  cursor: pointer;
  font-size: 15px;
`;
export const CloseIcon = styled(IoIosCloseCircleOutline)`
  color: ${COLORS.gray};
  font-size: 15px;
`;
export const ModalComponent = styled(Modal)`
  width: 100%;
  @media ${breakPoints.sideBarClosed} {
    width: 55%;
  }
`;
