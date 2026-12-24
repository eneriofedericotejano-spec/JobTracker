import EmptyState from '../../components/EmptyState';
import JobRow from './JobRow.jsx';

export default function JobTable({ jobs }) {
  return (
    <section>
      {jobs.length === 0 ? (
        <EmptyState message={'No Item!'} />
      ) : (
        <table>
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Gadget</th>
              <th>Issue</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <JobRow key={job.id} job={job} />
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
