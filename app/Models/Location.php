<?php

namespace App\Models;

use App\Enums\LocationType;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Location extends Model
{
    protected function casts(): array
    {
        return [
            'type' => LocationType::class,
            'verified_at' => 'datetime',
        ];
    }

    #[Scope]
    protected function withGeoJson(Builder $query, array $geometry = ['point', 'boundary', 'bbox']): void
    {
        $query
            ->select([
                'id',
                'country_code',
                'type',
                'parent_id',
                'slug',
                'name',
                'name_ru',
                'google_place_id',
                'verified_at',
                'created_at',
                'updated_at',
            ])
            ->when(in_array('point', $geometry), function (Builder $query) {
                $query->selectRaw('ST_AsGeoJSON(point) AS point')->withCasts(['point' => 'json']);
            })
            ->when(in_array('boundary', $geometry), function (Builder $query) {
                $query->selectRaw('ST_AsGeoJSON(boundary) AS boundary')->withCasts(['boundary' => 'json']);
            })
            ->when(in_array('bbox', $geometry), function (Builder $query) {
                $query->selectRaw('ST_AsGeoJSON(bbox) AS bbox')->withCasts(['bbox' => 'json']);
            });
    }
}
