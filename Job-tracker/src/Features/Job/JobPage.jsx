import jobData from '../../data/data.js';
import JobTable from './JobTable.jsx';

export default function Jobpage() {
  return (
    <section>
      <h1>Jobs</h1>
      <JobTable jobs={jobData} />
    </section>
  );
}
