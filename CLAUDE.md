# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repository contains an educational implementation of Maya astronomical calculations based on the Dresden Codex. This project is a modern implementation of the astronomical algorithms the Maya used to create a highly accurate astronomical calendar, based on various Maya codices. The project demonstrates how ancient Maya astronomers created sophisticated computational systems for tracking celestial cycles, particularly Venus phases and eclipse predictions.

## Core Components

### 1. Main Calculator (`codex.ipynb`)
- **Primary file**: Jupyter notebook containing the complete Maya astronomical calculator
- **Language**: Python 3 with datetime and math libraries
- **Key class**: `MayaAstronomicalCalculator` - implements Dresden Codex algorithms
- **Core functionality**:
  - Venus synodic cycle predictions (584-day cycles)
  - Eclipse season calculations using 177/148-day intervals
  - Calendar conversions (Gregorian ↔ Maya Long Count/Tzolk'in/Haab)
  - 819-day count calculations for planetary correlations

### 2. Interactive Visualizations (HTML Files)
- **astronomical_tables.html**: Comparative display of modern vs Maya astronomical tables
- **full_codex_page_scale.html**: Scale demonstration of complete Dresden Codex Venus page
- **venus_cycle_calculator.html**: Interactive JavaScript calculator for Venus phases

## Key Algorithms and Constants

### Venus Calculations
- **Synodic period**: 584 days (Maya calculation)
- **Phase structure**: 8 days (inferior conjunction) + 263 days (morning star) + 50 days (superior conjunction) + 263 days (evening star)
- **Prediction method**: Uses Long Count correlation with astronomical ephemeris

### Eclipse Predictions  
- **Primary interval**: 177 days
- **Secondary interval**: 148 days
- **Warning period**: ±18 days around predicted eclipse dates
- **Method**: Alternating interval pattern from Dresden Codex eclipse tables

### Calendar Systems
- **Long Count**: Base-20 positional system counting days since creation (3114 BCE)
- **Tzolk'in**: 260-day sacred calendar (20 day names × 13 numbers)
- **Haab**: 365-day solar calendar (18 months of 20 days + 5 extra days)
- **Maya correlation**: GMT constant (584283 JD for Long Count 0.0.0.0.0)

## How to Run

### Jupyter Notebook
```bash
jupyter notebook codex.ipynb
```
- Execute all cells to run the complete demonstration
- The calculator automatically displays today's Maya date and predictions

### HTML Visualizations
- Open any `.html` file directly in a web browser
- No server required - all functionality is client-side JavaScript/CSS

## Development Workflow

### Testing Calculations
- Compare outputs with known astronomical data
- Venus phase predictions should align with NASA ephemeris within ~1-2 days
- Eclipse predictions indicate general timeframes, not precise dates

### Adding New Features
- Follow the Dresden Codex methodology: all calculations based on observational cycles
- Use the existing `MayaAstronomicalCalculator` class as base
- Maintain historical accuracy - don't modernize the algorithms beyond Maya capabilities

### Code Structure
- **Calendar conversions**: `gregorian_to_julian_day()`, `julian_day_to_maya_long_count()`
- **Venus tracking**: `predict_venus_phases()` with 584-day cycle structure  
- **Eclipse prediction**: `predict_eclipses()` using 177/148-day intervals
- **Formatting**: `format_maya_date()` for complete Maya calendar notation

## Educational Context

This is a scholarly reconstruction of Maya astronomical methods, not production astronomical software. The calculations replicate historical techniques and should be understood as demonstrations of ancient computational sophistication rather than precise modern predictions.

## Key Maya Astronomical Insights

- Maya astronomers achieved remarkable accuracy using pure observational mathematics
- The 584-day Venus cycle was central to warfare and royal ceremony timing
- Eclipse prediction tables provided 18-day warning windows for ritual preparation
- Multiple calendar systems operated simultaneously for different ceremonial purposes
- The 819-day count may correlate all five visible planets (recent research)