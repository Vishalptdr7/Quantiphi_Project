import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'));

const App = () => (
  <Suspense
    fallback={
      <div className="flex min-h-screen items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    }
  >
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  </Suspense>
);

export default App;
