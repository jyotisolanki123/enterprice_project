import { useEffect, useRef } from 'react';

export const useOutsideClick = (onOutsideClick, active = true, excludedRefs = []) => {
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!active) return;

            const isInsideMain = ref.current && ref.current.contains(event.target);
            const isInsideExcluded = excludedRefs.some(
                (excludedRef) => excludedRef.current && excludedRef.current.contains(event.target)
            );

            // ✅ Special check for MUI datepicker popup
            const isMUIDatePicker =
                event.target.closest('.MuiPickersPopper-root') ||
                event.target.closest('.MuiDateCalendar-root');

            if (!isInsideMain && !isInsideExcluded && !isMUIDatePicker) {
                onOutsideClick?.();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [active, excludedRefs, onOutsideClick]);

    return { ref };
};
