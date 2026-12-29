import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "./button";
export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;
export const SheetTitle = Dialog.Title;
export function SheetContent({
  children,
  side = "right",
}: React.PropsWithChildren<{ side?: "left" | "right" }>) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-[#101828]/45" />
      <Dialog.Content
        aria-describedby={undefined}
        className={`fixed inset-y-0 z-50 overflow-y-auto overscroll-contain bg-white p-5 sm:p-7 ${side === "left" ? "left-0 w-[90vw] max-w-lg rounded-r-lg" : "right-0 w-full max-w-[480px]"}`}
      >
        {children}
        <Dialog.Close asChild>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Close"
            className="absolute right-4 top-4"
          >
            <X />
          </Button>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
