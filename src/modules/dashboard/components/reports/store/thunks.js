import { VITE_API_URL } from "../../../../../config/variables"
import { fetchData } from "../../../../../utils/fetch-request"
import { setError, setLoading, setPaidUsers } from "./reportSlice"

export const getPaidUsers = (year, month) => {
    return async (dispatch) => {
        dispatch(setLoading(true))

        const url = new URL(`${VITE_API_URL}/reports/paid-users`)
        url.searchParams.append('year', year)
        url.searchParams.append('month', month)

        try {
            const { body, success } = await fetchData(url)

            if (!success) {
                return dispatch(setError(body.error || 'Error al obtener los usuarios pagos'))
            }

            dispatch(setPaidUsers(body))
        } catch (error) {
            dispatch(setError(error.message || String(error)))
        } finally {
            dispatch(setLoading(false))
        }
    }
}
