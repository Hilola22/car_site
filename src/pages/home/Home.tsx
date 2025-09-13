import { memo } from 'react';
import HomeHero from './hero/HomeHero';

const Home = () => {
  return (
    <div>
      <HomeHero />
    </div>
  );
};

export default memo(Home);