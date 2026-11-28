import { useCallback, useState } from 'react';
import { usePickerBehavior } from '../../hooks/usePickerBehavior';
import './Picker.css';

const HOURS = Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0'));
const MINUTE_SLOTS = Array.from({ length: 12 }, (_, index) => String(index * 5).padStart(2, '0'));
const PERIODS = ['AM', 'PM'];
const DEFAULT_TIME = { hour: '10', minute: '00', period: 'AM' };

function formatDisplayTime(time) {
    if (!time) return '';
    return `${time.hour}:${time.minute} ${time.period}`;
}

function stepMinuteValue(minute, delta) {
    const next = (Number(minute) + delta + 60) % 60;
    return String(next).padStart(2, '0');
}

/**
 * Custom dark-and-gold grid time picker styled to match BARBERO forms without inner scrollbars.
 */
export function BarberoTimePicker({ id, name, ariaLabel, placeholder = '--:-- --', required = false, onOpenChange }) {
    const [selectedTime, setSelectedTime] = useState(null);

    const handleReset = useCallback(() => setSelectedTime(null), []);
    const { containerRef, inputRef, dialogId, open, setPickerOpen } = usePickerBehavior({
        onOpenChange,
        onReset: handleReset,
    });

    const active = selectedTime ?? DEFAULT_TIME;
    const displayValue = formatDisplayTime(selectedTime);

    const togglePicker = () => setPickerOpen(!open);

    const updatePart = (part, value) => {
        setSelectedTime((current) => ({ ...(current ?? DEFAULT_TIME), [part]: value }));
        inputRef.current?.classList.remove('barbero-error-input');
    };

    const stepMinute = (delta) => {
        setSelectedTime((current) => {
            const base = current ?? DEFAULT_TIME;
            return { ...base, minute: stepMinuteValue(base.minute, delta) };
        });
        inputRef.current?.classList.remove('barbero-error-input');
    };

    const clearSelection = () => {
        setSelectedTime(null);
        setPickerOpen(false);
    };

    const confirmSelection = () => {
        setSelectedTime((current) => current ?? DEFAULT_TIME);
        inputRef.current?.classList.remove('barbero-error-input');
        setPickerOpen(false);
    };

    const groups = [
        { key: 'hour', label: 'Hour', items: HOURS, columnsClass: 'barbero-timepicker-grid' },
        { key: 'minute', label: 'Minute', items: MINUTE_SLOTS, columnsClass: 'barbero-timepicker-grid', hasStepper: true },
        { key: 'period', label: 'Period', items: PERIODS, columnsClass: 'barbero-timepicker-grid barbero-timepicker-grid--period' },
    ];

    return (
        <div
            ref={containerRef}
            className={open ? 'barbero-picker barbero-timepicker barbero-picker--open' : 'barbero-picker barbero-timepicker'}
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
                    className="form-control barbero-picker-input barbero-timepicker-input"
                    placeholder={placeholder}
                    value={displayValue}
                    required={required}
                    onClick={togglePicker}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
                            event.preventDefault();
                            setPickerOpen(true);
                        }
                    }}
                />
                <button
                    type="button"
                    className="barbero-picker-toggle barbero-timepicker-toggle"
                    aria-label="Open time picker"
                    aria-expanded={open}
                    aria-controls={open ? dialogId : undefined}
                    onClick={togglePicker}
                >
                    <i className="icofont-ui-clock" aria-hidden="true" />
                </button>
            </div>

            {open && (
                <div
                    id={dialogId}
                    className="barbero-picker-popover barbero-timepicker-popover"
                    role="dialog"
                    aria-label="Choose appointment time"
                >
                    <div className="barbero-picker-header">
                        <div className="barbero-picker-title">Select Time</div>
                        <div className="barbero-timepicker-preview">{formatDisplayTime(active)}</div>
                    </div>

                    <div className="barbero-timepicker-sections">
                        {groups.map(({ key, label, items, columnsClass, hasStepper }) => (
                            <div key={key} className="barbero-timepicker-section">
                                <div className="barbero-timepicker-section-header">
                                    <div className="barbero-timepicker-label">{label}</div>
                                    {hasStepper && (
                                        <div className="barbero-timepicker-stepper">
                                            <button
                                                type="button"
                                                className="barbero-timepicker-step"
                                                aria-label="Decrease minute"
                                                onClick={() => stepMinute(-1)}
                                            >
                                                −
                                            </button>
                                            <button
                                                type="button"
                                                className="barbero-timepicker-step"
                                                aria-label="Increase minute"
                                                onClick={() => stepMinute(1)}
                                            >
                                                +
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className={columnsClass} role="listbox" aria-label={label}>
                                    {items.map((value) => {
                                        const isSelected = active[key] === value;
                                        return (
                                            <button
                                                key={value}
                                                type="button"
                                                role="option"
                                                aria-selected={isSelected}
                                                className={
                                                    isSelected
                                                        ? 'barbero-timepicker-option barbero-timepicker-option--selected'
                                                        : 'barbero-timepicker-option'
                                                }
                                                onClick={() => updatePart(key, value)}
                                            >
                                                {value}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="barbero-picker-footer">
                        <button type="button" className="barbero-picker-action" onClick={clearSelection}>
                            Clear
                        </button>
                        <button
                            type="button"
                            className="barbero-picker-action barbero-picker-action--primary barbero-timepicker-action--done"
                            onClick={confirmSelection}
                        >
                            Done
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
