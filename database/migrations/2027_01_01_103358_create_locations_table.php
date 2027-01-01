<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('locations', function (Blueprint $table) {
            $table->id();
            $table->char('country_code', 2);
            $table->string('type');
            $table->foreignId('parent_id')->nullable()->constrained('locations', 'id')->cascadeOnUpdate()->cascadeOnDelete();

            // when creating a location, the service attempts to generate a slug automatically
            // if the slug is already taken, it remains null
            // an admin will set it manually during verification
            $table->string('slug')->nullable()->unique();
            $table->string('name');
            $table->string('name_ru')->nullable();

            $table->string('google_place_id')->nullable()->unique();
            $table->geography('point', subtype: 'point', srid: 4326)->nullable();
            $table->geography('boundary', subtype: 'multipolygon', srid: 4326)->nullable();
            $table->geography('bbox', subtype: 'polygon', srid: 4326)->nullable();

            $table->timestamp('verified_at')->nullable()->index();
            $table->timestamps();

            $table->index(['country_code', 'type']);
            $table->unique(['parent_id', 'type', 'name']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('locations');
    }
};
