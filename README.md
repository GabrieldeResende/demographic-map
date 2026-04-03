# Demographic Map

An interactive map visualization of Brazilian demographic data by state. Explore population statistics including age distribution, gender ratios, and ethnic composition across all Brazilian states.

## Features

- **Interactive Map**: Click on any Brazilian state to view detailed demographic information
- **Multiple Filters**: Switch between three demographic indicators:
  - **Age**: Average age index (0-100 scale)
  - **Gender**: Percentage of female population (0-100 scale)
  - **Race**: Percentage of non-white population (0-100 scale)
- **Dynamic Color Coding**: States are colored based on their demographic values using a gradient visualization
- **State Information**: Displays state population, abbreviation, and the selected demographic metric
- **Responsive Design**: Fully responsive layout that works on desktop and mobile devices

## Tech Stack

- **Frontend Framework**: [Next.js 16](https://nextjs.org) with React 19
- **Map Visualization**: [Mapbox GL](https://docs.mapbox.com/mapbox-gl-js/) with [react-map-gl](https://visgl.github.io/react-map-gl/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com)
- **Language**: TypeScript 5
- **Linting**: ESLint 9 with React plugin

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd demographic-map
```

2. Install dependencies:
```bash
npm install
```

3. Set up Mapbox token (if required):
   - Create a `.env.local` file in the project root
   - Add your Mapbox public token if needed

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

The page will automatically update as you make changes to the code.

### Production Build

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page/home component
├── components/
│   ├── Map.tsx              # Interactive map component
│   ├── Sidebar.tsx          # Filter sidebar component
│   └── InfoCard.tsx         # State information card component
├── data/
│   └── demographics.ts      # State demographic data & types
└── lib/
    └── colorUtils.ts        # Color interpolation utilities
```

## Data Structure

The application uses the following demographic data for each Brazilian state:

- **Population**: Total state population
- **Age**: Average age index (0-100 scale)
- **Gender**: Percentage of female population (0-100 scale)
- **Race**: Percentage of non-white population (0-100 scale)

All 27 Brazilian states (26 states + 1 federal district) are included with IBGE standard codes.

## How to Use

1. **Select a Filter**: Use the sidebar to choose which demographic metric to visualize (Age, Gender, or Race)
2. **View the Map**: States are color-coded based on their values for the selected metric:
   - Lighter colors indicate lower values
   - Darker colors indicate higher values
3. **Click a State**: Click on any state to view detailed demographic information
4. **Close Info Card**: Click the close button on the info card or select another state

## Color Gradient

The visualization uses a three-point gradient:
- **Low values**: Cool colors (blue)
- **Mid values**: Neutral tones
- **High values**: Warm colors (red)

This gradient dynamically adjusts based on the selected demographic filter.

## API & Data Source

- **GeoJSON Map Data**: Brazil states boundaries from [Code for America's Click That Hood](https://github.com/codeforamerica/click_that_hood)
- **Demographic Data**: Brazilian state data with IBGE classification codes

## Customization

To add or modify demographic data:

1. Edit `src/data/demographics.ts`:
   - Update the `stateData` array with new values
   - Modify the `FILTER_CONFIG` to add new demographic metrics

2. Update colors in the `getColor` function in `src/lib/colorUtils.ts`

## Performance Considerations

- Map component is dynamically loaded with no SSR to optimize bundle size
- Mapbox GL is lazy-loaded only when the map is needed
- Color interpolation is pre-calculated for smooth gradients

## Browser Support

Works on all modern browsers supporting:
- ES2020+
- CSS Grid and Flexbox
- WebGL (for Mapbox GL)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to submit issues and enhancement requests.

## Contact & Support

For questions or feedback, please open an issue in the repository.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
