"use client";
import { useState } from "react";
import { addDays, addMonths, format, startOfDay } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

// Date button with a pop-up calendar. Today can be picked unless `after` is
// given, in which case the first available day is the one following it.
export default function DateField({ id, placeholder, value, onChange, after, disabled, className }) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          id={id}
          disabled={disabled}
          className={cn(
            "w-full justify-start text-left font-normal px-3 py-2 rounded",
            !value && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="mr-1 h-4 w-4" />
          {value ? format(value, "PPP") : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 z-[70]">
        <Calendar
          className="bg-gray-100"
          mode="single"
          selected={value}
          defaultMonth={value || (after ? addDays(after, 1) : undefined)}
          captionLayout="dropdown"
          // Without these the dropdown calendar stops at 31 December this year.
          startMonth={new Date()}
          endMonth={addMonths(new Date(), 18)}
          onSelect={(date) => {
            if (date) onChange(date);
            setOpen(false);
          }}
          autoFocus
          disabled={(date) => date < startOfDay(after ? addDays(after, 1) : new Date())}
        />
      </PopoverContent>
    </Popover>
  );
}
