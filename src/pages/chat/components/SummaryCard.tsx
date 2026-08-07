import { Box, Typography } from "@mui/material";

interface SummaryCardProps {
  text: string;
  accentColor?: string;
}

export function SummaryCard({ text, accentColor = "#E4572E" }: SummaryCardProps) {
  return (
    <Box sx={{ border: `1.5px dashed ${accentColor}`, borderRadius: 2, p: 2, bgcolor: "#FFF7F4" }}>
      <Typography variant="caption" sx={{    fontWeight: 700,    color: accentColor,    textTransform: "uppercase",    letterSpacing: 0.5,  }}>
        요약 결과
      </Typography>
      <Typography  variant="body2" sx={{whiteSpace:"pre-wrap" , mt:1}}>
        {text}
      </Typography>
    </Box>
  );
}
