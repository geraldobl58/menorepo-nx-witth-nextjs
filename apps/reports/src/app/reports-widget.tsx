import { Badge, Card, CardContent, CardHeader, CardTitle } from '@crivo/ui';

export default function ReportsWidget() {
  return (
    <Card>
      <CardHeader>
        <Badge variant="secondary">zone: reports</Badge>
        <CardTitle className="mt-1">Reports widget</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Este app roda de forma independente e é composto dentro do{' '}
          <strong>shell</strong> via Next.js Multi-Zones (rewrites +
          basePath).
        </p>
      </CardContent>
    </Card>
  );
}
