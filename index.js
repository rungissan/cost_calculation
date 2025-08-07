const express = require("express");
const bodyParser = require("body-parser");
const CoordinateDto = require("./dto/coordinate.dto");
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

function calculateCost(dto) {
  // Check for circular references in stops
  const visitedLocations = new Set();
  visitedLocations.add(dto.startingPoint.toLowerCase());
  visitedLocations.add(dto.destination.toLowerCase());

  for (const stop of dto.stops) {
    const nextStopLower = stop.nextStop.toLowerCase();
    if (visitedLocations.has(nextStopLower)) {
      return { error: "Circular reference detected in stops" };
    }
    visitedLocations.add(nextStopLower);
  }

  // Calculate total distance
  let totalDistance = dto.distance; // Initial distance
  for (const stop of dto.stops) {
    totalDistance += stop.distance; // Add all stop distances
  }

  // Calculate total cost based on vehicle type
  const ratePerKm = dto.vehicleType === 'car' ? 0.5 : 1.0;
  const totalCost = totalDistance * ratePerKm;

  return {
    totalDistance: totalDistance,
    totalCost: totalCost
  };
}

app.post("/calculate-cost", (req, res) => {
   try {
    const dto = CoordinateDto.create(req.body);
    console.log(dto);
    res.json({ message: 'Valid input', data: calculateCost(dto) });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(port, () => { console.log('server is running ...')});
