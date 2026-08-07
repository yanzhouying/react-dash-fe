import { Box } from "@mui/material";

export function TypingIndicator() {
  return (

    
    <Box  sx={{    display: "flex",    gap: 0.5,    py: 0.5,  }}>
      {[0, 1, 2].map((i) => (
        <Box
          key={i}
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            bgcolor: "#9CA3AF",
            animation: "blink 1.2s infinite ease-in-out",
            animationDelay: `${i * 0.2}s`,
            "@keyframes blink": { "0%, 80%, 100%": { opacity: 0.3 }, "40%": { opacity: 1 } },
          }}
        />
      ))}
    </Box>

  );
}
