import { Vehicle } from '@/types/business';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/unified';
import { Car, Edit, Trash2 } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
  onEdit?: (vehicle: Vehicle) => void;
  onDelete?: (vehicleId: string) => void;
}

export function VehicleCard({ vehicle, onEdit, onDelete }: VehicleCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Car className="h-5 w-5" />
            {vehicle.make} {vehicle.model}
          </CardTitle>
          <Badge variant={vehicle.status === 'active' ? 'default' : 'secondary'}>
            {vehicle.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium">License Plate:</span>
            <p className="text-muted-foreground">{vehicle.licensePlate}</p>
          </div>
          <div>
            <span className="font-medium">Year:</span>
            <p className="text-muted-foreground">{vehicle.year || 'N/A'}</p>
          </div>
        </div>
        
        {vehicle.color && (
          <div>
            <span className="font-medium">Color:</span>
            <p className="text-muted-foreground">{vehicle.color}</p>
          </div>
        )}
        
        {vehicle.ownerType && (
          <div>
            <span className="font-medium">Owner Type:</span>
            <p className="text-muted-foreground capitalize">{vehicle.ownerType}</p>
          </div>
        )}
        
        <div className="flex gap-2 pt-2">
          {onEdit && (
            <Button variant="outline" size="sm" onClick={() => onEdit(vehicle)}>
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Button>
          )}
          {onDelete && (
            <Button variant="destructive" size="sm" onClick={() => onDelete(vehicle.id)}>
              <Trash2 className="h-4 w-4 mr-1" />
              Delete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
} 