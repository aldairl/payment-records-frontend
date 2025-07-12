import { red, blue, green, orange, purple, pink, teal, indigo } from '@mui/material/colors';

export function getAvatarColor(letter) {
    const colors = [red[500], blue[500], green[500], orange[500], purple[500], pink[500], teal[500], indigo[500]];
    const index = letter.toUpperCase().charCodeAt(0) % colors.length;
    return colors[index];
}