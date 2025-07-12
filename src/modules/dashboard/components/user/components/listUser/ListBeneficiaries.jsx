import { Avatar, Box, Card, CardContent, CardHeader, Divider, IconButton, Tooltip, Typography, useMediaQuery } from "@mui/material"
import { Loading } from "../../../../../../components/Loading"
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { getAvatarColor } from "../../../../../../utils/getAvatarColors"

export const ListBeneficiaries = ({ beneficiaries, loading, handleCopy }) => {
    const isNonMobile = useMediaQuery("(min-width:600px)")
    return (
        <Box
            display='grid'
            gridTemplateColumns='repeat( 3, minmax(0, 1fr))'
            gap='30px'
            sx={{
                "& > div": { gridColumn: isNonMobile ? undefined : "span 8" },
                padding: 2
            }}
        >
            {loading && <Loading color='primary' />}
            {
                beneficiaries.length > 0 &&
                <>
                    <Divider sx={{ gridColumn: "span 3" }} >Beneficiarios</Divider>

                    {beneficiaries.map((beneficiary, index) => (
                        <Card
                            key={index}
                            sx={{
                                maxWidth: 345,
                                cursor: 'pointer'
                            }}
                        >
                            <CardHeader
                                avatar={
                                    <Avatar
                                        aria-label="recipe"
                                        sx={{ bgcolor: getAvatarColor(beneficiary.name[0]) }}
                                    >
                                        {beneficiary.name[0]}
                                    </Avatar>
                                }
                                title={`${beneficiary.name} ${beneficiary.lastname ?? ''}`}
                                subheader={beneficiary.identification}
                                action={
                                    <Tooltip title="Copiar identificación">
                                        <IconButton onClick={() => handleCopy(beneficiary.identification)}>
                                            <ContentCopyIcon />
                                        </IconButton>
                                    </Tooltip>
                                }

                            />
                            <CardContent >
                                <Typography color='success' >
                                    {beneficiary.temple}
                                </Typography>
                                <Typography color='info'>
                                    Celular: {beneficiary.cellphone}
                                </Typography>

                            </CardContent>
                        </Card>
                    ))}
                </>

            }
        </Box>
    )
}
