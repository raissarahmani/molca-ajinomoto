// Define a color palette with enough distinctive colors
const colorPalette = [
  "#3498DB", // blue
  "#F1C40F", // yellow/gold
  "#2ECC71", // green
  "#E74C3C", // pink/salmon
  "#95A5A6", // light blue/gray
  "#F39C12", // orange
  "#9B59B6", // purple
  "#1ABC9C", // teal
  "#E84393", // hot pink
  "#34495E", // dark blue
];

// Function to assign colors to any number of data points
export function assignColorsToData(data: any[]) {
  // Create a copy of the data array
  const coloredData = [...data];

  // Assign colors to each data point
  data.forEach((item, index) => {
    // Use modulo to cycle through colors if there are more data points than colors
    const colorIndex = index % colorPalette.length;
    coloredData[index].color = colorPalette[colorIndex];
  });

  return coloredData;
}
