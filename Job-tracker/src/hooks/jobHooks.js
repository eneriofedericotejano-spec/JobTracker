import { useContext } from 'react';
import { JobContext, JobDispatchContext } from '../state/context';

export function useJobs() {
  return useContext(JobContext);
}

export function useJobDispatch() {
  return useContext(JobDispatchContext);
}
