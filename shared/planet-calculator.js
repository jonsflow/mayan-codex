/**
 * Modular Planet Calculator Class
 * Reusable for Mercury, Venus, Mars, Jupiter, Saturn
 * Based on Maya astronomical methods from Dresden Codex
 */

class PlanetCalculator {
    constructor(config) {
        this.config = config;
        this.name = config.name;
        this.synodicPeriod = config.synodicPeriod;
        this.phases = config.phases;
        this.mayaCycleStart = config.mayaCycleStart;
        this.codexInfo = config.codexInfo;
        this.cyclesPer819 = config.cyclesPer819;
    }

    /**
     * Calculate current position of planet in its cycle and 819-day count
     */
    calculatePosition(date) {
        const currentDate = new Date(date);
        const daysSinceStart = Math.floor((currentDate - this.mayaCycleStart) / (1000 * 60 * 60 * 24));
        
        // Position within current synodic cycle
        const dayInCycle = daysSinceStart % this.synodicPeriod;
        
        // Position within 819-day count
        const dayIn819Cycle = daysSinceStart % 819;
        const complete819Cycles = Math.floor(daysSinceStart / 819);
        
        // Current phase determination
        const currentPhase = this.getCurrentPhase(dayInCycle);
        
        return {
            dayInCycle: dayInCycle,
            dayIn819Cycle: dayIn819Cycle,
            complete819Cycles: complete819Cycles,
            daysSinceStart: daysSinceStart,
            currentPhase: currentPhase,
            daysSincePhaseStart: this.getDaysSincePhaseStart(dayInCycle, currentPhase)
        };
    }

    /**
     * Get current phase based on day in cycle
     */
    getCurrentPhase(dayInCycle) {
        for (let i = this.phases.length - 1; i >= 0; i--) {
            if (dayInCycle >= this.phases[i].startDay) {
                return this.phases[i];
            }
        }
        return this.phases[0];
    }

    /**
     * Calculate days since current phase started
     */
    getDaysSincePhaseStart(dayInCycle, currentPhase) {
        return dayInCycle - currentPhase.startDay;
    }

    /**
     * Generate status display showing current position and next transition
     */
    generateStatusDisplay(position, currentDate) {
        const nextTransition = this.getNextTransition(position.dayInCycle);
        const nextPhaseDate = new Date(currentDate);
        nextPhaseDate.setDate(nextPhaseDate.getDate() + nextTransition.daysUntil);
        
        return `
            <h3>${this.name} Status</h3>
            <div class="status-highlight">
                <p><strong>Day ${position.dayInCycle} of ${this.synodicPeriod}-day cycle</strong></p>
                <p><strong>Current Phase:</strong> ${position.currentPhase.name}</p>
                <p><strong>Description:</strong> ${position.currentPhase.description}</p>
                <p><strong>Maya Significance:</strong> ${position.currentPhase.mayaSignificance}</p>
                <p><strong>Next Transition:</strong> ${nextTransition.phase.name} in ${nextTransition.daysUntil} days (${nextPhaseDate.toLocaleDateString()})</p>
            </div>
            <div class="cycle-progress">
                <div class="progress-bar" style="width: ${(position.dayInCycle / this.synodicPeriod) * 100}%">
                    ${Math.round((position.dayInCycle / this.synodicPeriod) * 100)}%
                </div>
            </div>
        `;
    }

    /**
     * Get next phase transition from current position
     */
    getNextTransition(dayInCycle) {
        // Find next phase
        for (let phase of this.phases) {
            if (phase.startDay > dayInCycle) {
                return {
                    phase: phase,
                    daysUntil: phase.startDay - dayInCycle
                };
            }
        }
        
        // If no phase found, next transition is first phase of next cycle
        return {
            phase: this.phases[0],
            daysUntil: this.synodicPeriod - dayInCycle
        };
    }

    /**
     * Generate 819-day count context display
     */
    generate819Context(position) {
        const cyclesCompleted = Math.floor(position.dayIn819Cycle / (819 / this.cyclesPer819));
        const progressIn819 = (position.dayIn819Cycle / 819) * 100;
        
        return `
            <h3>819-Day Count Context</h3>
            <p><strong>Day ${position.dayIn819Cycle} of 819</strong> (Period ${position.complete819Cycles + 1})</p>
            <p><strong>${this.name} cycles completed:</strong> ${cyclesCompleted} of ${this.cyclesPer819}</p>
            <p><strong>Next 819-day reset:</strong> ${819 - position.dayIn819Cycle} days</p>
            <div class="cycle-progress">
                <div class="progress-bar" style="width: ${progressIn819}%">
                    819-Day Progress: ${Math.round(progressIn819)}%
                </div>
            </div>
            <p style="font-size: 12px; color: #ccc;">
                <strong>Dresden Codex Insight:</strong> ${this.name} completes ${this.cyclesPer819} full cycles every 819 days, 
                allowing Maya astronomers to predict planetary positions within their master calendar system.
            </p>
        `;
    }

    /**
     * Generate rolling transition table showing last + next few transitions
     */
    generateTransitionTable(currentDate, currentPosition) {
        const tbody = document.getElementById(this.config.tableBodyId);
        tbody.innerHTML = '';
        
        const transitions = this.getRollingTransitions(currentPosition.dayInCycle, currentDate);
        
        transitions.forEach(transition => {
            const row = tbody.insertRow();
            row.className = transition.cssClass;
            
            // Add special styling for current phase
            if (transition.isCurrent) {
                row.style.backgroundColor = 'rgba(255, 215, 0, 0.3)';
                row.style.fontWeight = 'bold';
            } else if (transition.isPast) {
                row.style.opacity = '0.7';
            }
            
            row.insertCell(0).textContent = transition.dayInCycle;
            row.insertCell(1).textContent = transition.date.toLocaleDateString();
            row.insertCell(2).textContent = transition.phase.name;
            row.insertCell(3).textContent = transition.phase.description;
            
            const significanceCell = row.insertCell(4);
            significanceCell.innerHTML = `<span class="maya-implications">${transition.phase.mayaSignificance}</span>`;
        });
    }

    /**
     * Get rolling window of transitions (previous phase + current phase + next few)
     */
    getRollingTransitions(currentDayInCycle, currentDate) {
        const transitions = [];
        const allTransitions = [];
        
        // Calculate days since cycle start for proper date calculation
        const daysSinceStart = Math.floor((currentDate - this.mayaCycleStart) / (1000 * 60 * 60 * 24));
        const cycleNumber = Math.floor(daysSinceStart / this.synodicPeriod);
        
        // Generate transitions for previous, current and next cycle
        for (let cycle = -1; cycle < 2; cycle++) {
            for (let phase of this.phases) {
                const targetCycleNumber = cycleNumber + cycle;
                const absoluteDay = (targetCycleNumber * this.synodicPeriod) + phase.startDay;
                
                const transitionDate = new Date(this.mayaCycleStart);
                transitionDate.setDate(transitionDate.getDate() + absoluteDay);
                
                const daysFromNow = absoluteDay - daysSinceStart;
                
                allTransitions.push({
                    dayInCycle: phase.startDay,
                    cycleName: cycle === -1 ? 'Previous' : (cycle === 0 ? 'Current' : 'Next'),
                    actualDay: absoluteDay,
                    date: transitionDate,
                    phase: phase,
                    daysFromNow: daysFromNow,
                    isPast: daysFromNow < 0,
                    isCurrent: this.isCurrentPhase(currentDayInCycle, phase) && cycle === 0,
                    cssClass: phase.cssClass
                });
            }
        }
        
        // Sort by actual day in extended cycle
        allTransitions.sort((a, b) => a.actualDay - b.actualDay);
        
        // Find current phase and select window around it
        const currentPhaseIndex = allTransitions.findIndex(t => t.isCurrent);
        
        if (currentPhaseIndex >= 0) {
            // Show: previous phase + current phase + next 3-4 phases
            const startIndex = Math.max(0, currentPhaseIndex - 1);
            const endIndex = Math.min(allTransitions.length, startIndex + 5);
            return allTransitions.slice(startIndex, endIndex);
        }
        
        // Fallback: show upcoming transitions
        const nextIndex = allTransitions.findIndex(t => !t.isPast);
        const startIndex = Math.max(0, nextIndex - 1);
        const endIndex = Math.min(allTransitions.length, startIndex + 5);
        return allTransitions.slice(startIndex, endIndex);
    }

    /**
     * Check if given phase is the current active phase
     */
    isCurrentPhase(currentDayInCycle, phase) {
        const currentPhase = this.getCurrentPhase(currentDayInCycle);
        return currentPhase.name === phase.name;
    }
}

// Export for use in planet calculators
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PlanetCalculator;
}