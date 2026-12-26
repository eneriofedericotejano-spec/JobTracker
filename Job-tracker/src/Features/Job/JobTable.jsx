import JobRow from './JobRow.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { useJobs } from '../../hooks/jobHooks.js';

export default function JobTable() {
  const jobs = useJobs();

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
