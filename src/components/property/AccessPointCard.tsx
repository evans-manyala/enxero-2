import { AccessPoint } from '@/types/business';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/unified';
import { Key, Users, MapPin, Edit, Trash2 } from 'lucide-react';

interface AccessPointCardProps {
  accessPoint: AccessPoint;
  onEdit?: (accessPoint: AccessPoint) => void;
  onDelete?: (accessPointId: string) => void;
}

export function AccessPointCard({ accessPoint, onEdit, onDelete }: AccessPointCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Key className="h-5 w-5" />
            {accessPoint.name}
          </CardTitle>
          <Badge variant={accessPoint.status === 'active' ? 'default' : 'secondary'}>
            {accessPoint.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{accessPoint.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>{accessPoint.authorizedUsers.length} authorized users</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1">
          {accessPoint.accessMethods.map((method) => (
            <Badge key={method} variant="outline" className="text-xs">
              {method.replace('_', ' ')}
            </Badge>
          ))}
        </div>
        
        {accessPoint.notes && (
          <div className="text-sm text-muted-foreground">
            <span className="font-medium">Notes:</span>
            <p>{accessPoint.notes}</p>
          </div>
        )}
        
        <div className="flex gap-2 pt-2">
          {onEdit && (
            <Button variant="outline" size="sm" onClick={() => onEdit(accessPoint)}>
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Button>
          )}
          {onDelete && (
            <Button variant="destructive" size="sm" onClick={() => onDelete(accessPoint.id)}>
              <Trash2 className="h-4 w-4 mr-1" />
              Delete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
} 