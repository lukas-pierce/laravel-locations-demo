<?php

namespace App\Services\Location;

use App\Models\Location;
use App\ValueObjects\LocationChain;

class LocationChainBuilder
{
    public function buildChain(?int $locationId): LocationChain
    {
        if ($locationId === null) {
            return new LocationChain([]);
        }

        $locations = Location::fromQuery(
            <<<'SQL'
                WITH RECURSIVE location_chain AS (
                    SELECT locations.*, 0 AS ancestor_distance
                    FROM locations
                    WHERE locations.id = ?

                    UNION ALL

                    SELECT parent.*, child.ancestor_distance + 1
                    FROM locations AS parent
                    INNER JOIN location_chain AS child
                        ON child.parent_id = parent.id
                )
                SELECT *
                FROM location_chain
                ORDER BY ancestor_distance DESC
            SQL,
            [$locationId],
        );

        return new LocationChain($locations);
    }
}
