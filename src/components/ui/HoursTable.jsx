import './HoursTable.css';

/** Simple two-column table of facility hours. rows: [{ name, hours }] */
export default function HoursTable({ caption, rows }) {
  return (
    <table className="hours-table">
      <caption className="visually-hidden">{caption}</caption>
      <thead className="visually-hidden">
        <tr>
          <th scope="col">Facility</th>
          <th scope="col">Hours</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, hours }) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td>{hours}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}