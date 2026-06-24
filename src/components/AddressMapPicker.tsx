import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, X } from 'lucide-react';

interface AddressMapPickerProps {
  onLocationSelect: (address: string, coordinates: [number, number]) => void;
  onClose: () => void;
  initialAddress?: string;
}

const AddressMapPicker: React.FC<AddressMapPickerProps> = ({
  onLocationSelect,
  onClose,
  initialAddress = ''
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const marker = useRef<mapboxgl.Marker | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>('');
  const [isMapReady, setIsMapReady] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(initialAddress);
  const [selectedCoordinates, setSelectedCoordinates] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (!mapboxToken || !mapContainer.current) return;

    try {
      mapboxgl.accessToken = mapboxToken;
      
      // Initialize map centered on Dubai
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [55.2708, 25.2048], // Dubai coordinates
        zoom: 11,
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      map.current.on('load', () => {
        setIsMapReady(true);
      });

      // Handle map clicks
      map.current.on('click', async (e) => {
        const { lng, lat } = e.lngLat;
        setSelectedCoordinates([lng, lat]);

        // Remove existing marker
        if (marker.current) {
          marker.current.remove();
        }

        // Add new marker
        marker.current = new mapboxgl.Marker()
          .setLngLat([lng, lat])
          .addTo(map.current!);

        // Reverse geocoding to get address
        try {
          const response = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${mapboxToken}`
          );
          const data = await response.json();
          
          if (data.features && data.features.length > 0) {
            const address = data.features[0].place_name;
            setSelectedAddress(address);
          }
        } catch (error) {
          console.error('Error fetching address:', error);
          setSelectedAddress(`${lat.toFixed(6)}, ${lng.toFixed(6)}`);
        }
      });

      return () => {
        map.current?.remove();
      };
    } catch (error) {
      console.error('Error initializing map:', error);
    }
  }, [mapboxToken]);

  const handleConfirmLocation = () => {
    if (selectedCoordinates && selectedAddress) {
      onLocationSelect(selectedAddress, selectedCoordinates);
    }
  };

  if (!mapboxToken) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Map Configuration</h3>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div>
              <Label htmlFor="mapbox-token">Mapbox Public Token</Label>
              <Input
                id="mapbox-token"
                type="text"
                placeholder="pk.eyJ1IjoieW91cnVzZXJuYW1lIiwi..."
                value={mapboxToken}
                onChange={(e) => setMapboxToken(e.target.value)}
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Get your free public token from{' '}
                <a 
                  href="https://mapbox.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  mapbox.com
                </a>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] flex flex-col">
        <CardContent className="pt-6 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Select Your Location
            </h3>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex-1 min-h-[400px] relative">
            <div ref={mapContainer} className="absolute inset-0 rounded-lg" />
            {!isMapReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-muted rounded-lg">
                <p className="text-muted-foreground">Loading map...</p>
              </div>
            )}
          </div>

          {selectedAddress && (
            <div className="mt-4 p-3 bg-muted rounded-lg">
              <Label className="text-sm font-medium">Selected Address:</Label>
              <p className="text-sm text-muted-foreground mt-1">{selectedAddress}</p>
            </div>
          )}

          <div className="flex gap-2 mt-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleConfirmLocation}
              disabled={!selectedCoordinates}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              Confirm Location
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddressMapPicker;