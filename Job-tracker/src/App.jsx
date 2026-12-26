import JobPage from './Features/Job/JobPage.jsx';
import JobProvider from './state/JobProvider.jsx';

export default function App() {
  return (
    <>
    {/* IWrap ang JobPage sa Provider. */}
      <JobProvider>
        <JobPage />
      </JobProvider>
    </>
  );
}
