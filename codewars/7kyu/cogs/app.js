function cogRpm(cogs) {
  let rpm = 1;
  for (let i = 1; i < cogs.length; i++) {
    rpm *= -cogs[i - 1] / cogs[i];
  }
  return rpm;
}
