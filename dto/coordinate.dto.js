class CoordinateDto {
  constructor(data) {
    this.startingPoint = data.startingPoint;
    this.destination = data.destination;
    this.distance = data.distance;
    this.vehicleType = data.vehicleType;
    this.stops = data.stops;
  }

  static validate(data) {
    const errors = [];

    // Required string fields
    if (!data.startingPoint || typeof data.startingPoint !== 'string') {
      errors.push('startingPoint is required and must be a string');
    }
    if (!data.destination || typeof data.destination !== 'string') {
      errors.push('destination is required and must be a string');
    }
    
    // vehicleType must be "car" or "truck"
    if (!data.vehicleType || !['car', 'truck'].includes(data.vehicleType)) {
      errors.push('vehicleType must be "car" or "truck"');
    }

    // Required positive number field
    if (typeof data.distance !== 'number' || data.distance <= 0) {
      errors.push('distance must be a positive number');
    }

    // Validate stops array
    if (!Array.isArray(data.stops)) {
      errors.push('stops must be an array');
    } else {
      data.stops.forEach((stop, index) => {
        if (!stop.nextStop || typeof stop.nextStop !== 'string') {
          errors.push(`stops[${index}].nextStop must be a string`);
        }
        if (typeof stop.distance !== 'number' || stop.distance <= 0) {
          errors.push(`stops[${index}].distance must be a positive number`);
        }
      });
    }

    return errors;
  }

  static create(data) {
    const errors = this.validate(data);
    if (errors.length > 0) {
      throw new Error(`Validation failed: ${errors.join(', ')}`);
    }
    return new CoordinateDto(data);
  }
}

module.exports = CoordinateDto;