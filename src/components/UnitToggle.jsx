function UnitToggle({ unit, onToggle }) {
  return (
    <button className="btn btn-lg btn-light shadow-lg" onClick={onToggle}>
      <span className="fw-bold">{unit === "metric" ? "°C" : "°F"}</span>
      <span className="mx-2">|</span>
      <span className="text-muted">{unit === "metric" ? "°F" : "°C"}</span>
    </button>
  );
}

export default UnitToggle;
