import { useEffect, useState } from "react"
import { ListBeneficiaries } from "./ListBeneficiaries"
import { useDispatch, useSelector } from "react-redux"
import { getAllBeneficiaries } from "../../storage/beneficiaryThunks"
import { setBeneficiaries } from "../../storage/beneficiarySlice"

export const ListBeneficiariesContainer = () => {

    const { beneficiaries, loading } = useSelector(state => state.beneficiary)

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(getAllBeneficiaries())
    }, [dispatch])

    useEffect(() => {
        return () => {
            dispatch(setBeneficiaries([])) // Clear beneficiaries on unmount
        }
     }, [])


    const handleCopy = (text) => {
        navigator.clipboard.writeText(text)
    }

    return (
        <ListBeneficiaries
            beneficiaries={beneficiaries}
            loading={loading}
            handleCopy={handleCopy}
        />
    )
}
