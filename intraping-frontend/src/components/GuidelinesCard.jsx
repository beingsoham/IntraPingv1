export default function GuidelinesCard({ onAgree }) {
  return (
    <div className="guidelines-card">
      <h2>Community Guidelines</h2>

      <ul>
        <li>Be respectful to all students and teachers</li>
        <li>No abusive, offensive, or inappropriate content</li>
        <li>Use the platform only for academic purposes</li>
        <li>Do not share personal or sensitive information</li>
        <li>Violations may lead to account suspension</li>
      </ul>

      <button onClick={onAgree}>I Agree</button>
    </div>
  );
}
