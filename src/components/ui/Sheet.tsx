import type { ReactNode } from "react";
import { CloseIcon } from "../icons";
import { IconButton } from "./Button";
import Overlay from "./Overlay";

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  header: ReactNode;
  children: ReactNode;
  id?: string;
};

/** Full-height panel from the left. Used for the mobile navigation. */
export default function Sheet({
  open,
  onClose,
  labelledBy,
  header,
  children,
  id,
}: Props) {
  return (
    <Overlay
      open={open}
      onClose={onClose}
      labelledBy={labelledBy}
      side="left"
      id={id}
    >
      <div className="flex items-center justify-between border-b border-line py-3 pr-3 pl-6">
        {header}
        <IconButton label="Close menu" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain">
        {children}
      </div>
    </Overlay>
  );
}
