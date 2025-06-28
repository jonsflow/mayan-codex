/**
 * Maya Calendar Utilities
 * Shared functions for date conversions and astronomical calculations
 */

class MayaCalendarUtils {
    constructor() {
        // Maya correlation constant (GMT correlation)
        this.MAYA_EPOCH_JD = 584283; // Julian Day Number for 0.0.0.0.0 (Aug 11, 3114 BCE)
        
        // Calendar cycles
        this.TZOLKIN_CYCLE = 260;
        this.HAAB_CYCLE = 365;
        this.CALENDAR_ROUND = 18980; // 52-year cycle
        
        // Tzolk'in day names
        this.TZOLKIN_NAMES = [
            'Imix', 'Ik', 'Akbal', 'Kan', 'Chicchan', 'Cimi', 'Manik', 'Lamat',
            'Muluc', 'Oc', 'Chuen', 'Eb', 'Ben', 'Ix', 'Men', 'Cib',
            'Caban', 'Etznab', 'Cauac', 'Ahau'
        ];
        
        // Haab month names
        this.HAAB_MONTHS = [
            'Pop', 'Uo', 'Zip', 'Zotz', 'Tzec', 'Xul', 'Yaxkin', 'Mol',
            'Chen', 'Yax', 'Zac', 'Ceh', 'Mac', 'Kankin', 'Muan', 'Pax',
            'Kayab', 'Cumku', 'Uayeb'
        ];
    }

    /**
     * Convert Gregorian date to Julian Day Number
     */
    gregorianToJulianDay(year, month, day) {
        if (month <= 2) {
            year -= 1;
            month += 12;
        }
        
        const a = Math.floor(year / 100);
        const b = 2 - a + Math.floor(a / 4);
        
        const jd = Math.floor(365.25 * (year + 4716)) + 
                   Math.floor(30.6001 * (month + 1)) + 
                   day + b - 1524;
        return jd;
    }

    /**
     * Convert Julian Day to Maya Long Count
     */
    julianDayToMayaLongCount(jd) {
        const daysSinceCreation = jd - this.MAYA_EPOCH_JD;
        
        // Calculate Long Count units
        const baktun = Math.floor(daysSinceCreation / 144000);
        let remainder = daysSinceCreation % 144000;
        
        const katun = Math.floor(remainder / 7200);
        remainder = remainder % 7200;
        
        const tun = Math.floor(remainder / 360);
        remainder = remainder % 360;
        
        const winal = Math.floor(remainder / 20);
        const kin = remainder % 20;
        
        return {
            baktun: Math.max(0, baktun),
            katun: Math.max(0, katun),
            tun: Math.max(0, tun),
            winal: Math.max(0, winal),
            kin: Math.max(0, kin)
        };
    }

    /**
     * Calculate Tzolk'in date from Julian Day
     */
    julianDayToTzolkin(jd) {
        const daysSinceCreation = jd - this.MAYA_EPOCH_JD;
        
        // Tzolk'in position (Maya creation date was 4 Ahau 8 Cumku)
        let tzolkinNumber = ((daysSinceCreation + 4) % 13);
        if (tzolkinNumber <= 0) tzolkinNumber += 13;
        
        let tzolkinNameIndex = (daysSinceCreation + 19) % 20;
        if (tzolkinNameIndex < 0) tzolkinNameIndex += 20;
        
        return {
            number: tzolkinNumber,
            name: this.TZOLKIN_NAMES[tzolkinNameIndex]
        };
    }

    /**
     * Calculate Haab date from Julian Day
     */
    julianDayToHaab(jd) {
        const daysSinceCreation = jd - this.MAYA_EPOCH_JD;
        
        // Haab position (creation date was 8 Cumku)
        let haabDay = (daysSinceCreation + 8) % 365;
        if (haabDay < 0) haabDay += 365;
        
        let monthIndex, dayInMonth;
        
        if (haabDay < 360) { // Regular months (18 months × 20 days)
            monthIndex = Math.floor(haabDay / 20);
            dayInMonth = haabDay % 20;
        } else { // Uayeb (5-day month)
            monthIndex = 18;
            dayInMonth = haabDay - 360;
        }
        
        return {
            day: dayInMonth,
            month: this.HAAB_MONTHS[monthIndex]
        };
    }

    /**
     * Format complete Maya date
     */
    formatMayaDate(gregorianDate) {
        const jd = this.gregorianToJulianDay(
            gregorianDate.getFullYear(), 
            gregorianDate.getMonth() + 1, 
            gregorianDate.getDate()
        );
        
        const longCount = this.julianDayToMayaLongCount(jd);
        const tzolkin = this.julianDayToTzolkin(jd);
        const haab = this.julianDayToHaab(jd);
        
        const lcStr = `${longCount.baktun}.${longCount.katun}.${longCount.tun}.${longCount.winal}.${longCount.kin}`;
        const tzolkinStr = `${tzolkin.number} ${tzolkin.name}`;
        const haabStr = `${haab.day} ${haab.month}`;
        
        return {
            longCount: lcStr,
            tzolkin: tzolkinStr,
            haab: haabStr,
            formatted: `${lcStr}, ${tzolkinStr}, ${haabStr}`
        };
    }

    /**
     * Calculate days since Maya creation date
     */
    daysSinceCreation(gregorianDate) {
        const jd = this.gregorianToJulianDay(
            gregorianDate.getFullYear(), 
            gregorianDate.getMonth() + 1, 
            gregorianDate.getDate()
        );
        return jd - this.MAYA_EPOCH_JD;
    }

    /**
     * Calculate position in 819-day count
     */
    calculate819DayPosition(gregorianDate) {
        const daysSince = this.daysSinceCreation(gregorianDate);
        
        return {
            dayIn819Cycle: daysSince % 819,
            complete819Cycles: Math.floor(daysSince / 819),
            progressPercent: (daysSince % 819) / 819 * 100
        };
    }

    /**
     * Validate and normalize date input
     */
    normalizeDate(dateInput) {
        if (typeof dateInput === 'string') {
            return new Date(dateInput);
        }
        if (dateInput instanceof Date) {
            return new Date(dateInput);
        }
        throw new Error('Invalid date input');
    }
}

// Create shared instance
const mayaCalendar = new MayaCalendarUtils();

// Export for use in HTML files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MayaCalendarUtils, mayaCalendar };
}