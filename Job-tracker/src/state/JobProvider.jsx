import { JobContext, JobDispatchContext } from './context.jsx';
import jobData from '../data/data.js';
import { jobReducer } from './jobReducer.jsx';
import { useReducer } from 'react';

export default function JobProvider({ children }) {
  //Initialize ang state gamit ang reducer at usereducer na ang initial value is jobData.
  const [jobs, dispatch] = useReducer(jobReducer, jobData);

  return (
    // Gamitin ang contexts at lagyan ng value. I wrap aito sa children.
    <JobContext value={jobs}>
      <JobDispatchContext value={dispatch}>
        {children}
        </JobDispatchContext>
    </JobContext>
  );
}
