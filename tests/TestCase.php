<?php

namespace Tests;

use Illuminate\Foundation\Testing\Attributes\Seed;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use RuntimeException;

#[Seed]
abstract class TestCase extends BaseTestCase
{
    /**
     * Create the application and check the test environment
     */
    public function createApplication()
    {
        $app = parent::createApplication();

        // cached config can override database settings from .env.testing
        if ($app->configurationIsCached()) {
            throw new RuntimeException('Cannot run tests with cached config.');
        }

        // running RefreshDatabase could wipe the entire database in 'local' or 'production' environments
        if (!$app->environment('testing')) {
            throw new RuntimeException('Cannot run tests in non-testing environment.');
        }

        return $app;
    }
}
