import PropTypes from 'prop-types'
import {
    Box,
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    CircularProgress
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

export const PaidUsers = ({
    year,
    month,
    years,
    months,
    paidUsers,
    loading,
    error,
    handleYearChange,
    handleMonthChange,
    handleSearch
}) => {
    return (
        <Box p={3}>
            <Typography variant="h4" mb={3}>Reporte de Usuarios Pagos</Typography>

            <Box
                display="flex"
                flexDirection={{ xs: 'column', sm: 'row' }}
                gap={2}
                mb={4}
                alignItems={{ xs: 'stretch', sm: 'center' }}
            >
                <FormControl sx={{ minWidth: { xs: '100%', sm: 120 } }}>
                    <InputLabel id="year-label">Año</InputLabel>
                    <Select
                        labelId="year-label"
                        value={year}
                        label="Año"
                        onChange={handleYearChange}
                        size="small"
                    >
                        {years.map(y => (
                            <MenuItem key={y} value={y}>{y}</MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl sx={{ minWidth: { xs: '100%', sm: 150 } }}>
                    <InputLabel id="month-label">Mes</InputLabel>
                    <Select
                        labelId="month-label"
                        value={month}
                        label="Mes"
                        onChange={handleMonthChange}
                        size="small"
                    >
                        {months.map(m => (
                            <MenuItem key={m.value} value={m.value}>{m.label}</MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Button
                    variant="contained"
                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SearchIcon />}
                    onClick={handleSearch}
                    disabled={loading}
                    fullWidth={{ xs: true, sm: false }}
                >
                    Consultar
                </Button>
            </Box>

            {error && (
                <Typography color="error" mb={2}>{error}</Typography>
            )}

            {loading || paidUsers.length > 0 && (
                <TableContainer component={Paper} sx={{ width: '100%', overflowX: 'auto' }}>
                    <Table sx={{ minWidth: { xs: 500, sm: 650 } }} aria-label="paid users table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Nombre</TableCell>
                                <TableCell>Identificación</TableCell>
                                <TableCell>Celular</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paidUsers.length > 0 ? (
                                paidUsers.map((user) => (
                                    <TableRow key={user._id}>
                                        <TableCell>{user.name} {user.lastname}</TableCell>
                                        <TableCell>{user.identification}</TableCell>
                                        <TableCell>{user.cellphone}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">
                                        {loading ? 'Cargando...' : 'No se encontraron resultados'}
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    )
}

PaidUsers.propTypes = {
    year: PropTypes.number.isRequired,
    month: PropTypes.number.isRequired,
    years: PropTypes.array.isRequired,
    months: PropTypes.array.isRequired,
    paidUsers: PropTypes.array.isRequired,
    loading: PropTypes.bool.isRequired,
    error: PropTypes.string,
    handleYearChange: PropTypes.func.isRequired,
    handleMonthChange: PropTypes.func.isRequired,
    handleSearch: PropTypes.func.isRequired,
}
