import { BiTrashAlt } from "react-icons/bi";
import { BsPencil } from "react-icons/bs";
import { IoIosAddCircleOutline } from "react-icons/io";
import styled from "styled-components";

import { breakPoints } from "services/breakPoints";
import { COLORS, SPACINGS } from "services/constants";

export const InfoTextBarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  background-color: ${COLORS.gray};
`;
export const ScrollBarContainer = styled.div`
  display: flex;
  overflow: overlay;
  overflow-y: hidden;
`;

export const InfoBarAndLoteContainer = styled.div`
  min-width: 700px;
  width: 100%;
`;

export const SectorContainer = styled.div`
  height: auto;
  background-color: ${COLORS.white};
  border-radius: 5px;
  overflow: hidden;
`;

export const EditNameContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const NewLoteButtonContainer = styled.div`
  display: flex;
  justify-content: center;
`;

export const PaddingLoteContainer = styled.div`
  padding: ${SPACINGS.space2} ${SPACINGS.space2} 0 ${SPACINGS.space2};
  background-color: ${COLORS.white};
`;

export const SectorNamePaddingContainer = styled.div`
  padding: 0 ${SPACINGS.space2} 0 0;
`;

export const SectorHeaderContainer = styled.div`
  padding: ${SPACINGS.space2};
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  @media ${breakPoints.mobileL} {
    flex-direction: row;
  }
`;

// /////////////////////////////////// TEXTs /////////////////////////

export const LotesText = styled.p`
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 12px;
  min-height: 32px;
  padding-left: 55px;
  color: ${COLORS.white};
  font-weight: 400;
`;
export const ValorText = styled.p`
  margin: 0;
  display: flex;
  text-align: center;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: ${COLORS.white};
  font-weight: 400;
`;

export const ValorText2 = styled.p`
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 12px;
  min-height: 32px;
  color: ${COLORS.white};
  font-weight: 400;
  width: 100%;
`;
export const VendidosText = styled.p`
  margin: 0;
  display: flex;
  align-items: center;
  text-align: center;
  justify-content: center;
  font-size: 12px;
  color: ${COLORS.white};
  padding-left: 12px;
  font-weight: 400;
`;
export const DisponibilidadeText = styled.p`
  margin: 0;
  display: flex;
  text-align: center;
  align-items: center;
  font-size: 12px;
  color: ${COLORS.white};
  padding: 0;
  font-weight: 400;
  @media (min-width: 1150px) {
    align-items: center;
    width: 100%;
    display: flex;
    justify-content: center;
    padding-left: 41px;
  }
`;

export const AcoesText = styled.p`
  margin: 0;
  display: flex;
  text-align: center;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: ${COLORS.white};
  padding-right: 14px;
  font-weight: 400;
`;

export const NewLoteText = styled.p`
  margin: 0;
  display: flex;
  align-items: center;
  padding-top: 1px;
  text-align: center;
  justify-content: center;
  font-size: 15px;
  color: inherit;
  padding: 1px ${SPACINGS.space2} 0 0;
`;

export const SectorNameText = styled.span`
  display: list-item;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  font-size: 18px;
  color: ${COLORS.darkBlue};
  padding: 1px ${SPACINGS.space0} 0 ${SPACINGS.space0};
`;

// /////////////////////////////////// ICONs /////////////////////////

export const EditIcon = styled(BsPencil)`
  color: inherit;
  font-size: 14px;
`;

export const AddButon = styled(IoIosAddCircleOutline)`
  font-size: 20px;
`;

export const TrashIcon = styled(BiTrashAlt)`
  color: danger;
  font-size: 14px;
`;

// /////////////////////////////////// BUTTONs /////////////////////////

export const IconCircle = styled.button`
  background-color: transparent;
  border: 1px ${COLORS.darkBlue} solid;
  display: flex;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  text-align: center;
  justify-content: center;
  align-items: center;
  color: ${COLORS.darkBlue};
  &:hover {
    background-color: ${COLORS.blue};
    border: 1px ${COLORS.blue} solid;
    color: ${COLORS.white};
  }
`;

export const IconCircleDanger = styled.button`
  background-color: transparent;
  border: 1px ${COLORS.danger} solid;
  display: flex;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  text-align: center;
  justify-content: center;
  align-items: center;
  margin-left: 0.4rem;
  color: ${COLORS.danger};
  &:hover {
    background-color: ${COLORS.danger};
    border: 1px ${COLORS.danger} solid;
    color: ${COLORS.white};
  }
`;

export const NewLoteButton = styled.button`
  font-size: 15px;
  font-weight: bold;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 ${SPACINGS.space2} 0 ${SPACINGS.space2};
  width: 250px;
  height: 41px;
  border-radius: 5px;
  border: 1px solid ${COLORS.darkBlue};
  color: ${COLORS.darkBlue};
  background-color: transparent;
  transition: all 350ms ease-in-out;
  &:hover {
    border: 1px solid ${COLORS.blue};
    background-color: ${COLORS.blue};
    color: ${COLORS.white};
  }
  &:active {
    border: 1px solid ${COLORS.darkBlue};
    background-color: ${COLORS.darkBlue};
    color: ${COLORS.white};
  }
  @media ${breakPoints.mobileL} {
    flex-direction: row;
    width: 240px;
  }
`;
