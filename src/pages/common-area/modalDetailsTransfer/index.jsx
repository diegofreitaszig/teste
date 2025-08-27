/* eslint-disable*/
import React from "react";
import moment from "moment-timezone";
import PropTypes from "prop-types";
import { IoIosCloseCircleOutline } from "react-icons/io";
import Modal from "react-modal";
import { breakPoints, COLORS, SPACINGS } from "services/constants.js";
import styled from "styled-components";
import "./styles.css";
import { useLanguageSettings } from "hooks/language-settings";

Modal.setAppElement("#root");
ModalDetailsTransfer.propTypes = {
  toggleFunction: PropTypes.shape({
    modalPublicIsOpen: PropTypes.bool,
    setModalPublicIsOpen: PropTypes.func,
  }),
  togglePublic: PropTypes.func,
  modalAprovedState: PropTypes.func,
  modalRefusedState: PropTypes.func,
  dataTransfer: PropTypes.func,
};

export default function ModalDetailsTransfer(props) {
  const { currencyFormatter } = useLanguageSettings();
  const { modalRefusedState, modalAprovedState, toggleFunction, dataTransfer } =
    props;

  const { modalPublicIsOpen: isOpen, setModalPublicIsOpen: setIsOpen } =
    toggleFunction;

  const user = JSON.parse(localStorage.getItem("user"));

  function toggleModal() {
    modalRefusedState(true);
    setIsOpen(false);
  }
  function toggleModalAproved() {
    modalAprovedState(true);
    setIsOpen(false);
  }

  function typeMethod(item) {
    switch (item) {
      case "TED":
        return (
          <>
            <DadosTransfer>
              Recebedor:
              <DadosRequest>{dataTransfer.name}</DadosRequest>
            </DadosTransfer>
            <DadosTransfer style={{ margimBottom: "15px" }}>
              Agência / Conta:
              <DadosRequest>
                {dataTransfer.agency} / CC {dataTransfer.account}
              </DadosRequest>
            </DadosTransfer>
            <DadosTransfer style={{ margimBottom: "15px" }}>
              Documento:
              <DadosRequest>{dataTransfer.document}</DadosRequest>
            </DadosTransfer>
            <DadosTransfer style={{ margimBottom: "15px" }}>
              Instituição:
              <DadosRequest>{dataTransfer.bank.name}</DadosRequest>
            </DadosTransfer>
          </>
        );
      case "PIX":
        return (
          <>
            <DadosTransfer>
              Recebedor:
              <DadosRequest>{dataTransfer.name}</DadosRequest>
            </DadosTransfer>
            <DadosTransfer style={{ margimBottom: "15px" }}>
              Chave PIX:
              <DadosRequest>{dataTransfer.document}</DadosRequest>
            </DadosTransfer>
          </>
        );
      default:
    }
    return undefined;
  }

  function transferStatus(item) {
    switch (item) {
      case "Solicitado":
        return (
          <>
            <DadosTransfer>
              Status:
              <DadosRequest>{dataTransfer.status}</DadosRequest>
            </DadosTransfer>
            <DadosTransfer>
              Última atualização:
              <DadosRequest>
                {moment(dataTransfer.created_at).format(
                  "DD/MM/YYYY - HH:mm:ss"
                )}
              </DadosRequest>
            </DadosTransfer>
            <DetailsBreak />
            {user.is_admin ? (
              <IconsContainer>
                <ButtonRefused
                  onClick={() => toggleModal()}
                  style={{ marginLeft: "20px" }}
                >
                  Recusar
                </ButtonRefused>
                <ButtonAprove
                  style={{ marginLeft: "40px" }}
                  onClick={() => toggleModalAproved()}
                >
                  Aprovar
                </ButtonAprove>
              </IconsContainer>
            ) : (
              ""
            )}
          </>
        );
      case "Pago":
        return (
          <>
            <DadosTransfer>
              Status:
              <DadosRequest>{dataTransfer.status}</DadosRequest>
            </DadosTransfer>
            <DadosTransfer>
              Comprovante da transferência:
              <DadosRequest>
                <BaixarComprovante
                  target="_blank"
                  href={`${dataTransfer.receipt_link}`}
                >
                  Baixar Comprovante
                </BaixarComprovante>
              </DadosRequest>
            </DadosTransfer>
            <DadosTransfer>
              Última atualização:
              <DadosRequest>
                {moment(dataTransfer.last_updated_status).format(
                  "DD/MM/YYYY - HH:mm:ss"
                )}
              </DadosRequest>
            </DadosTransfer>
          </>
        );
      case "Recusado":
        return (
          <>
            <DadosTransfer>
              Status:
              <DadosRequest>{dataTransfer.status}</DadosRequest>
            </DadosTransfer>
            <DadosTransfer>
              Motivo da recusa:
              <DadosRequest>{dataTransfer.refunse_reason}</DadosRequest>
            </DadosTransfer>
            <DadosTransfer>
              Última atualização:
              <DadosRequest>
                {moment(dataTransfer.last_updated_status).format(
                  "DD/MM/YYYY - HH:mm:ss"
                )}
              </DadosRequest>
            </DadosTransfer>
          </>
        );
      default:
    }
    return undefined;
  }

  return (
    <Modal
      className="styleModal"
      isOpen={isOpen}
      onRequestClose={() => setIsOpen(false)}
    >
      <ModalContainer>
        <HeaderContainer>
          <HeaderText>Detalhes da Transferência</HeaderText>
          <CloseButton onClick={() => setIsOpen(false)}>
            <CloseIcon size={32} />
          </CloseButton>
        </HeaderContainer>
        <InfoTextTransf>
          <LargeText style={{ paddingLeft: SPACINGS.space2 }}>
            Detalhes da Transferência
          </LargeText>
          <DetailsText style={{ paddingLeft: SPACINGS.space2 }}>
            {moment(dataTransfer.created_at).format("DD/MM/YYYY - HH:MM:ss")}
          </DetailsText>
          <DetailsBreak />
          <ValorText style={{ paddingLeft: SPACINGS.space2 }}>
            Valor solicitado
          </ValorText>
          <ValorMoney style={{ paddingLeft: SPACINGS.space2 }}>
            {currencyFormatter(dataTransfer.amount)}
          </ValorMoney>
          <DetailsBreak />
          {typeMethod(dataTransfer.method)}
          <DetailsBreak style={{ margimTop: "15px" }} />
          {transferStatus(dataTransfer.status)}
        </InfoTextTransf>
      </ModalContainer>
    </Modal>
  );
}

const IconsContainer = styled.div`
  flex-direction: row;
  justify-content: space-around;
`;

const InfoTextTransf = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 ${SPACINGS.space4} ${SPACINGS.space4} ${SPACINGS.space4};
`;

const LargeText = styled.span`
  text-align: center;
  font-weight: bold;
  font-family: rubik;
  font-size: 18px;
  margin-top: 15px;
`;

const DetailsText = styled.span`
  text-align: center;
  padding: ${SPACINGS.space2} 0 ${SPACINGS.space4} 0;
  font-family: rubik;
  font-size: 12px;
`;

const ValorText = styled.span`
  text-align: center;
  font-family: rubik;
  font-size: 15px;
`;

const ValorMoney = styled.span`
  text-align: center;
  font-weight: bold;
  font-family: rubik;
  font-size: 18px;
  margin-bottom: 15px;
`;

const DadosTransfer = styled.span`
  font-family: rubik;
  font-size: 14px;
  font-weight: bold;
  @media ${breakPoints.tablet} {
    margin-left: 55px;
  }
`;

const DadosRequest = styled.span`
  font-family: rubik;
  font-size: 12px;
  margin-left: 5px;
  font-weight: lighter;
`;

const DetailsBreak = styled.div`
  width: 450px;
  border: 1px solid #dcdcdc;
  margin-bottom: 20px;
  margin-top: 5px;
`;

const ButtonRefused = styled.button`
  display: inline-block;
  font-weight: 400;
  color: #fff;
  text-align: center;
  vertical-align: middle;
  -webkit-user-select: none;
  user-select: none;
  background-color: #e63757;
  border: 1px solid #e63757;
  padding: 0.375rem 0.75rem;
  font-size: 1rem;
  line-height: 1.5;
  border-radius: 0.375rem;
  width: 190px;
  @media ${breakPoints.tablet} {
    margin-left: 70px !important;
    width: 130px;
  }
`;

const ButtonAprove = styled.button`
  display: inline-block;
  font-weight: 400;
  color: #fff;
  text-align: center;
  vertical-align: middle;
  -webkit-user-select: none;
  user-select: none;
  background-color: #00d97e;
  border: 1px solid #00d97e;
  padding: 0.375rem 0.75rem;
  font-size: 1rem;
  line-height: 1.5;
  border-radius: 0.375rem;
  width: 190px;
  @media ${breakPoints.tablet} {
    width: 130px;
  }
`;

const BaixarComprovante = styled.a`
  color: #4169e1;
`;

const ModalContainer = styled.div`
  padding: 0 ${SPACINGS.space2} 0 ${SPACINGS.space2};
  display: flex;
  position: relative;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  overflow: visible;
`;

const CloseButton = styled.button`
  background-color: transparent;
  border: none;
`;

const HeaderContainer = styled.div`
  padding: ${SPACINGS.space3} ${SPACINGS.space3} 0 ${SPACINGS.space3};
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  height: 45px;
  text-align-last: end !important;
`;

const CloseIcon = styled(IoIosCloseCircleOutline)`
  color: ${COLORS.gray};
  font-size: 34px;
`;

const HeaderText = styled.span`
  color: ${COLORS.dark};
  text-align: left;
  font-size: 15px;
  display: flex;
  line-height: 45px;
  align-items: center;
`;
