import { useId, type ReactNode } from "react";
import { CloseIcon } from "../icons";
import { IconButton } from "./Button";
import Overlay from "./Overlay";

type Props = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  returnFocusTo?: () => HTMLElement | null;
};

/** Slides in from the right. Used for the bag. */
export default function Drawer({
  open,
  onClose,
  title,
  children,
  footer,
  returnFocusTo,
}: Props) {
  const titleId = useId();
  return (
    <Overlay
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      side="right"
      returnFocusTo={returnFocusTo}
    >
      <div className="flex items-center justify-between border-b border-line py-3 pr-3 pl-6">
        <h2 id={titleId} className="text-h3">
          {title}
        </h2>
        <IconButton label="Close" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6">
        {children}
      </div>
      {footer && (
        <div className="border-t border-line bg-white px-6 py-5">{footer}</div>
      )}
    </Overlay>
  );
}
