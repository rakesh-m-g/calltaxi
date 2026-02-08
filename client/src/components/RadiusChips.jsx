import Button from "./Button.jsx";

function RadiusChips({ value, onChange, options = [1, 3, 5, 10] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option}
          variant={value === String(option) ? "primary" : "secondary"}
          className="text-xs"
          type="button"
          onClick={() => onChange(String(option))}
        >
          {option} km
        </Button>
      ))}
    </div>
  );
}

export default RadiusChips;
