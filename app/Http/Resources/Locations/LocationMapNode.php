<?php

namespace App\Http\Resources\Locations;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LocationMapNode extends LocationBaseResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        /** @var \App\Models\Location|JsonResource $this */
        return [
            ...parent::toArray($request),

            // geometries
            'boundary' => $this->getAttribute('boundary'),
        ];
    }
}
