// People never see this field. Bots that fill in every field give themselves away.
export default function TrapField() {
  return (
    <div className="hidden" aria-hidden="true">
      <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
