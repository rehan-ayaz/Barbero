import { useCallback, useState } from 'react';
import { usePickerBehavior } from '../../hooks/usePickerBehavior';
import './Picker.css';

const HOURS = Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0'));
const MINUTES = Array.from({ length: 60 }, (_, index) => String(index).padStart(2, '0'));
const PERIODS = ['AM', 'PM'];
const DEFAULT_TIME = { hour: '10', minute: '00', period: 'AM' };

function formatDisplayTime(time) {
    if (!time) return '';
    return `${time.hour}:${time.minute} ${time.period}`;
}

/**
 * Custom dark-and-gold 3-column time picker styled to match BARBERO forms.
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

    const clearSelection = () => {
        setSelectedTime(null);
        setPickerOpen(false);
    };

    const confirmSelection = () => {
        setSelectedTime((current) => current ?? DEFAULT_TIME);
        inputRef.current?.classList.remove('barbero-error-input');
        setPickerOpen(false);
    };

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

                    <div className="barbero-timepicker-labels" aria-hidden="true">
                        <div className="barbero-timepicker-label">Hr</div>
                        <div className="barbero-timepicker-label">Min</div>
                        <div className="barbero-timepicker-label">AM/PM</div>
                    </div>

                    <div className="barbero-timepicker-columns">
                        <div className="barbero-timepicker-column" role="listbox" aria-label="Hour">
                            {HOURS.map((hour) => {
                                const isSelected = active.hour === hour;
                                return (
                                    <button
                                        key={hour}
                                        type="button"
                                        role="option"
                                        aria-selected={isSelected}
                                        className={
                                            isSelected
                                                ? 'barbero-timepicker-option barbero-timepicker-option--selected'
                                                : 'barbero-timepicker-option'
                                        }
                                        onClick={() => updatePart('hour', hour)}
                                    >
                                        {hour}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="barbero-timepicker-column" role="listbox" aria-label="Minute">
                            {MINUTES.map((minute) => {
                                const isSelected = active.minute === minute;
                                return (
                                    <button
                                        key={minute}
                                        type="button"
                                        role="option"
                                        aria-selected={isSelected}
                                        className={
                                            isSelected
                                                ? 'barbero-timepicker-option barbero-timepicker-option--selected'
                                                : 'barbero-timepicker-option'
                                        }
                                        onClick={() => updatePart('minute', minute)}
                                    >
                                        {minute}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="barbero-timepicker-column" role="listbox" aria-label="AM or PM">
                            {PERIODS.map((period) => {
                                const isSelected = active.period === period;
                                return (
                                    <button
                                        key={period}
                                        type="button"
                                        role="option"
                                        aria-selected={isSelected}
                                        className={
                                            isSelected
                                                ? 'barbero-timepicker-option barbero-timepicker-option--selected'
                                                : 'barbero-timepicker-option'
                                        }
                                        onClick={() => updatePart('period', period)}
                                    >
                                        {period}
                                    </button>
                                );
                            })}
                        </div>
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
