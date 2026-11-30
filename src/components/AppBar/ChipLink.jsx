import Chip from '@mui/material/Chip';

export default function ChipLink({ label, id, onClick, isActive }) {
    if (isActive) {
        return (
            <Chip
                variant="outlined"
                className="chip-link active"
                label={label}
                onClick={() => onClick(id)}
                sx={{
                    color: 'var(--yellow)',
                    border: '0.5px solid transparent',
                    borderRadius: '999px',
                    boxShadow: '0px 0px 40px -3px #f0cb0d90',
                    background: `
                    linear-gradient(var(--light), var(--light)) padding-box,
                    var(--golden-gradient) border-box
                    `,
                }}
            />
        );
    } else {
  return (
    <Chip
        variant="outlined"
        className="chip-link"
        label={label}
        onClick={() => onClick(id)}
        sx={{
            color: 'var(--muted)',
            border: '0.5px solid transparent',
            borderRadius: '999px',
            background: `
            linear-gradient( #2b2204, #2b2204) padding-box,
            var(--light-gradient) border-box
            `,
        }}
        />
    );
    }
}