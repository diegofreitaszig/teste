import React from "react";
import { CardsContainer, ContentContainer } from "./styles";
import Table from "../table";
import CustomCarousel from "components/custom-carousel";
import { BorderoCard } from "components/bordero-card";
import { useScreenWidth } from "customerHooks/useScreenWidth";
import AlertBanner from "components/v2/AlertBanner";

interface ContainerContentProps {
  borderoCardData: any[];
  tableData: any;
  containerClassName?: string;
  cardClassName?: string;
  isTransferPage?: boolean;
  tableOptions?: any;
  warningMessage?: React.ReactNode;
}

export const ContainerContent: React.FC<ContainerContentProps> = ({
  borderoCardData,
  tableData,
  containerClassName,
  cardClassName,
  isTransferPage,
  tableOptions,
  warningMessage,
}) => {
  const isMobile = useScreenWidth();
  return (
    <ContentContainer className={containerClassName}>
      {warningMessage && (
        <div className="alert-banner-container">
          <AlertBanner type="warning">{warningMessage}</AlertBanner>
        </div>
      )}
      <CardsContainer>
        {isMobile ? (
          <CustomCarousel elements={borderoCardData}>
            {borderoCardData.map((card, cardIndex) => (
              <BorderoCard
                key={card.id || cardIndex}
                amount={card.amount}
                description={card.description}
                tooltip={card.tooltip}
                className={cardClassName}
                isTransferPage={isTransferPage}
              />
            ))}
          </CustomCarousel>
        ) : (
          borderoCardData?.map((sale) => (
            <BorderoCard
              key={sale.id}
              amount={sale.amount}
              description={sale.description}
              tooltip={sale.tooltip}
              className={cardClassName}
              isTransferPage={isTransferPage}
            />
          ))
        )}
      </CardsContainer>
      {tableData?.tables.map((row, index) => (
        <Table
          key={index}
          columns={row.columns}
          title={row.title}
          rows={row.rows}
          total={row.total}
          headerUpperCase
          footerBackground={tableOptions?.footerBackground}
        />
      ))}
    </ContentContainer>
  );
};
