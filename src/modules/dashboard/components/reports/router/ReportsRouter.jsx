import { Navigate, Route, Routes } from "react-router-dom"
import { PaidUsersContainer } from "../components/paidUsers/PaidUsersContainer"

export const ReportsRouter = () => {
    return (
        <Routes>
            <Route path="paid-users" element={<PaidUsersContainer />} />
            <Route path="*" element={<Navigate to="paid-users" replace />} />
        </Routes>
    )
}
