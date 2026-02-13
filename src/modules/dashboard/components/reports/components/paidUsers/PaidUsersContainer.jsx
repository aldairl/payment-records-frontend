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
        { value: 1, label: 'Enero' },
        { value: 2, label: 'Febrero' },
        { value: 3, label: 'Marzo' },
        { value: 4, label: 'Abril' },
        { value: 5, label: 'Mayo' },
        { value: 6, label: 'Junio' },
        { value: 7, label: 'Julio' },
        { value: 8, label: 'Agosto' },
        { value: 9, label: 'Septiembre' },
        { value: 10, label: 'Octubre' },
        { value: 11, label: 'Noviembre' },
        { value: 12, label: 'Diciembre' },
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
