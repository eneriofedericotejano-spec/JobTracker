import JobPage from './Features/Job/JobPage.jsx';
import JobProvider from './state/JobProvider.jsx';

export default function App() {
  return (
    <>
    <JobProvider>
      <JobPage/>
    </JobProvider>
    </>
  );
}
