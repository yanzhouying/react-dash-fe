import { Chip } from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";

interface FileChipProps {
  name: string;
  onDelete?: () => void;
}

export function FileChip({ name, onDelete }: FileChipProps) {
  return (
    <Chip size="small" icon={<InsertDriveFileIcon />} label={name} onDelete={onDelete} sx={{ bgcolor: "#F3F4F6" }} />
  );
}
