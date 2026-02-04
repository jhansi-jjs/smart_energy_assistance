exports.suggestShift = (time, wastedSolar, wastedWind) => {
  if (time === "night" && wastedSolar > 0) {
    return "Shift appliance to daytime to utilize solar energy";
  }
  if (time === "day" && wastedWind > 0) {
    return "Wind energy available, consider flexible scheduling";
  }
  return "Energy usage is optimized";
};
