import { AuthRoutes } from "./authroutes"

export const Routes = () => {
    //const { auth } = authControl()

    return (
        <>
            <AuthRoutes />
            {/* {auth ? <AppRoutes /> : <AuthRoutes />} */}
        </>
    )
}