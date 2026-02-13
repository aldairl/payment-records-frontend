import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getPaidUsers } from '../../store/thunks'
import { PaidUsers } from './PaidUsers'

export const PaidUsersContainer = () => {
    const dispatch = useDispatch()
    const { paidUsers, loading, error } = useSelector(state => state.report)

    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().getMonth() + 1 // 1-12

    const [year, setYear] = useState(currentYear)
    const [month, setMonth] = useState(currentMonth)

    const years = Array.from({ length: 5 }, (_, i) => currentYear - i)
    const months = [
        { value: 'Enero', label: 'Enero' },
        { value: 'Febrero', label: 'Febrero' },
        { value: 'Marzo', label: 'Marzo' },
        { value: 'Abril', label: 'Abril' },
        { value: 'Mayo', label: 'Mayo' },
        { value: 'Junio', label: 'Junio' },
        { value: 'Julio', label: 'Julio' },
        { value: 'Agosto', label: 'Agosto' },
        { value: 'Septiembre', label: 'Septiembre' },
        { value: 'Octubre', label: 'Octubre' },
        { value: 'Noviembre', label: 'Noviembre' },
        { value: 'Diciembre', label: 'Diciembre' },
    ]

    const handleYearChange = (event) => {
        setYear(event.target.value)
    }

    const handleMonthChange = (event) => {
        setMonth(event.target.value)
    }

    const handleSearch = () => {
        dispatch(getPaidUsers(year, month))
    }

    return (
        <PaidUsers
            year={year}
            month={month}
            years={years}
            months={months}
            paidUsers={paidUsers}
            loading={loading}
            error={error}
            handleYearChange={handleYearChange}
            handleMonthChange={handleMonthChange}
            handleSearch={handleSearch}
        />
    )
}
