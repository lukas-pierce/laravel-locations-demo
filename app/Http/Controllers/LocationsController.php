<?php

namespace App\Http\Controllers;

use App\Http\Resources\Locations\LocationMapNode;
use App\Models\Location;
use App\Services\Location\LocationChainBuilder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\Request;

class LocationsController extends Controller
{
    /**
     * Get locations list
     */
    public function getLocations(Request $request)
    {
        // todo
    }

    /**
     * Get locations map children (all)
     */
    public function getLocationsMapChildren(Request $request)
    {
        $request->validate([
            'parentId' => 'nullable|int|min:1',
        ]);

        return LocationMapNode::collection($this->mapChildren($request->input('parentId')));
    }

    /**
     * Get a map node with its ancestors and direct children
     */
    public function getLocationMapNode(int $location, LocationChainBuilder $chainBuilder)
    {
        $node = Location::withGeoJson(['boundary'])->findOrFail($location);
        $parentIds = $chainBuilder->buildChain($node->parent_id)->locations()->pluck('id');
        $parents = Location::withGeoJson(['boundary'])
            ->findMany($parentIds)
            ->sortBy(fn(Location $parent) => $parentIds->search($parent->id))
            ->values();

        return response()->json([
            'node' => LocationMapNode::make($node),
            'parents' => LocationMapNode::collection($parents),
            'children' => LocationMapNode::collection($this->mapChildren($node->id)),
        ]);
    }

    /**
     * @return Collection<int, Location>
     */
    private function mapChildren(?int $parentId): Collection
    {
        return Location::withGeoJson(['boundary'])
            ->whereParentId($parentId)
            ->orderBy('id')
            ->get();
    }
}
