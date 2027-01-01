<?php

namespace App\Enums;

enum LocationType: string
{
    case country = 'country';
    case administrative_area_level_1 = 'administrative_area_level_1';
    case administrative_area_level_2 = 'administrative_area_level_2';
    case locality = 'locality';
    case sublocality = 'sublocality';
}
