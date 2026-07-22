import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@crivo/ui';

const MODULES = [
  { name: 'Contacts', description: 'Pessoas e empresas cadastradas.', count: 128 },
  { name: 'Deals', description: 'Oportunidades em andamento no funil.', count: 24 },
  { name: 'Tasks', description: 'Follow-ups e atividades pendentes.', count: 9 },
];

export default function Index() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Badge variant="secondary">zone: crm</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
            Crivo CRM
          </h1>
          <p className="mt-2 text-muted-foreground">
            Terceiro zone, criado do zero com o mesmo padrão de{' '}
            <code>reports</code>: app Next.js independente, <code>basePath</code>{' '}
            próprio e o <code>Header</code> + componentes de UI compartilhados
            via <code>@crivo/ui-header</code> e <code>@crivo/ui</code>.
          </p>
        </div>
        <Button size="sm">Novo contato</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {MODULES.map((mod) => (
          <Card key={mod.name}>
            <CardHeader>
              <Badge>{mod.count}</Badge>
              <CardTitle className="mt-1">{mod.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{mod.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
