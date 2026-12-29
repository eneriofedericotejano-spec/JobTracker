import { JobContext, JobDispatchContext } from './context.jsx';
import { jobReducer } from './jobReducer.jsx';
import { useReducer } from 'react';

export default function JobProvider({ children }) {
    
  // Para sa Reducer to, at ginamit din para sa context as value.
  const [jobs, dispatch] = useReducer(jobReducer, []);

  return (
    // Para sa Context to
    <JobContext value={jobs}>
      <JobDispatchContext value={dispatch}>{children}</JobDispatchContext>
    </JobContext>
  );
}
