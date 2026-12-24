

export function jobReducer(jobs, action) {
    switch (action.type) {
        case "added":
            return [...jobs, {id: action.id, customerName: action.customerName, contact: action.contact, address: action.address, gadget: action.gadget, issue: action.issue, status: "pending"}];
        case "status_changed":
            return jobs.map((job) => (job.id === action.id ? {...job, status: action.status} : job));
        case "removed":
            return jobs.filter((job) => job.id !== action.id);
        default :
            throw Error('Unknown action:' + action.type);
    }
}   