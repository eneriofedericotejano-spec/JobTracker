import { useContext } from "react";
import { JobContext, JobDispatchContext } from "../state/context";

// Mga custom hooks para mas mapadali ang pagamit ng context.
export function useJob() {
    return useContext(JobContext);
}

export function useJobDispatch() {
    return useContext(JobDispatchContext);
}