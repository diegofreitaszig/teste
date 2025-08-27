import { Routes, Route } from "react-router-dom";

import * as AuthPages from "pages/index";
import { LayoutAuth } from "components/aComponentes/LayoutAuth";

export const AuthRoutes = () => {
    return (
        <LayoutAuth>
            <Routes>
                <Route path="/sign-in" element={<AuthPages.Login />} />
                <Route path="/termos-de-uso" element={<AuthPages.LoginComplete />} />
                <Route path="/complete/login" element={<AuthPages.LoginComplete />} />
                <Route path="/404" element={<AuthPages.PageError />} />
            </Routes>
        </LayoutAuth>
    )
}