<?php

namespace App\Http\Resources\Locations;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LocationBaseResource extends JsonResource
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
            // model data
            'id' => $this->id,
            'countryCode' => $this->country_code,
            'type' => $this->type,
            'parentId' => $this->parent_id,
            'slug' => $this->slug,
            'name' => $this->name,
            'nameRu' => $this->name_ru,
            'googlePlaceId' => $this->google_place_id,
            'verifiedAt' => $this->verified_at,
            'createdAt' => $this->created_at,
            'updatedAt' => $this->updated_at,
        ];
    }
}
