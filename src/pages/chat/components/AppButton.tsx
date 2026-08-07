import { Button, type ButtonProps } from "@mui/material";

// chat 기능 안에서만 쓰는 버튼 스타일 통일용 얇은 래퍼
export function AppButton(props: ButtonProps) {
  return <Button disableElevation {...props} />;
}
