import { ReactNode } from "react";
import { Container, Content, LeftSide } from "./style";

export const LayoutAuth = ({ children }: { children: ReactNode }) => {
    return (
        <Container>
            <LeftSide />
            <Content>
                {children}
            </Content>
        </Container>
    )
}