"use client";

import * as React from "react";
import { format } from "date-fns";
import { id as idLocale } from "react-day-picker/locale";
import { CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

interface DatePickerProps {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    id?: string;
    "aria-invalid"?: boolean;
    className?: string;
}

function DatePicker({
    value,
    onChange,
    placeholder = "Pilih tanggal",
    disabled = false,
    id,
    "aria-invalid": ariaInvalid,
    className,
}: DatePickerProps) {
    const date = value ? new Date(value) : undefined;
    const [month, setMonth] = React.useState<Date | undefined>(date);

    React.useEffect(() => {
        setMonth(date);
    }, [value]);

    function handleSelect(selectedDate: Date | undefined) {
        if (!selectedDate) {
            onChange?.("");
            return;
        }

        const formatted = format(selectedDate, "yyyy-MM-dd");
        onChange?.(formatted);
    }

    return (
        <Popover>
            <PopoverTrigger
                render={
                    <Button
                        id={id}
                        variant="outline"
                        disabled={disabled}
                        aria-invalid={ariaInvalid}
                        className={cn(
                            "w-full justify-start text-left font-normal data-[empty=true]:text-muted-foreground",
                            className
                        )}
                    />
                }
            >
                <CalendarIcon />
                {date ? (
                    format(date, "d MMMM yyyy", { locale: idLocale })
                ) : (
                    <span>{placeholder}</span>
                )}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    month={month}
                    onMonthChange={setMonth}
                    selected={date}
                    onSelect={handleSelect}
                    locale={idLocale}
                />
            </PopoverContent>
        </Popover>
    );
}

export { DatePicker };
