exports.calculateWastage = (solar, wind, usedPower) => {
  const totalAvailable = solar + wind;
  const wasted = totalAvailable - usedPower;

  return {
    wastedSolar: solar > usedPower ? solar - usedPower : 0,
    wastedWind: wind > usedPower ? wind - usedPower : 0,
    totalWasted: wasted > 0 ? wasted : 0
  };
};
