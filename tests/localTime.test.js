import {formatLocalTime} from "../components/Utilities/LocalTime";

describe('LocalTime', () => {
    it('shows Amsterdam time, including DST (CEST in summer, CET in winter)', () => {
        expect(formatLocalTime(new Date('2026-07-01T12:00:00Z'), 'en')).toMatch(/^02:00 PM$|^14:00$/);
        expect(formatLocalTime(new Date('2026-01-15T12:00:00Z'), 'nl')).toBe('13:00');
    });
});
