import { useCallback, useEffect, useId, useRef, useState } from 'react';

/**
 * Shared popover state, outside-click/Escape dismissal, and form reset behavior for custom pickers.
 */
export function usePickerBehavior({ onOpenChange, onReset }) {
    const containerRef = useRef(null);
    const inputRef = useRef(null);
    const dialogId = useId();
    const [open, setOpen] = useState(false);

    const setPickerOpen = useCallback(
        (nextOpen) => {
            setOpen(nextOpen);
            onOpenChange?.(nextOpen);
        },
        [onOpenChange]
    );

    useEffect(() => {
        const form = inputRef.current?.form;
        if (!form) return undefined;
        const handleReset = () => {
            onReset();
            setPickerOpen(false);
        };
        form.addEventListener('reset', handleReset);
        return () => form.removeEventListener('reset', handleReset);
    }, [onReset, setPickerOpen]);

    useEffect(() => {
        if (!open) return undefined;
        const handleOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setPickerOpen(false);
            }
        };
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setPickerOpen(false);
                inputRef.current?.focus();
            }
        };
        document.addEventListener('mousedown', handleOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [open, setPickerOpen]);

    return {
        containerRef,
        inputRef,
        dialogId,
        open,
        setPickerOpen,
    };
}
