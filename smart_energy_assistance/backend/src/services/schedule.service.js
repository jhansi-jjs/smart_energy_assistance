exports.hasConflict = (newStart, newEnd, schedules) => {
  return schedules.some(s =>
    newStart < s.endTime && newEnd > s.startTime
  );
};
