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
        Schema::create('recording_name_links', function (Blueprint $table) {
            $table->string('kind', 10);
            $table->char('name_key', 64);
            $table->text('image_url')->nullable();
            $table->text('bio_url')->nullable();
            $table->primary(['kind', 'name_key']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('recording_name_links');
    }
};
