import { Switch, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';

export default function PageContent() {
  return (
    <main className="flex-1 flex flex-col w-full">
      <Switch>
        <Route exact path="/" component={HomePage} />
      </Switch>
    </main>
  );
}