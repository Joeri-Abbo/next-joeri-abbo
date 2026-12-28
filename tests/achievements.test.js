import {unlockForPage} from "../components/Achievements/Achievements";

describe('achievements', () => {
    beforeEach(() => localStorage.clear());

    it('unlocks page badges once and the explorer badge after both pages', () => {
        expect(unlockForPage('/')).toEqual([]);
        expect(unlockForPage('/projects')).toEqual(['projects']);
        expect(unlockForPage('/projects')).toEqual([]);
        expect(unlockForPage('/timeline')).toEqual(['timeline', 'explorer']);
        expect(JSON.parse(localStorage.getItem('achievements'))).toEqual(['projects', 'timeline', 'explorer']);
    });
});
