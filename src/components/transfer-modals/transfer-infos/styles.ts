import styled from "styled-components";
import { FaRegCheckCircle, FaRegClock, FaRegTimesCircle } from "react-icons/fa";
import { Button } from "react-bootstrap";

export const Container = styled.div`
  padding: 16px 0 0;
  padding-bottom: 32px;
`;

export const PendingIcon = styled(FaRegClock)`
  font-size: 31px;
  color: #4f6c7c;
`;

export const SuccessIcon = styled(FaRegCheckCircle)`
  font-size: 31px;
`;
export const RefusedIcon = styled(FaRegTimesCircle)`
  font-size: 31px;
`;

export const StatusDescription = styled.p`
  margin: 0;
  font-weight: 400;
  color: #4f6c7c;
  font-size: 12px;
`;

export const TransferName = styled.p`
  margin: 23px 0 0;
  font-size: 15px;
  font-weight: 400;
  color: #8fa5b2;
  text-transform: uppercase;
`;

export const TransferValue = styled.p`
  margin: 5px 0 0;
  color: #4f6c7c;
  font-family: "Rubik", sans-serif;
  font-size: 45px;
  line-height: 44px;
`;

export const TransferCurrencyValue = styled.span`
  font-size: 20px;
`;

export const DownloadRecipe = styled(Button)`
  margin: 10px 0 0;
`;

export const EditTransferReceipt = styled(Button)`
  margin: 10px 0 0;
`;

export const TransferDivisor = styled.hr`
  margin: 21px 0 0;
  border-top: 2px dashed #bacad3;
`;

export const InfoTitle = styled.p`
  color: #4f6c7c;
  font-weight: 500;
  font-size: 15px;
  margin: 14px 0 0;
`;

export const InfoValue = styled.p`
  color: #8fa5b2;
  font-weight: 400;
  font-size: 12px;
  margin: 0;
`;
