import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@crivo/ui';

const ZONES = [
  { name: 'Reports', href: '/reports', description: 'Dashboards e widgets.' },
  { name: 'CRM', href: '/crm', description: 'Contacts, deals e tasks.' },
];

export default function Index() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
      <div>
        <Badge>zone: shell</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
          Crivo Shell
        </h1>
        <p className="mt-2 text-muted-foreground">
          App principal do microfrontend, montado com Nx + Next.js
          Multi-Zones + Tailwind CSS + shadcn/ui. Use o menu acima para
          navegar entre as zones — cada uma é um app Next.js independente
          que compartilha o <code>Header</code> e os componentes de UI
          (<code>@crivo/ui-header</code> e <code>@crivo/ui</code>),
          importados em build-time por cada app.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Zones disponíveis</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {ZONES.map((zone) => (
            <div key={zone.name} className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-foreground">{zone.name}</p>
                <p className="text-sm text-muted-foreground">{zone.description}</p>
              </div>
              <Button
                render={<a href={zone.href} />}
                nativeButton={false}
                size="sm"
                variant="outline"
              >
                Abrir
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
