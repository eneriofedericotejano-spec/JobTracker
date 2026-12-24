import StatusBadge from '../../components/StatusBadge.jsx';

export default function JobRow({ job }) {
  return (
    <tr>
      <td>{job.id}</td>
      <td>{job.customerName}</td>
      <td>{job.contact}</td>
      <td>{job.address}</td>
      <td>{job.gadget}</td>
      <td>{job.issue}</td>
      <td>
        <StatusBadge status={job.status} />
      </td>
    </tr>
  );
}
