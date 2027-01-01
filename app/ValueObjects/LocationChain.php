<?php

namespace App\ValueObjects;

use App\Enums\LocationType;
use App\Models\Location;
use Illuminate\Support\Collection;

final readonly class LocationChain
{
    /**
     * @var Collection<int, Location>
     */
    private Collection $locations;

    /**
     * @param iterable<Location> $locations Locations ordered from country to the most specific location
     */
    public function __construct(iterable $locations)
    {
        $this->locations = collect($locations)->values();
    }

    /**
     * @return Collection<int, Location>
     */
    public function locations(): Collection
    {
        return $this->locations;
    }

    public function country(): ?Location
    {
        return $this->get(LocationType::country);
    }

    public function administrative_area_level_1(): ?Location
    {
        return $this->get(LocationType::administrative_area_level_1);
    }

    public function administrative_area_level_2(): ?Location
    {
        return $this->get(LocationType::administrative_area_level_2);
    }

    public function locality(): ?Location
    {
        return $this->get(LocationType::locality);
    }

    public function sublocality(): ?Location
    {
        return $this->get(LocationType::sublocality);
    }

    public function get(LocationType $type): ?Location
    {
        return $this->locations->first(
            fn(Location $location) => $location->type === $type,
        );
    }

    public function formatted(string $locale = 'en', string $separator = ', '): string
    {
        return $this->locations
            ->map(fn(Location $location) => $locale === 'ru'
                ? $location->name_ru ?? $location->name
                : $location->name)
            ->join($separator);
    }
}
