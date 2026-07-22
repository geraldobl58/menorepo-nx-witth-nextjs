import { Badge } from '@crivo/ui';
import ReportsWidget from './reports-widget';

export default function Index() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
      <div>
        <Badge>zone: reports</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
          Crivo Reports
        </h1>
        <p className="mt-2 text-muted-foreground">
          Aplicação independente, acessível tanto direto (porta 3001) quanto via{' '}
          <code>/reports</code> no shell.
        </p>
      </div>

      <ReportsWidget />
    </main>
  );
}
