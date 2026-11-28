import { useCallback, useMemo, useState } from 'react';
import { usePickerBehavior } from '../../hooks/usePickerBehavior';
import './Picker.css';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];

function formatDisplayDate(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${day}/${month}/${date.getFullYear()}`;
}

function toDayKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function startOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

function buildCalendarDays(year, month) {
    const firstDayOfMonth = new Date(year, month, 1);
    const startOffset = firstDayOfMonth.getDay();
    const gridStart = new Date(year, month, 1 - startOffset);

    return Array.from({ length: 42 }, (_, index) => {
        const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
        return {
            date: cellDate,
            key: toDayKey(cellDate),
            dayNumber: cellDate.getDate(),
            inCurrentMonth: cellDate.getMonth() === month && cellDate.getFullYear() === year,
        };
    });
}

/**
 * Custom dark-and-gold calendar date picker styled to match BARBERO forms.
 */
export function BarberoDatePicker({ id, name, ariaLabel, placeholder = 'dd/mm/yyyy', required = false, onOpenChange }) {
    const today = startOfDay(new Date());
    const todayKey = toDayKey(today);
    const minMonth = startOfMonth(today);

    const [selectedDate, setSelectedDate] = useState(null);
    const [viewDate, setViewDate] = useState(() => minMonth);

    const handleReset = useCallback(() => setSelectedDate(null), []);
    const { containerRef, inputRef, dialogId, open, setPickerOpen } = usePickerBehavior({
        onOpenChange,
        onReset: handleReset,
    });

    const selectedKey = selectedDate ? toDayKey(selectedDate) : '';
    const displayValue = selectedDate ? formatDisplayDate(selectedDate) : '';
    const canGoPrev = startOfMonth(viewDate) > minMonth;
    const days = useMemo(
        () => buildCalendarDays(viewDate.getFullYear(), viewDate.getMonth()),
        [viewDate]
    );

    const openPicker = () => {
        const currentToday = startOfDay(new Date());
        const anchor = selectedDate && startOfDay(selectedDate) >= currentToday ? selectedDate : currentToday;
        setViewDate(startOfMonth(anchor));
        setPickerOpen(true);
    };

    const togglePicker = () => {
        if (open) setPickerOpen(false);
        else openPicker();
    };

    const selectDay = (date) => {
        if (toDayKey(date) < toDayKey(new Date())) return;
        setSelectedDate(date);
        inputRef.current?.classList.remove('barbero-error-input');
        setPickerOpen(false);
    };

    const shiftMonth = (delta) => {
        setViewDate((prev) => {
            const next = new Date(prev.getFullYear(), prev.getMonth() + delta, 1);
            const currentMinMonth = startOfMonth(new Date());
            return next < currentMinMonth ? currentMinMonth : next;
        });
    };

    const clearSelection = () => {
        setSelectedDate(null);
        setPickerOpen(false);
    };

    const selectToday = () => {
        const currentToday = startOfDay(new Date());
        setViewDate(startOfMonth(currentToday));
        selectDay(currentToday);
    };

    return (
        <div
            ref={containerRef}
            className={open ? 'barbero-picker barbero-datepicker barbero-picker--open barbero-datepicker--open' : 'barbero-picker barbero-datepicker'}
        >
            <div className="barbero-picker-control">
                <input
                    ref={inputRef}
                    type="text"
                    readOnly
                    name={name}
                    id={id}
                    aria-label={ariaLabel}
                    aria-expanded={open}
                    aria-controls={open ? dialogId : undefined}
                    className="form-control barbero-picker-input barbero-datepicker-input"
                    placeholder={placeholder}
                    value={displayValue}
                    required={required}
                    onClick={togglePicker}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
                            event.preventDefault();
                            openPicker();
                        }
                    }}
                />
                <button
                    type="button"
                    className="barbero-picker-toggle barbero-datepicker-toggle"
                    aria-label="Open calendar"
                    aria-expanded={open}
                    aria-controls={open ? dialogId : undefined}
                    onClick={togglePicker}
                >
                    <i className="icofont-ui-calendar" aria-hidden="true" />
                </button>
            </div>

            {open && (
                <div
                    id={dialogId}
                    className="barbero-picker-popover barbero-datepicker-popover"
                    role="dialog"
                    aria-label="Choose appointment date"
                >
                    <div className="barbero-picker-header">
                        <div className="barbero-picker-title">
                            {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
                        </div>
                        <div className="barbero-datepicker-nav-group">
                            <button
                                type="button"
                                className="barbero-datepicker-nav"
                                aria-label="Previous month"
                                disabled={!canGoPrev}
                                onClick={() => shiftMonth(-1)}
                            >
                                <i className="fa-solid fa-chevron-left" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                className="barbero-datepicker-nav"
                                aria-label="Next month"
                                onClick={() => shiftMonth(1)}
                            >
                                <i className="fa-solid fa-chevron-right" aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    <div className="barbero-datepicker-weekdays" aria-hidden="true">
                        {WEEKDAYS.map((day) => (
                            <div key={day} className="barbero-datepicker-weekday">
                                {day}
                            </div>
                        ))}
                    </div>

                    <div className="barbero-datepicker-grid" role="grid">
                        {days.map(({ date, key, dayNumber, inCurrentMonth }) => {
                            const isDisabled = key < todayKey;
                            const classes = ['barbero-datepicker-day'];
                            if (!inCurrentMonth) classes.push('barbero-datepicker-day--muted');
                            if (isDisabled) classes.push('barbero-datepicker-day--disabled');
                            if (key === todayKey) classes.push('barbero-datepicker-day--today');
                            if (key === selectedKey) classes.push('barbero-datepicker-day--selected');

                            return (
                                <button
                                    key={key}
                                    type="button"
                                    className={classes.join(' ')}
                                    disabled={isDisabled}
                                    aria-disabled={isDisabled}
                                    aria-label={date.toDateString()}
                                    aria-pressed={key === selectedKey}
                                    onClick={() => selectDay(date)}
                                >
                                    {dayNumber}
                                </button>
                            );
                        })}
                    </div>

                    <div className="barbero-picker-footer">
                        <button type="button" className="barbero-picker-action" onClick={clearSelection}>
                            Clear
                        </button>
                        <button
                            type="button"
                            className="barbero-picker-action barbero-picker-action--primary barbero-datepicker-action--today"
                            onClick={selectToday}
                        >
                            Today
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
