# IB/IBA Gear Reducer Selector

A professional gear selection application for IB/IBA series industrial gear reducers. This tool helps engineers and technicians quickly find the optimal gear reducer based on motor specifications and desired output requirements.

## Features

### 🔍 Intelligent Gear Selection
- **Motor-Based Selection**: Select from standard motor power ratings (0.18 kW - 60 kW)
- **Output Speed Input**: Specify desired output RPM for automatic gear ratio calculation
- **Smart Matching**: Automatic filtering and ranking based on:
  - Gear ratio accuracy (40% weight)
  - Power capacity match (30% weight)
  - Speed accuracy (30% weight)
- **Top 10 Results**: Displays the best 10 matching gears

### 📊 Service Factor Analysis
- **Automatic SF Calculation**: SF = Pn₁ / Motor kW
- **Color-Coded Indicators**:
  - 🔴 Red: SF < 1 (insufficient capacity)
  - 🔵 Blue: SF ≥ 1 (adequate capacity)
- Displayed in both selector and comparison views

### 🔄 Gear Comparison
- Compare up to 4 gears side-by-side
- Comprehensive parameter comparison:
  - Output Speed (n₂)
  - Gear Ratio (i)
  - Service Factor (SF)
  - Output Torque (Mn₂)
  - Radial Forces

### 📋 Data Catalogue View
- Browse complete gear data by model
- Sortable columns
- Search functionality
- Technical specifications for all IB/IBA series models

## Supported Gear Models

- **IBA42, IBA52, IBA53** - Compact series
- **IBA72, IBA73** - Medium series
- **IB063, IB083, IB103** - Standard series
- **IB123, IB143** - Heavy-duty series
- **IB153, IB163** - Industrial series

## Technical Specifications

### Motor Speeds
- Standard: 1400 rpm

### Motor Power Range
0.18, 0.25, 0.37, 0.55, 0.75, 1.1, 1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 60 kW

### Parameters Displayed
- **Mn₂**: Maximum Gear Output Torque (Nm)
- **i**: Gear Ratio
- **Pn₁**: Input Power (kW)
- **SF**: Service Factor
- **n₂**: Output Speed (rpm)
- **Fr₁**: Radial Force Input (N)
- **Fr₂ D-S-P**: Radial Force Output D-S-P (N)
- **Fr₂ C**: Radial Force Output C (N)

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **Lucide React** - Icons

## Usage Guide

1. **Select Motor Power**: Choose your motor's kW rating from the dropdown
2. **Enter Output Speed**: Input your desired output RPM
3. **Review Results**:
   - See calculated required gear ratio
   - Browse top 10 matching gears with match scores
   - Check service factors (SF values)
4. **Compare Gears**: Add up to 4 gears to comparison view
5. **Browse Catalogue**: Switch to Data Catalogue tab to view all available gears

## Author

by tal molcho

## License

This project is proprietary software.
