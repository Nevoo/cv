"use client";

import * as React from "react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Button } from "./ui/button";
import type { ResumeLabels } from "@/data/types";
import { DialogTitle } from "./ui/dialog";
import { CommandIcon } from "lucide-react";

interface Props {
  pdf?: { url: string; title: string };
  labels?: ResumeLabels["commands"];
  links: { url: string; title: string }[];
}

const english = {
  menu: "Command menu",
  search: "Search commands and links…",
  empty: "No results found.",
  actions: "Actions",
  print: "Print web page",
};

export const CommandMenu = ({ labels = english, links, pdf }: Props) => {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <>
      <p className="fixed bottom-0 left-0 right-0 hidden border-t border-t-muted bg-white p-1 text-center text-sm text-muted-foreground xl:block print:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hover:underline"
        >
          {labels.menu}{" "}
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
            <span className="text-xs">⌘</span>J
          </kbd>
        </button>
      </p>
      <Button
        onClick={() => setOpen((open) => !open)}
        aria-label={labels.menu}
        variant="outline"
        size="icon"
        className="fixed bottom-4 right-4 flex rounded-full shadow-2xl xl:hidden print:hidden"
      >
        <CommandIcon className="my-6 size-6" />
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <DialogTitle className="sr-only">{labels.menu}</DialogTitle>
        <CommandInput placeholder={labels.search} aria-label={labels.search} />
        <CommandList>
          <CommandEmpty>{labels.empty}</CommandEmpty>
          <CommandGroup heading={labels.actions}>
            {pdf && (
              <CommandItem
                onSelect={() => {
                  setOpen(false);
                  const link = document.createElement("a");
                  link.href = pdf.url;
                  link.download = "";
                  link.click();
                }}
              >
                {pdf.title}
              </CommandItem>
            )}
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.print();
              }}
            >
              {labels.print}
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Links">
            {links.map(({ url, title }) => (
              <CommandItem
                key={url}
                onSelect={() => {
                  setOpen(false);
                  window.open(url, "_blank");
                }}
              >
                <span>{title}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
        </CommandList>
      </CommandDialog>
    </>
  );
};
